import { useMemo, useState } from 'react';
import { ArrowRight, Calculator, MessageCircle } from 'lucide-react';
import { Reveal } from './Motion';
import { trackEvent } from '../utils/analytics';

interface WorkflowPreset {
  id: string;
  label: string;
  unitLabel: string;
  unitDefault: number;
  unitMin: number;
  unitMax: number;
  hoursLabel: string;
  hoursDefault: number;
  hoursMin: number;
  hoursMax: number;
  hoursStep: number;
  freqLabel: string;
  freqDefault: number;
  freqMin: number;
  freqMax: number;
  reductionRate: number;
  reworkNote: string;
  contactSector: string;
  contactFocus: string;
}

const WORKFLOW_PRESETS: WorkflowPreset[] = [
  {
    id: 'excel-tally',
    label: 'Excel & Tally Automation',
    unitLabel: 'Staff members or branches',
    unitDefault: 3,
    unitMin: 1,
    unitMax: 25,
    hoursLabel: 'Manual sheet hours per day (each)',
    hoursDefault: 2.0,
    hoursMin: 0.5,
    hoursMax: 6,
    hoursStep: 0.5,
    freqLabel: 'Working days per month',
    freqDefault: 24,
    freqMin: 4,
    freqMax: 30,
    reductionRate: 0.82,
    reworkNote: 'Formula overwrites, duplicate invoices, and manual VLOOKUP mismatches eliminated.',
    contactSector: 'Supermarket / Retail Chain',
    contactFocus: 'Excel Sheet & Reporting Automation',
  },
  {
    id: 'billing-pos',
    label: 'GST Billing & POS',
    unitLabel: 'Counters or store lanes',
    unitDefault: 2,
    unitMin: 1,
    unitMax: 20,
    hoursLabel: 'Billing, tally & EOD close hours per day',
    hoursDefault: 2.5,
    hoursMin: 0.5,
    hoursMax: 8,
    hoursStep: 0.5,
    freqLabel: 'Operating days per month',
    freqDefault: 26,
    freqMin: 10,
    freqMax: 30,
    reductionRate: 0.72,
    reworkNote: 'Faster checkout queues, cleaner GSTR-1 exports, and fewer expiry/stock discrepancies.',
    contactSector: 'Supermarket / Retail Chain',
    contactFocus: 'End-to-End QA Audit',
  },
  {
    id: 'embedded-hil',
    label: 'Embedded HIL / SIL Testing',
    unitLabel: 'Engineers or test benches',
    unitDefault: 4,
    unitMin: 1,
    unitMax: 20,
    hoursLabel: 'Manual regression hours per cycle',
    hoursDefault: 4.0,
    hoursMin: 1,
    hoursMax: 12,
    hoursStep: 0.5,
    freqLabel: 'Firmware / test cycles per month',
    freqDefault: 12,
    freqMin: 2,
    freqMax: 30,
    reductionRate: 0.78,
    reworkNote: 'Unattended nightly bench runs with captured CAN/DAQ failure logs for every defect.',
    contactSector: 'Automotive / Industrial OEM',
    contactFocus: 'Embedded SW Automation Testing',
  },
  {
    id: 'trading-alerts',
    label: 'Trading Alerts & Reporting',
    unitLabel: 'Strategies or portfolios tracked',
    unitDefault: 3,
    unitMin: 1,
    unitMax: 15,
    hoursLabel: 'Manual scanning & journal hours per day',
    hoursDefault: 1.5,
    hoursMin: 0.5,
    hoursMax: 5,
    hoursStep: 0.5,
    freqLabel: 'Trading days per month',
    freqDefault: 21,
    freqMin: 5,
    freqMax: 25,
    reductionRate: 0.76,
    reworkNote: 'Consistent rule-based alerts, automated trade logs, and clean FIFO tax reports.',
    contactSector: 'Enterprise Engineering',
    contactFocus: 'Test Automation Framework Architecture',
  },
];

interface SavingsCalculatorProps {
  onRequestDemoWithSummary: (payload: {
    sector: string;
    focus: string;
    context: string;
    summary: string;
  }) => void;
}

export function SavingsCalculator({
  onRequestDemoWithSummary,
}: SavingsCalculatorProps) {
  const [presetId, setPresetId] = useState<string>(WORKFLOW_PRESETS[0].id);
  const preset =
    WORKFLOW_PRESETS.find((p) => p.id === presetId) ?? WORKFLOW_PRESETS[0];

  const [units, setUnits] = useState<number>(preset.unitDefault);
  const [hoursPerCycle, setHoursPerCycle] = useState<number>(preset.hoursDefault);
  const [cyclesPerMonth, setCyclesPerMonth] = useState<number>(preset.freqDefault);

  const handleSelectPreset = (next: WorkflowPreset) => {
    setPresetId(next.id);
    setUnits(next.unitDefault);
    setHoursPerCycle(next.hoursDefault);
    setCyclesPerMonth(next.freqDefault);
  };

  const results = useMemo(() => {
    const manualMonthly = units * hoursPerCycle * cyclesPerMonth;
    const savedMonthly = Math.round(manualMonthly * preset.reductionRate);
    const remainingMonthly = Math.max(0, Math.round(manualMonthly - savedMonthly));
    const savedYearly = savedMonthly * 12;
    const workdaysRecovered = Math.round(savedYearly / 8);
    const reductionPct = Math.round(preset.reductionRate * 100);
    return {
      manualMonthly: Math.round(manualMonthly),
      savedMonthly,
      remainingMonthly,
      savedYearly,
      workdaysRecovered,
      reductionPct,
    };
  }, [units, hoursPerCycle, cyclesPerMonth, preset.reductionRate]);

  const demoMessage = `I used the NexonTech Time & Savings Calculator for ${preset.label} (${units} units, ${hoursPerCycle} hrs × ${cyclesPerMonth}/mo). Estimated saving: ~${results.savedMonthly} hrs/month (${results.savedYearly.toLocaleString()} hrs/year). I would like to ask for a free demo.`;

  return (
    <section
      id="calculator"
      className="py-20 lg:py-28 border-b border-[#DCDFE6] dark:border-[#222630]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2D7A00] dark:text-[#A3FF12] mb-2">
              Time &amp; Savings Estimator
            </p>
            <h2 className="font-display font-bold tracking-tight text-[#111318] dark:text-[#F5F7FA] text-3xl lg:text-[2.5rem] leading-[1.12]">
              Estimate how many manual hours you can recover.
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#525866] dark:text-[#9CA3AF] leading-relaxed max-w-xl">
              Adjust your current team size and routine hours below to see illustrative monthly and annual capacity gains. Pricing is tailored after a free demo.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-xs text-[#525866] dark:text-[#9CA3AF] shrink-0">
            <Calculator className="w-4 h-4 text-[#2D7A00] dark:text-[#A3FF12]" aria-hidden="true" />
            <span>No signup required · Instant estimate</span>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <div className="rounded-xl border border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF] dark:bg-[#15171C] overflow-hidden">
            {/* Workflow selector bar */}
            <div
              role="tablist"
              aria-label="Select workflow category"
              className="flex flex-wrap items-center gap-1 p-2 border-b border-[#ECEEF2] dark:border-[#222630] bg-[#F4F5F7] dark:bg-[#111318]"
            >
              {WORKFLOW_PRESETS.map((item) => {
                const active = item.id === presetId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectPreset(item)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#111318] dark:bg-[#A3FF12] text-[#FFFFFF] dark:text-[#0B0C0F]'
                        : 'text-[#525866] dark:text-[#9CA3AF] hover:text-[#111318] dark:hover:text-[#F3F4F6]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Sliders column */}
              <div className="lg:col-span-7 p-6 sm:p-8 space-y-7 border-b lg:border-b-0 lg:border-r border-[#ECEEF2] dark:border-[#222630]">
                {/* Slider 1 */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <label
                      htmlFor="calc-units"
                      className="text-sm font-medium text-[#111318] dark:text-[#E5E7EB]"
                    >
                      {preset.unitLabel}
                    </label>
                    <span className="font-mono font-semibold text-base tabular-nums text-[#2D7A00] dark:text-[#A3FF12]">
                      {units}
                    </span>
                  </div>
                  <input
                    id="calc-units"
                    type="range"
                    min={preset.unitMin}
                    max={preset.unitMax}
                    step={1}
                    value={units}
                    onChange={(e) => setUnits(Number(e.target.value))}
                    className="w-full accent-[#2D7A00] dark:accent-[#A3FF12] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-[#6B7280] dark:text-[#8E96A4] mt-1">
                    <span>{preset.unitMin}</span>
                    <span>{preset.unitMax}</span>
                  </div>
                </div>

                {/* Slider 2 */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <label
                      htmlFor="calc-hours"
                      className="text-sm font-medium text-[#111318] dark:text-[#E5E7EB]"
                    >
                      {preset.hoursLabel}
                    </label>
                    <span className="font-mono font-semibold text-base tabular-nums text-[#2D7A00] dark:text-[#A3FF12]">
                      {hoursPerCycle.toFixed(1)} hrs
                    </span>
                  </div>
                  <input
                    id="calc-hours"
                    type="range"
                    min={preset.hoursMin}
                    max={preset.hoursMax}
                    step={preset.hoursStep}
                    value={hoursPerCycle}
                    onChange={(e) => setHoursPerCycle(Number(e.target.value))}
                    className="w-full accent-[#2D7A00] dark:accent-[#A3FF12] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-[#6B7280] dark:text-[#8E96A4] mt-1">
                    <span>{preset.hoursMin} hr</span>
                    <span>{preset.hoursMax} hrs</span>
                  </div>
                </div>

                {/* Slider 3 */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <label
                      htmlFor="calc-freq"
                      className="text-sm font-medium text-[#111318] dark:text-[#E5E7EB]"
                    >
                      {preset.freqLabel}
                    </label>
                    <span className="font-mono font-semibold text-base tabular-nums text-[#2D7A00] dark:text-[#A3FF12]">
                      {cyclesPerMonth}
                    </span>
                  </div>
                  <input
                    id="calc-freq"
                    type="range"
                    min={preset.freqMin}
                    max={preset.freqMax}
                    step={1}
                    value={cyclesPerMonth}
                    onChange={(e) => setCyclesPerMonth(Number(e.target.value))}
                    className="w-full accent-[#2D7A00] dark:accent-[#A3FF12] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-[#6B7280] dark:text-[#8E96A4] mt-1">
                    <span>{preset.freqMin}</span>
                    <span>{preset.freqMax}</span>
                  </div>
                </div>

                {/* Visual comparison bar */}
                <div className="pt-4 border-t border-[#ECEEF2] dark:border-[#222630] space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#525866] dark:text-[#9CA3AF]">
                      Current manual effort vs. automated effort (per month)
                    </span>
                    <span className="font-mono font-semibold text-[#2D7A00] dark:text-[#A3FF12] tabular-nums">
                      -{results.reductionPct}% effort
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="w-20 text-[#525866] dark:text-[#9CA3AF] shrink-0">
                        Manual
                      </span>
                      <div className="flex-1 h-2.5 rounded-full bg-[#ECEEF2] dark:bg-[#232732] overflow-hidden">
                        <div className="h-full w-full rounded-full bg-[#9CA3AF] dark:bg-[#525A6B]" />
                      </div>
                      <span className="w-20 text-right font-mono tabular-nums text-[#111318] dark:text-[#E5E7EB]">
                        {results.manualMonthly} hrs
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="w-20 text-[#525866] dark:text-[#9CA3AF] shrink-0">
                        Automated
                      </span>
                      <div className="flex-1 h-2.5 rounded-full bg-[#ECEEF2] dark:bg-[#232732] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#2D7A00] dark:bg-[#A3FF12] transition-all duration-300"
                          style={{ width: `${100 - results.reductionPct}%` }}
                        />
                      </div>
                      <span className="w-20 text-right font-mono tabular-nums text-[#2D7A00] dark:text-[#A3FF12]">
                        {results.remainingMonthly} hrs
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Output summary column */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#F9FAFB] dark:bg-[#111318]">
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-medium text-[#525866] dark:text-[#9CA3AF]">
                      Estimated Time Reclaimed / Month
                    </p>
                    <div className="mt-1 font-display font-bold text-4xl sm:text-5xl tracking-tight tabular-nums text-[#111318] dark:text-[#A3FF12]">
                      {results.savedMonthly}{' '}
                      <span className="text-xl font-semibold text-[#525866] dark:text-[#9CA3AF]">
                        hrs
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-5 border-y border-[#DCDFE6] dark:border-[#242832]">
                    <div>
                      <p className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                        Hours Saved / Year
                      </p>
                      <p className="mt-1 font-display font-bold text-2xl tabular-nums text-[#111318] dark:text-[#F5F7FA]">
                        {results.savedYearly.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                        Workdays Recovered / Yr
                      </p>
                      <p className="mt-1 font-display font-bold text-2xl tabular-nums text-[#111318] dark:text-[#F5F7FA]">
                        ~{results.workdaysRecovered}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#454B57] dark:text-[#B4BBC8]">
                    {preset.reworkNote}
                  </p>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('calculator_demo_requested', {
                        workflow: preset.id,
                        hours_saved_monthly: results.savedMonthly,
                      });
                      onRequestDemoWithSummary({
                        sector: preset.contactSector,
                        focus: preset.contactFocus,
                        context: preset.label,
                        summary: demoMessage,
                      });
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Ask for Free Demo
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={`https://wa.me/919962783386?text=${encodeURIComponent(demoMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] text-[#111318] dark:text-[#F3F4F6] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Share Estimate on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mt-5 text-xs text-[#525866] dark:text-[#9CA3AF]">
          Illustrative estimate based on typical automation cycle-time reductions across Excel, billing, trading, and embedded testing engagements. Actual savings and custom scope are reviewed during your free demo.
        </p>
      </div>
    </section>
  );
}
