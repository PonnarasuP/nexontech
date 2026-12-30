import { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileSpreadsheet,
  GitBranch,
  Zap,
} from 'lucide-react';
import { Reveal } from './Motion';

type PipelineMode = 'hil' | 'sil' | 'manual';

interface StageDetail {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  icon: typeof Cpu;
  modes: Record<
    PipelineMode,
    {
      statusLabel: string;
      summary: string;
      tooling: string;
      input: string;
      output: string;
      resilience: string;
      durationLabel: string;
      snippetLabel: string;
      snippet: string;
    }
  >;
}

const STAGES: StageDetail[] = [
  {
    id: 'build-flash',
    index: '01',
    title: 'Code & Firmware Flash',
    shortLabel: 'Build & Flash',
    icon: GitBranch,
    modes: {
      hil: {
        statusLabel: 'Automated Rig Prep',
        summary:
          'Pulls the signed firmware binary from CI, switches programmable power rails cleanly, and flashes the physical target PCB over JTAG, SPI, RS232, or bootloader.',
        tooling: 'GitLab CI / Jenkins · JTAG / OpenOCD · RS232 · SCPI PSU',
        input: 'Signed .elf / .hex build artifact + YAML rig profile',
        output: 'Verified firmware CRC & serial number locked to lot ID',
        resilience: 'Automatic retry on transient USB drop; halts run if power draw exceeds threshold',
        durationLabel: 'Unattended batch step',
        snippetLabel: 'hil_flash.py',
        snippet: `psu.set_voltage(target.nominal_v)
wait_until(lambda: psu.current_ma() < 180, timeout=2.0)
flasher.program(artifact.hex_path, verify_crc=True)
session.record("dut_crc", artifact.sha256[:10])`,
      },
      sil: {
        statusLabel: 'Containerized Compile',
        summary:
          'Compiles control logic into a deterministic host binary or virtual ECU node inside Docker so developers verify behavior on every pull request with zero lab queue.',
        tooling: 'Docker · GCC / Clang · Virtual CAN (vCAN) · CMake',
        input: 'Pull request branch commit + mock sensor profile',
        output: 'Headless virtual ECU instance ready for parallel workers',
        resilience: 'Isolated ephemeral container per test job guarantees zero leftover state',
        durationLabel: 'Runs on laptop & CI',
        snippetLabel: 'sil_profile.yaml',
        snippet: `mode: sil_local
transport: vcan0
clock_mode: deterministic_step
mock_sensors: fixtures/nominal_load.json
parallel_workers: 4`,
      },
      manual: {
        statusLabel: 'Manual Bench Setup',
        summary:
          'Technicians physically locate boards, connect jumper cables, open vendor flashing GUIs, and copy version strings into a shared tracking sheet by hand.',
        tooling: 'Standalone vendor GUI · Manual lab power supply',
        input: 'Firmware binary emailed or copied via USB drive',
        output: 'Manually typed pass/fail note in Excel',
        resilience: 'Prone to mismatched firmware versions and unlogged bench wiring changes',
        durationLabel: 'High engineer babysitting',
        snippetLabel: 'manual_checklist.txt',
        snippet: `[ ] Confirm jumper J4 is closed
[ ] Open programmer GUI, browse to v2.4_final_NEW.hex
[ ] Copy checksum into Sheet2 cell D14
[ ] Power cycle bench switch manually`,
      },
    },
  },
  {
    id: 'signal-inject',
    index: '02',
    title: 'Signal & Fault Injection',
    shortLabel: 'Fault Injection',
    icon: Zap,
    modes: {
      hil: {
        statusLabel: 'Hardware Stimulus',
        summary:
          'Injects realistic CAN, LIN, SOME/IP, RS232, and SPI bus frames, analog sensor sweeps, relay faults, and brownout voltage dips against real ECU hardware.',
        tooling: 'CANoe · CAPL · SOME/IP · NI DAQ · Relay Matrix',
        input: 'Parameterized test matrix & fault scenario definitions',
        output: 'Time-aligned physical stimulus waveforms on DUT pins',
        resilience: 'Function-scoped electrical reset drains residual charge before each fault case',
        durationLabel: 'Repeatable timing',
        snippetLabel: 'fault_inject.capl',
        snippet: `testfunction InjectBrownout(float dropV, dword holdMs) {
  @sysvar::PSU::TargetVoltage = dropV;
  TestWaitForTimeout(holdMs);
  @sysvar::PSU::TargetVoltage = 12.6;
  TestWaitForMessage(0x101, 500);
}`,
      },
      sil: {
        statusLabel: 'Virtual Bus Stimulus',
        summary:
          'Feeds synthetic sensor streams, malformed protocol frames, and timing jitter into the virtual ECU interface to catch state-machine edge cases early.',
        tooling: 'Python · python-can · Hypothesis · Virtual Signal Bus',
        input: 'JSON/CSV drive cycles and randomized boundary vectors',
        output: 'Deterministic message trace across virtual channels',
        resilience: 'Seeded random inputs make every edge-case failure 100% reproducible locally',
        durationLabel: 'Parallel edge-case sweep',
        snippetLabel: 'test_bus_sil.py',
        snippet: `for voltage in [8.2, 12.6, 16.4]:
    vbus.send_frame(0x210, encode_supply(voltage))
    state = vbus.poll_signal("SafeMode", timeout=0.4)
    assert state == (voltage < 9.0 or voltage > 16.0)`,
      },
      manual: {
        statusLabel: 'Ad-hoc Knob Turning',
        summary:
          'Engineers manually dial bench voltage supplies, toggle toggle-switches, and send single CAN frames interactively—making subtle race conditions nearly impossible to reproduce.',
        tooling: 'Handheld multimeter · Manual toggle switch box',
        input: 'Verbal test notes or printed PDF procedure',
        output: 'Unrecorded operator observation',
        resilience: 'Missed corner-case timing bugs often escape until pilot shipment',
        durationLabel: 'Slow & inconsistent',
        snippetLabel: 'bench_notes.log',
        snippet: `- Lower voltage knob "slowly" to ~8.5V
- Watch LED indicator on board
- Try sending 0x210 again if fault does not trigger
- Repeat for each variant when time permits`,
      },
    },
  },
  {
    id: 'daq-capture',
    index: '03',
    title: 'Bus & DAQ Capture',
    shortLabel: 'DAQ Capture',
    icon: Activity,
    modes: {
      hil: {
        statusLabel: 'Signal & Display Monitoring',
        summary:
          'Continuously records CAN, LIN, SOME/IP, RS232, and SPI traffic, NI DAQ analog signals, current waveforms, and automated display/HMI frame captures tied to each test ID.',
        tooling: 'NI DAQ · CANoe BLF · Display Capture · PySerial · SCPI',
        input: 'Live bus frames, signal channels & HMI display output',
        output: 'Timestamped .blf / .csv waveforms & display verification snaps',
        resilience: 'Ring buffer automatically dumps trailing 10 seconds before teardown on any fail',
        durationLabel: 'Real-time capture',
        snippetLabel: 'capture_hook.py',
        snippet: `def on_failure(ctx):
    ctx.can_logger.flush_window(seconds=10.0)
    ctx.daq.save_waveform(f"{ctx.case_id}_rail.csv")
    ctx.attach_artifact(f"{ctx.case_id}_trace.blf")`,
      },
      sil: {
        statusLabel: 'Structured Event Trace',
        summary:
          'Captures internal state transitions, software assertion events, virtual bus frames, and memory/timing metrics in lightweight structured logs.',
        tooling: 'Pytest · Structured JSONL Logger · Virtual Bus Tap',
        input: 'Virtual ECU stdout & vCAN frame stream',
        output: 'Searchable event timeline diffed against baseline',
        resilience: 'Zero hardware contention allows unlimited concurrent trace archiving',
        durationLabel: 'Lightweight logging',
        snippetLabel: 'sil_trace.json',
        snippet: `{
  "case": "tc_brownout_recovery",
  "tx_id": "0x210",
  "expected_ms": 120,
  "actual_ms": 94,
  "status": "PASS"
}`,
      },
      manual: {
        statusLabel: 'Screenshots & Notes',
        summary:
          'Engineers take oscilloscope photos on their phones, save ad-hoc desktop CSVs with inconsistent filenames, and transcribe peak readings manually.',
        tooling: 'USB stick · Phone photos · Unsorted CSV exports',
        input: 'Manual stop/start recording clicks',
        output: 'Scattered files hard to locate weeks later',
        resilience: 'Root-cause triage stalls because failing traces were overwritten on rerun',
        durationLabel: 'Fragmented records',
        snippetLabel: 'folder_snapshot.txt',
        snippet: `scope_final.png
scope_final_v2.png
can_log_friday_night_maybe_fail.asc
notes_ask_ravi.txt`,
      },
    },
  },
  {
    id: 'assertions',
    index: '04',
    title: 'Assertions & Verification',
    shortLabel: 'Assertions',
    icon: Cpu,
    modes: {
      hil: {
        statusLabel: 'Deterministic Checks',
        summary:
          'Evaluates bounded polling assertions for timing tolerances, diagnostic trouble codes (DTCs), signal ramps, and safe-state recovery—zero blind sleep delays.',
        tooling: 'Pytest · vTESTstudio · Robot Framework',
        input: 'Captured bus/DAQ signals + requirement tolerances',
        output: 'Binary PASS/FAIL mapped to exact requirement ID',
        resilience: 'Strict fixture isolation keeps overnight regression flakiness well below 1%',
        durationLabel: 'Overnight execution',
        snippetLabel: 'test_dtc_hil.py',
        snippet: `@pytest.mark.req("SYS-402")
def test_fault_latch_clear(clean_ecu_bus):
    inject_open_load(ch=2)
    wait_for_dtc(clean_ecu_bus, dtc=0xC104, timeout=1.2)
    clear_fault(ch=2)
    assert wait_dtc_cleared(clean_ecu_bus, 0xC104, timeout=2.0)`,
      },
      sil: {
        statusLabel: 'Fast PR Gatekeeping',
        summary:
          'Runs the exact same test assertions written against the hardware abstraction layer so regressions block broken merges before reaching physical rigs.',
        tooling: 'Pytest · Robot Framework · GitHub/GitLab CI Gate',
        input: 'Same test suite mapped to SIL transport driver',
        output: 'Merge-blocking check status directly inside PR review',
        resilience: 'Identical assertion syntax eliminates duplicate scripts between dev and QA',
        durationLabel: 'Blocks defects early',
        snippetLabel: 'ci_gate.yml',
        snippet: `sil_regression:
  script:
    - pytest tests/ --profile=sil_local --junitxml=sil.xml
  artifacts:
    when: always
    paths: [reports/sil.xml, logs/]`,
      },
      manual: {
        statusLabel: 'Subjective Inspection',
        summary:
          'Reviewers visually inspect waveforms and judge pass/fail against memory or outdated spreadsheets, leading to skipped steps during release crunches.',
        tooling: 'Printed sign-off sheet · Human visual check',
        input: 'Live LED blink / rough scope cursor glance',
        output: 'Hand-initialed checklist row',
        resilience: 'Human fatigue creates missed regressions and inconsistent pass criteria',
        durationLabel: 'Bottlenecks releases',
        snippetLabel: 'review_sheet.txt',
        snippet: `TC-042  LED turned amber roughly fast  [OK?]
TC-043  Skipped due to bench busy      [TBD]
TC-044  Passed last release            [COPY]`,
      },
    },
  },
  {
    id: 'report',
    index: '05',
    title: 'Traceable Audit Report',
    shortLabel: 'Audit Report',
    icon: FileSpreadsheet,
    modes: {
      hil: {
        statusLabel: 'Audit-Ready Pack',
        summary:
          'Compiles JUnit XML for CI engineers alongside clean formatted Excel compliance packs mapped to ISO/plant QA requirement IDs with linked failure traces.',
        tooling: 'OpenPyXL · JUnit XML · Allure / HTML · MES Hook',
        input: 'Completed rig results + attached .blf/.csv evidence',
        output: 'Morning Excel summary + requirement coverage matrix',
        resilience: 'Immutable timestamped archives ready for internal QA or OEM customer audits',
        durationLabel: 'Zero manual decks',
        snippetLabel: 'report_export.py',
        snippet: `export_excel_pack(
    results="runs/nightly_hil.xml",
    req_map="spec/ecu_requirements.xlsx",
    output="deliverables/QA_Release_Readiness.xlsx",
    attach_failure_links=True,
)`,
      },
      sil: {
        statusLabel: 'Instant Dev Feedback',
        summary:
          'Posts concise pass/fail diffs, newly broken requirement IDs, and trend summaries directly to the team pull request and release readiness workbook.',
        tooling: 'JUnit · Excel Trend Tab · Slack / Email Digest',
        input: 'CI matrix execution across SIL targets',
        output: 'Side-by-side comparison vs. previous build',
        resilience: 'Flags flaky checks separately from deterministic functional regressions',
        durationLabel: 'Zero Friday compiling',
        snippetLabel: 'summary_digest.txt',
        snippet: `SIL Run #418 · Branch: release/v3.2
Passed: 284  |  Failed: 0  |  Skipped: 0
Requirement Coverage: 94.2% (+1.8% vs main)
Artifact: QA_SIL_Summary_418.xlsx`,
      },
      manual: {
        statusLabel: 'Copy-Paste Consolidation',
        summary:
          'Test leads spend hours every week merging four different spreadsheets, formatting status charts, and chasing engineers for missing bench screenshots.',
        tooling: 'Email threads · Manual Excel VLOOKUP merges',
        input: 'Separate station files in varied formats',
        output: 'Delayed status deck prone to formula errors',
        resilience: 'No verifiable link between pass claim and raw test log during audits',
        durationLabel: 'Hours lost weekly',
        snippetLabel: 'friday_email.txt',
        snippet: `Subject: Final_v3_Release_Report_REVISED.xlsx
Hi team, please paste Station 2 & 3 counts into
Tab 4 before 5pm so I can send the slide deck.`,
      },
    },
  },
];

const MODE_OPTIONS: { id: PipelineMode; label: string; hint: string }[] = [
  { id: 'hil', label: 'Automated HIL', hint: 'Physical Lab Rig' },
  { id: 'sil', label: 'Automated SIL', hint: 'CI & Virtual ECU' },
  { id: 'manual', label: 'Manual Bench', hint: 'Traditional Baseline' },
];

export function HilPipelineDiagram() {
  const [mode, setMode] = useState<PipelineMode>('hil');
  const [activeStageId, setActiveStageId] = useState<string>(STAGES[0].id);

  const activeStage = STAGES.find((s) => s.id === activeStageId) ?? STAGES[0];
  const detail = activeStage.modes[mode];
  const isManual = mode === 'manual';

  return (
    <section
      id="pipeline"
      className="py-20 lg:py-28 border-b border-[#DCDFE6] dark:border-[#222630] bg-[#ECEEF2]/45 dark:bg-[#111318]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2D7A00] dark:text-[#A3FF12] mb-2">
              Interactive Architecture
            </p>
            <h2 className="font-display font-bold tracking-tight text-[#111318] dark:text-[#F5F7FA] text-3xl lg:text-[2.5rem] leading-[1.12]">
              Inside a deterministic HIL &amp; SIL test pipeline.
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#525866] dark:text-[#9CA3AF] leading-relaxed max-w-xl">
              Switch between automated lab rigs, virtual CI checks, and manual bench testing. Click any stage to inspect tooling, signal handling, and code structure.
            </p>
          </div>

          {/* 3-way pipeline mode selector */}
          <div
            role="tablist"
            aria-label="Pipeline execution mode"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-[#DCDFE6] dark:border-[#2A2F3A] bg-[#FFFFFF] dark:bg-[#15171C] self-start shrink-0"
          >
            {MODE_OPTIONS.map((opt) => {
              const active = mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(opt.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? opt.id === 'manual'
                        ? 'bg-[#B91C1C] text-white dark:bg-[#7F1D1D] dark:text-[#FECACA]'
                        : 'bg-[#111318] dark:bg-[#A3FF12] text-[#FFFFFF] dark:text-[#0B0C0F]'
                      : 'text-[#525866] dark:text-[#9CA3AF] hover:text-[#111318] dark:hover:text-[#F3F4F6]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Interactive 5-stage horizontal diagram */}
        <Reveal delay={70}>
          <div className="relative rounded-xl border border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF] dark:bg-[#15171C] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#ECEEF2] dark:border-[#222630] text-xs">
              <div className="flex items-center gap-2 text-[#525866] dark:text-[#9CA3AF]">
                <span className="font-medium text-[#111318] dark:text-[#F3F4F6]">
                  {MODE_OPTIONS.find((m) => m.id === mode)?.label}
                </span>
                <span aria-hidden="true">·</span>
                <span>{MODE_OPTIONS.find((m) => m.id === mode)?.hint}</span>
              </div>
              <span className="font-mono text-[#2D7A00] dark:text-[#A3FF12]">
                {isManual
                  ? 'Bottleneck Mode · Click stages to compare'
                  : 'Deterministic Flow · Click any stage to inspect'}
              </span>
            </div>

            {/* Stages row */}
            <div className="relative grid grid-cols-1 md:grid-cols-5 gap-3 md:gap-4 items-stretch">
              {/* Desktop horizontal signal connector SVG behind cards */}
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 12"
                preserveAspectRatio="none"
                className="hidden md:block pointer-events-none absolute top-[44px] left-[8%] right-[8%] w-[84%] h-3 z-0"
              >
                <line
                  x1="0"
                  y1="6"
                  x2="1000"
                  y2="6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray={isManual ? '6 10' : '8 6'}
                  className={
                    isManual
                      ? 'text-[#DC2626]/45 dark:text-[#F87171]/40'
                      : 'nt-signal-flow text-[#2D7A00] dark:text-[#A3FF12]'
                  }
                />
              </svg>

              {STAGES.map((stage) => {
                const Icon = stage.icon;
                const isSelected = stage.id === activeStageId;
                const stageData = stage.modes[mode];

                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageId(stage.id)}
                    aria-pressed={isSelected}
                    className={`relative z-10 text-left rounded-lg border p-4 transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                      isSelected
                        ? isManual
                          ? 'border-[#DC2626] dark:border-[#F87171] bg-[#FEF2F2] dark:bg-[#2A1416] shadow-sm'
                          : 'border-[#2D7A00] dark:border-[#A3FF12] bg-[#F4FBE8] dark:bg-[#192211] shadow-sm'
                        : 'border-[#DCDFE6] dark:border-[#262A33] bg-[#F9FAFB] dark:bg-[#0F1116] hover:border-[#9CA3AF] dark:hover:border-[#3D4454]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-md border ${
                          isSelected
                            ? isManual
                              ? 'border-[#DC2626]/40 bg-white dark:bg-[#1C0F10] text-[#B91C1C] dark:text-[#FCA5A5]'
                              : 'border-[#2D7A00]/40 dark:border-[#A3FF12]/40 bg-white dark:bg-[#11170C] text-[#2D7A00] dark:text-[#A3FF12]'
                            : 'border-[#DCDFE6] dark:border-[#2C3240] bg-white dark:bg-[#15171C] text-[#525866] dark:text-[#9CA3AF]'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#525866] dark:text-[#9CA3AF]">
                        {stage.index}
                      </span>
                    </div>

                    <div>
                      <div className="font-display font-semibold text-sm text-[#111318] dark:text-[#F5F7FA] leading-snug">
                        {stage.shortLabel}
                      </div>
                      <div
                        className={`mt-1 text-[11px] font-medium truncate ${
                          isManual
                            ? 'text-[#B91C1C] dark:text-[#FCA5A5]'
                            : 'text-[#2D7A00] dark:text-[#A3FF12]'
                        }`}
                      >
                        {stageData.durationLabel}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Stage Inspector Panel */}
            <div
              key={`${mode}-${activeStage.id}`}
              className="nt-card-enter mt-6 pt-6 border-t border-[#ECEEF2] dark:border-[#222630] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`font-mono font-medium ${
                      isManual
                        ? 'text-[#B91C1C] dark:text-[#FCA5A5]'
                        : 'text-[#2D7A00] dark:text-[#A3FF12]'
                    }`}
                  >
                    Stage {activeStage.index}
                  </span>
                  <span aria-hidden="true" className="text-[#8E96A4]">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#525866] dark:text-[#9CA3AF]">
                    {isManual ? (
                      <AlertTriangle className="w-3.5 h-3.5 text-[#B91C1C] dark:text-[#FCA5A5]" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2D7A00] dark:text-[#A3FF12]" aria-hidden="true" />
                    )}
                    {detail.statusLabel}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-2xl tracking-tight text-[#111318] dark:text-[#F5F7FA]">
                    {activeStage.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#454B57] dark:text-[#C5CBD6]">
                    {detail.summary}
                  </p>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-4 border-t border-[#ECEEF2] dark:border-[#222630] text-sm">
                  <div>
                    <dt className="text-xs text-[#525866] dark:text-[#9CA3AF]">Tooling Stack</dt>
                    <dd className="mt-1 font-medium text-[#111318] dark:text-[#F3F4F6]">
                      {detail.tooling}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#525866] dark:text-[#9CA3AF]">Input / Trigger</dt>
                    <dd className="mt-1 text-[#323741] dark:text-[#D1D5DB]">
                      {detail.input}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#525866] dark:text-[#9CA3AF]">Stage Output</dt>
                    <dd className="mt-1 text-[#323741] dark:text-[#D1D5DB]">
                      {detail.output}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                      {isManual ? 'Common Failure Risk' : 'Fault Handling & Reliability'}
                    </dt>
                    <dd className="mt-1 text-[#323741] dark:text-[#D1D5DB]">
                      {detail.resilience}
                    </dd>
                  </div>
                </dl>

                <div className="pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D7A00] dark:text-[#A3FF12] hover:underline underline-offset-4"
                  >
                    Ask for a free demo of this architecture
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Code / artifact preview */}
              <div className="lg:col-span-5">
                <div className="rounded-lg border border-[#262A33] bg-[#0B0C0F] text-[#E5E7EB] overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-[#1F232C] flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[#A3FF12]">{detail.snippetLabel}</span>
                    <span className="text-[#8E96A4]">
                      {isManual ? 'Manual process' : 'Reference pattern'}
                    </span>
                  </div>
                  <pre className="p-4 text-[12px] leading-relaxed font-mono overflow-x-auto text-[#D1D5DB]">
                    <code>{detail.snippet}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Quiet 3-column summary row comparing all modes */}
        <Reveal delay={120} className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-[#DCDFE6] dark:border-[#222630] text-sm">
          <div>
            <p className="font-display font-semibold text-[#111318] dark:text-[#F5F7FA]">
              SIL · Shift-Left Speed
            </p>
            <p className="mt-1 text-[#525866] dark:text-[#9CA3AF] leading-relaxed">
              Validates state machines and protocol edge cases on developer laptops before lab rigs are even booked.
            </p>
          </div>
          <div>
            <p className="font-display font-semibold text-[#111318] dark:text-[#F5F7FA]">
              HIL · Real Hardware Truth
            </p>
            <p className="mt-1 text-[#525866] dark:text-[#9CA3AF] leading-relaxed">
              Runs unattended CANoe, CAPL, NI DAQ, and Pytest checks against physical ECUs with full fault isolation.
            </p>
          </div>
          <div>
            <p className="font-display font-semibold text-[#111318] dark:text-[#F5F7FA]">
              One Unified Framework
            </p>
            <p className="mt-1 text-[#525866] dark:text-[#9CA3AF] leading-relaxed">
              Write tests once against a clean hardware abstraction layer—switch modes using a single YAML profile.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
