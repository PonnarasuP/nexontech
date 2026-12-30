export type Sector = 'Manufacturing' | 'Supermarkets' | 'Enterprise';
export type FilterSector = 'All' | Sector;

export type BlogCategory = 'Embedded Testing' | 'Frameworks' | 'Excel Automation';
export type FilterBlogCategory = 'All' | BlogCategory;

export type ProductCategory =
  | 'Billing & Retail'
  | 'Excel Automation'
  | 'Trading & Finance'
  | 'Embedded & Plant';
export type FilterProductCategory = 'All' | ProductCategory;

export interface ProductSample {
  id: string;
  index: string;
  category: ProductCategory;
  name: string;
  target: string;
  deployment: string;
  summary: string;
  features: string[];
  stack: string;
  contactSector: string;
  contactFocus: string;
}

export interface Capability {
  index: string;
  title: string;
  tagline: string;
  description: string;
  outcomes: string[];
  sectors: string;
  span: 'wide' | 'normal';
}

export interface CaseStudy {
  id: string;
  sector: Sector;
  client: string;
  region: string;
  year: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  headlineMetric: string;
  headlineLabel: string;
  metrics: { value: string; label: string }[];
  challenge: string;
  solution: string[];
  stack: string;
  duration: string;
  quote: {
    text: string;
    author: string;
    role: string;
  };
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  sector: Sector;
  outcome: string;
}

export interface BlogArticle {
  id: string;
  category: BlogCategory;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  sections: {
    heading: string;
    paragraphs: string[];
    code?: {
      label: string;
      snippet: string;
    };
  }[];
  takeaway: string;
}

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_embedded_lab_1798549259367.jpg',
  alt: 'Embedded software automation engineer monitoring hardware-in-the-loop PCB test benches with dark charcoal racks and lime waveform displays',
};

export const PROOF_METRICS = [
  { value: '42+', label: 'HIL & production rigs automated' },
  { value: '78%', label: 'Average regression cycle reduction' },
  { value: '14M+', label: 'Spreadsheet rows reconciled monthly' },
  { value: '16+', label: 'Ready-to-customize MSME solutions' },
];

export const CAPABILITIES: Capability[] = [
  {
    index: '01.',
    title: 'Embedded SW Automation Testing',
    tagline: 'Deterministic verification from silicon bench to assembly line.',
    description:
      'We build Hardware-in-the-Loop (HIL) and Software-in-the-Loop (SIL) validation pipelines covering CAN, LIN, SOME/IP, RS232, JTAG, SPI, UART, Ethernet, and all embedded interfaces—without manual bench babysitting.',
    outcomes: [
      'Automated signal monitoring, power-cycling, fault injection, and timing checks',
      'Display monitoring and automation for instrument clusters, HMIs, and touchscreens',
      'Traceable compliance reports formatted for ISO and plant QA audits',
    ],
    sectors: 'Manufacturing Plants · Automotive & Industrial OEMs',
    span: 'wide',
  },
  {
    index: '02.',
    title: 'Test Automation Frameworks',
    tagline: 'Maintainable architectures teams actually enjoy extending.',
    description:
      'Replace brittle scripts with layered Python, Pytest, Robot Framework, and web page automation platforms featuring clean hardware abstraction, deterministic fixtures, and clear HTML/JUnit CI reporting.',
    outcomes: [
      'Plug-in drivers for CANoe, NI DAQ, oscilloscopes, relays, and PLC modules',
      'Web page automation for dashboards, test portals, and ERP/browser workflows',
      'Zero-flakiness retry isolation and automated failure artifact capture',
    ],
    sectors: 'Enterprise QA Teams · R&D Engineering Centers',
    span: 'normal',
  },
  {
    index: '03.',
    title: 'Excel & Web Workflow Automation',
    tagline: 'Eliminate manual copy-paste bottlenecks across store and plant ops.',
    description:
      'We transform fragile multi-tab spreadsheets and repetitive browser tasks into reliable automated pipelines using Power Query, VBA, Office Scripts, Python OpenPyXL, and headless web automation.',
    outcomes: [
      'Automated daily SKU, shrink, and POS reconciliation for multi-store supermarkets',
      'Instant BOM cost rollups, shift yield summaries, and supplier variance logs',
      'Schema validation rules and web portal uploads that eliminate manual errors',
    ],
    sectors: 'Supermarket Chains · Supply Chain · Plant Finance',
    span: 'normal',
  },
  {
    index: '04.',
    title: 'Sector-Ready Delivery',
    tagline: 'Engineered for high-uptime industrial and retail environments.',
    description:
      'Every engagement ships with clear documentation, hands-on operator training, and source ownership so your internal engineers or regional managers can run and extend the system from day one.',
    outcomes: [
      'Manufacturing: JTAG/SPI flashing, signal & display checks, and MES traceability',
      'Supermarkets: Cold-chain Excel logs, stockout alerts, and vendor invoice matching',
      'Enterprise: Cross-team regression standards, web portal automation, and CI gating',
    ],
    sectors: 'Enterprise · Supermarkets · Manufacturing Plants',
    span: 'wide',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'kronos-plant-hil',
    sector: 'Manufacturing',
    client: 'Keller Precision Controls',
    region: 'Stuttgart & Pune',
    year: '2026',
    title: 'Automated End-of-Line Firmware Verification Across Six Assembly Stations',
    summary:
      'Replaced a 14-hour manual oscilloscope and serial test checklist with a containerized Pytest and HIL rig harness executing 420 deterministic checks per shift.',
    image: '/src/assets/images/case_manufacturing_1798549258417.jpg',
    imageAlt: 'Automated robotic assembly arms inspecting electronic modules on a dark manufacturing floor with subtle lime laser alignment',
    headlineMetric: '-81%',
    headlineLabel: 'End-of-line test cycle time',
    metrics: [
      { value: '420', label: 'Checks automated per firmware release' },
      { value: '99.4%', label: 'First-pass defect capture rate' },
      { value: '11 min', label: 'Down from 58 min per board batch' },
    ],
    challenge:
      'Each firmware revision for Keller’s industrial motor controllers required technicians to manually wire test harnesses, log CAN frames into spreadsheets, and transcribe pass/fail statuses. Production ramps were stalled whenever engineering pushed hotfixes, and escaped timing defects cost three warranty recalls in a single year.',
    solution: [
      'Designed a modular Python + Pytest hardware abstraction layer controlling programmable power supplies, CAN interfaces, and PXI relay banks.',
      'Integrated automated barcode serial scanning so every board run attaches raw waveform logs directly to its MES lot record.',
      'Configured overnight Jenkins execution across 6 parallel stations with deterministic pass/fail Excel and JUnit summary artifacts.',
    ],
    stack: 'Python · Pytest · python-can · SCPI · Jenkins · OpenPyXL',
    duration: 'Custom phased rollout after free demo',
    quote: {
      text: 'Firmware sign-off went from a weekend bottleneck to a predictable morning report. Our plant floor doubled throughput without adding bench headcount.',
      author: 'Marcus Lindholm',
      role: 'Director of Production Engineering',
    },
  },
  {
    id: 'freshline-retail-excel',
    sector: 'Supermarkets',
    client: 'FreshLine Regional Markets',
    region: '38 Store Locations',
    year: '2026',
    title: 'Zero-Touch Inventory & Supplier Invoice Reconciliation in Excel',
    summary:
      'Consolidated 38 disconnected daily store POS exports and vendor CSVs into one automated Power Query and Python workbook closing daily shrinkage reviews in under four minutes.',
    image: '/src/assets/images/case_supermarket_1798549258665.jpg',
    imageAlt: 'Organized dark steel supermarket inventory shelving with barcode crates and optical scanner resting on charcoal counter',
    headlineMetric: '19 hrs/wk',
    headlineLabel: 'Operations staff time reclaimed',
    metrics: [
      { value: '38', label: 'Supermarket branches unified' },
      { value: '3.5 min', label: 'Daily close run (was 4.2 hours)' },
      { value: '₹1.2 Cr', label: 'Annual billing discrepancies caught' },
    ],
    challenge:
      'Regional category managers spent every morning manually copying POS sales exports, cold-chain waste logs, and distributor invoices into a massive macro-broken Excel file. Frequent formula overwrites masked duplicate supplier charges and delayed perishable restocking orders.',
    solution: [
      'Rebuilt the ingestion pipeline using strict Power Query schemas and a lightweight Python batch validator that rejects malformed vendor sheets with plain-English error notes.',
      'Automated variance flagging for unit-price drift, missing delivery credits, and high-shrink SKU categories across all 38 stores.',
      'Preserved a clean, locked Excel executive summary tab so store supervisors kept the exact workflow they already knew—zero new SaaS licenses required.',
    ],
    stack: 'Excel · Power Query · Office Scripts · Python · Pandas · OpenPyXL',
    duration: 'Custom rollout scoped per branch count',
    quote: {
      text: 'We didn’t want another complicated ERP dashboard. NexonTech kept us inside Excel and eliminated four hours of morning spreadsheet chaos overnight.',
      author: 'Priya Nair',
      role: 'Head of Retail Operations',
    },
  },
  {
    id: 'veridian-enterprise-framework',
    sector: 'Enterprise',
    client: 'Stratos Mobility Systems',
    region: 'Detroit & Munich',
    year: '2025',
    title: 'Unified Multi-Team Test Automation Framework for 120 Embedded Engineers',
    summary:
      'Architected a single reusable test framework uniting SIL simulation nodes, physical HIL racks, and executive Excel release readiness trackers across four vehicle product lines.',
    image: '/src/assets/images/case_excel_pipeline_1798549259329.jpg',
    imageAlt: 'Minimalist dark workstation with ultrawide monitor showing crisp structured tabular matrices and neon lime data bars',
    headlineMetric: '4.6x',
    headlineLabel: 'Increase in automated release coverage',
    metrics: [
      { value: '120+', label: 'Engineers authoring tests on one spec' },
      { value: '0.3%', label: 'Flaky test rate (down from 14.8%)' },
      { value: '62%', label: 'Less framework maintenance overhead' },
    ],
    challenge:
      'Four engineering divisions maintained separate, incompatible test scripts using different serial libraries and hardcoded timeouts. Release managers had no reliable way to compare coverage across branches without manually merging status spreadsheets before every steering meeting.',
    solution: [
      'Authored a versioned core SDK with strict YAML device profiles so a single test case runs identically on a developer’s SIL laptop or a lab HIL rack.',
      'Introduced deterministic wait utilities and automated bus-trace attachment on failure to crush timing flakiness across shared lab hardware.',
      'Generated automated Excel release-readiness workbooks mapped directly to requirement IDs for effortless executive and compliance sign-off.',
    ],
    stack: 'Robot Framework · Python · GitLab CI · Docker · CANoe COM API',
    duration: 'Custom rollout scoped per engineering division',
    quote: {
      text: 'Every team previously reinvented hardware wrappers. Now a new engineer writes a deterministic HIL test on their second day and release Excel packs build themselves.',
      author: 'Daniel Kowalski',
      role: 'VP of Software Quality',
    },
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-manufacturing',
    quote:
      'Before NexonTech, our plant engineers spent Friday nights rerunning serial tests by hand after every firmware patch. Their HIL framework turned a 14-hour sign-off into an unattended morning report and caught two subtle CAN timeout bugs before pilot shipment.',
    name: 'Marcus Lindholm',
    role: 'Director of Production Engineering',
    organization: 'Keller Precision Controls',
    sector: 'Manufacturing',
    outcome: '81% faster end-of-line sign-off',
  },
  {
    id: 't-supermarket',
    quote:
      'Our branch managers resisted heavy ERP tools, yet fragile spreadsheets were costing us thousands in missed vendor credits. The automated Excel pipeline takes three minutes every morning and already paid for itself five times over in caught billing errors.',
    name: 'Priya Nair',
    role: 'Head of Retail Operations',
    organization: 'FreshLine Regional Markets',
    sector: 'Supermarkets',
    outcome: '₹1.2 Cr annual billing drift identified across 38 stores',
  },
  {
    id: 't-enterprise',
    quote:
      'We hired them to fix flaky test suites across four embedded teams. They delivered a remarkably clean Python architecture, thorough documentation, and automated Excel traceability packs that our leadership relies on for every milestone review.',
    name: 'Daniel Kowalski',
    role: 'VP of Software Quality',
    organization: 'Stratos Mobility Systems',
    sector: 'Enterprise',
    outcome: 'Flaky failure rate reduced from 14.8% to 0.3%',
  },
];

export const BLOG_POSTS: BlogArticle[] = [
  {
    id: 'deterministic-hil-fixtures',
    category: 'Embedded Testing',
    date: 'December 12, 2026',
    readTime: '6 min read',
    title: 'Why Most Hardware-in-the-Loop Suites Fail After 100 Tests (And How to Fix State Isolation)',
    excerpt:
      'A practical pattern for scoping power-rail resets, CAN buffer flushes, and fixture teardowns so your overnight regression suite stops producing phantom Monday-morning failures.',
    author: 'NexonTech Engineering',
    featured: true,
    image: '/src/assets/images/blog_hil_framework_1798549258262.jpg',
    imageAlt: 'Macro overhead view of a matte black ECU circuit board inside a brushed aluminum HIL test fixture with gold spring probes',
    sections: [
      {
        heading: 'The Hidden Cost of Shared Hardware State',
        paragraphs: [
          'In pure web automation, spinning up a fresh browser context costs milliseconds. On an embedded lab bench, a single microcontroller retains fault latches, buffered UART bytes, and residual capacitor charge long after a test function returns.',
          'When teams write HIL suites using fixed sleep delays and global bus handles, test #84 fails only because test #19 left a diagnostic session open. Engineers soon lose trust in red builds and start re-running suites until they turn green—defeating the purpose of automation.',
        ],
      },
      {
        heading: 'Treat Every Bench Resource as a Scoped Fixture',
        paragraphs: [
          'We enforce a strict three-tier fixture hierarchy: session-scoped hardware discovery, module-scoped firmware flashing, and function-scoped electrical reset with bus drain. Never call raw time.sleep() where a signal-assertion poll can exit the moment the ECU transitions state.',
        ],
        code: {
          label: 'pytest fixture pattern (Python)',
          snippet: `@pytest.fixture(scope="function")
def clean_ecu_bus(psu, can_bus, target_cfg):
    psu.set_voltage(0.0)
    can_bus.flush_rx()
    wait_until(lambda: psu.measure_current() < 0.01, timeout=1.5)

    psu.set_voltage(target_cfg.nominal_v)
    wait_for_frame(can_bus, arbitration_id=0x101, timeout=2.0)

    yield can_bus

    # Capture trailing diagnostic faults on teardown
    if hasattr(psu, "capture_fault_snapshot"):
        psu.capture_fault_snapshot()`,
        },
      },
      {
        heading: 'Attach Raw Artifacts Before Cleaning Up',
        paragraphs: [
          'Whenever an assertion fails, archive the last 10 seconds of CAN/LIN frames and power-rail current draw before resetting the board. That single habit cuts root-cause triage time in half during high-pressure plant ramp-ups.',
        ],
      },
    ],
    takeaway:
      'Replace blind sleep delays with bounded polling and function-scoped electrical resets to keep HIL flakiness below 1% at scale.',
  },
  {
    id: 'excel-power-query-supermarkets',
    category: 'Excel Automation',
    date: 'November 28, 2026',
    readTime: '5 min read',
    title: 'Automating 30+ Store Inventory Spreadsheets Without Breaking Store Manager Workflows',
    excerpt:
      'How supermarket chains eliminate hours of manual VLOOKUP patching by pairing strict Power Query ingestion contracts with automated Python reconciliation checks.',
    author: 'NexonTech Engineering',
    sections: [
      {
        heading: 'Keep the Front-End Familiar, Harden the Pipeline Behind It',
        paragraphs: [
          'Retail operations teams live inside Excel because it is fast, flexible, and requires zero procurement cycles. Ripping out spreadsheets for a rigid custom web portal often fails on the store floor.',
          'The reliable middle ground is decoupling raw data entry from reporting tabs. Store exports drop into a watched folder; an automated validator enforces column types, strips trailing whitespace, detects duplicate invoice IDs, and refreshes the clean executive summary workbook.',
        ],
      },
      {
        heading: 'Three Checks That Catch 90% of Margin Leakage',
        paragraphs: [
          'First, flag any unit-cost delta exceeding 1.5% against the contracted supplier master sheet. Second, match credit memos against returned damaged-produce logs weekly instead of quarterly. Third, separate promo discount days from baseline velocity so automated reorder formulas never over-order perishables.',
        ],
      },
    ],
    takeaway:
      'Automate ingestion, schema validation, and discrepancy flags behind the scenes so your staff get trusted numbers inside the Excel layout they already know.',
  },
  {
    id: 'layered-test-framework-architecture',
    category: 'Frameworks',
    date: 'November 09, 2026',
    readTime: '7 min read',
    title: 'Designing a Test Framework That Runs Identically on SIL Laptops and Plant HIL Racks',
    excerpt:
      'Use thin hardware abstraction interfaces and YAML environment profiles so embedded developers write one test suite that scales from pull-request checks to end-of-line benches.',
    author: 'NexonTech Engineering',
    sections: [
      {
        heading: 'Stop Writing Bench-Specific Test Logic',
        paragraphs: [
          'If your test assertions directly call vendor DLLs or hardcoded COM ports, those tests cannot run until a physical lab bench is free. That turns shared HIL racks into an expensive queue bottleneck.',
          'By separating intent (what the system must do) from transport (serial, CAN, TCP, or virtual simulator), your engineering team validates 70% of logic changes on laptops before ever reserving lab hardware.',
        ],
        code: {
          label: 'environment profile (YAML)',
          snippet: `bench_profile:
  mode: hil_station_04   # switch to "sil_local" in CI PR checks
  transport: socketcan
  channel: can0
  bitrate: 500000
  power_supply:
    driver: scpi_lan
    host: 10.24.4.18
    nominal_voltage: 12.6`,
        },
      },
      {
        heading: 'Make Reporting Serve Both Engineers and Management',
        paragraphs: [
          'Engineers want failing stack traces and signal plots; plant directors want a clean Excel pass/fail summary grouped by safety requirement ID. Emit both formats from the same CI pipeline run so nobody wastes Friday afternoon building status decks.',
        ],
      },
    ],
    takeaway:
      'Decouple test intent from hardware drivers via configuration profiles to run the same deterministic suite across SIL simulation and factory HIL benches.',
  },
  {
    id: 'openpyxl-vs-vba-enterprise',
    category: 'Excel Automation',
    date: 'October 21, 2026',
    readTime: '4 min read',
    title: 'VBA vs. Power Query vs. Python OpenPyXL: Choosing the Right Tool for Plant Reporting',
    excerpt:
      'A straightforward decision matrix for engineering managers deciding whether to refactor legacy macro-enabled workbooks or move heavy batch processing to scheduled Python jobs.',
    author: 'NexonTech Engineering',
    sections: [
      {
        heading: 'Match the Tool to Row Volume and Audit Needs',
        paragraphs: [
          'For interactive button-driven templates under 15,000 rows shared strictly on Windows desktops, clean VBA or Office Scripts remains fast to deploy and simple for local teams to maintain.',
          'When workbooks join multiple vendor CSVs, exceed 100,000 rows, or require version-controlled Git reviews and scheduled unattended runs on a server, Python (Pandas + OpenPyXL) outperforms macros by orders of magnitude while still writing polished formatted .xlsx deliverables.',
        ],
      },
      {
        heading: 'Avoid Silent Macro Corruption',
        paragraphs: [
          'Whichever path you select, lock formula cells, store raw input snapshots with timestamps, and write explicit error summary tabs so an unexpected vendor header change never silently shifts a VLOOKUP column.',
        ],
      },
    ],
    takeaway:
      'Use Power Query for repeatable merges, VBA/Office Scripts for lightweight UI helpers, and Python OpenPyXL for audited, high-volume automated pipelines.',
  },
];

export const PRODUCTS: ProductSample[] = [
  {
    id: 'gst-billing-invoicing',
    index: '01.',
    category: 'Billing & Retail',
    name: 'GST Billing & Invoicing Suite',
    target: 'Retail Shops · Small Traders',
    deployment: 'Desktop (Offline-First) or Cloud',
    summary:
      'Fast thermal and A4 GST billing with HSN codes, dynamic UPI QR codes on printed bills, and monthly GSTR-1 ready Excel exports.',
    features: [
      'CGST, SGST, and IGST auto-calculation with HSN master lookup',
      'Instant thermal receipt (58mm/80mm) and A4 PDF invoice printing',
      'One-click UPI QR payment code and credit-balance footer',
      'Clean GSTR-1 and party ledger CSV/Excel export for your CA',
    ],
    stack: 'React · TypeScript · SQLite · Electron / Web',
    contactSector: 'Supermarket / Retail Chain',
    contactFocus: 'End-to-End QA Audit',
  },
  {
    id: 'supermarket-pos-barcode',
    index: '02.',
    category: 'Billing & Retail',
    name: 'Supermarket POS & Barcode Checkout',
    target: 'Supermarkets · Departmental Stores',
    deployment: 'Local LAN Multi-Counter',
    summary:
      'Multi-lane barcode billing with weighing-scale integration, expiry-date batch tracking, customer loyalty points, and shift cash-drawer close.',
    features: [
      'Rapid barcode scanner input with keyboard-first checkout flow',
      'Near-expiry stock alerts for FMCG, dairy, and packaged goods',
      'Hold-bill queue, partial cash/UPI split payments, and returns',
      'Automated end-of-day Z-report synced to Excel summary sheets',
    ],
    stack: 'Node.js · PostgreSQL · React · Thermal ESC/POS',
    contactSector: 'Supermarket / Retail Chain',
    contactFocus: 'Excel Sheet & Reporting Automation',
  },
  {
    id: 'wholesale-stock-godown',
    index: '03.',
    category: 'Billing & Retail',
    name: 'Wholesale Stock & Godown Tracker',
    target: 'Distributors · Small Wholesalers',
    deployment: 'Web or On-Premise Office PC',
    summary:
      'Track incoming purchase challans, godown transfers, batch prices, and pending dealer payments from a single clutter-free interface.',
    features: [
      'Multi-godown stock movement with low-stock reorder triggers',
      'Party-wise credit limit warnings and aging due summary',
      'Purchase order to GRN comparison flagging quantity shortages',
      'Exportable price lists and stock-valuation sheets in Excel',
    ],
    stack: 'Python · FastAPI · React · PostgreSQL',
    contactSector: 'Supermarket / Retail Chain',
    contactFocus: 'Excel Sheet & Reporting Automation',
  },
  {
    id: 'restaurant-kot-billing',
    index: '04.',
    category: 'Billing & Retail',
    name: 'Restaurant KOT & Table Billing App',
    target: 'Cafes · Bakeries · Cloud Kitchens',
    deployment: 'LAN Tablet & Counter PC',
    summary:
      'Manage dine-in tables, takeaway tokens, split bills, and instant Kitchen Order Ticket (KOT) printing without recurring per-order fees.',
    features: [
      'Live table occupancy grid with merge, split, and transfer options',
      'Instant KOT routing to separate kitchen and beverage printers',
      'Recipe ingredient consumption tracking for high-cost items',
      'Daily item-wise sales mix and GST tax summary report',
    ],
    stack: 'React · Express · SQLite · ESC/POS Printing',
    contactSector: 'Supermarket / Retail Chain',
    contactFocus: 'End-to-End QA Audit',
  },
  {
    id: 'whatsapp-ledger-reminders',
    index: '05.',
    category: 'Billing & Retail',
    name: 'WhatsApp Ledger & Due Reminders',
    target: 'B2B Suppliers · MSME Traders',
    deployment: 'Windows Tool / Cloud Worker',
    summary:
      'Automatically send PDF invoices, dispatch notes, and polite overdue payment reminders to customer WhatsApp numbers straight from your Excel or billing sheet.',
    features: [
      'Scheduled weekly aging reminders with attached ledger PDFs',
      'Read-only Excel sheet trigger for instant dispatch confirmations',
      'Rate-limited sending queue with delivery log tracking',
      'Supports custom Tamil, Hindi, and English message templates',
    ],
    stack: 'Python · WhatsApp Cloud API · OpenPyXL · ReportLab',
    contactSector: 'Supermarket / Retail Chain',
    contactFocus: 'Excel Sheet & Reporting Automation',
  },
  {
    id: 'excel-daily-reconciliation',
    index: '06.',
    category: 'Excel Automation',
    name: 'Daily Excel Reconciliation Engine',
    target: 'Multi-Branch Retail · Agencies',
    deployment: 'Desktop Excel + Python Script',
    summary:
      'Merge daily branch POS exports, UPI settlements, and supplier invoices into one locked executive workbook with automatic mismatch flags.',
    features: [
      'One-click refresh powered by Power Query and Python validation',
      'Highlights missing bank credits, duplicate bills, and price drift',
      'Protects master formulas from accidental staff overwrites',
      'Replaces 3–4 hours of daily manual VLOOKUP patching',
    ],
    stack: 'Excel · Power Query · Python · Pandas · OpenPyXL',
    contactSector: 'Supermarket / Retail Chain',
    contactFocus: 'Excel Sheet & Reporting Automation',
  },
  {
    id: 'tally-to-excel-dashboard',
    index: '07.',
    category: 'Excel Automation',
    name: 'Tally-to-Excel Management Dashboard',
    target: 'MSME Owners · Finance Teams',
    deployment: 'Local Windows PC (No Cloud Upload)',
    summary:
      'Turn raw Tally Prime XML/CSV ledger dumps into crisp visual P&L, cash-flow, receivable aging, and expense comparison dashboards inside Excel.',
    features: [
      'Scheduled overnight sync pulling vouchers and trial balances',
      'Top-20 overdue customer aging view with colour-coded thresholds',
      'Month-on-month gross margin and GST liability trend charts',
      'Zero sensitive accounting data leaves your office network',
    ],
    stack: 'Excel · Power Query · Tally XML API · VBA',
    contactSector: 'Enterprise Engineering',
    contactFocus: 'Excel Sheet & Reporting Automation',
  },
  {
    id: 'bom-production-costing',
    index: '08.',
    category: 'Excel Automation',
    name: 'BOM & Production Costing Workbook',
    target: 'Fabrication · Small Scale Factories',
    deployment: 'Locked Excel Workbook / Office 365',
    summary:
      'Calculate exact unit manufacturing cost across steel, plastics, fasteners, machining hours, and scrap loss before quoting any buyer.',
    features: [
      'Single-cell raw-material rate update recalculates all product BOMs',
      'Tracks planned vs. actual consumption and shift scrap percentage',
      'Generates clean customer quotation PDFs directly from job sheets',
      'Version history tab preserves previous tender quote rates',
    ],
    stack: 'Excel · Power Query · Office Scripts · VBA',
    contactSector: 'Manufacturing Plant',
    contactFocus: 'Excel Sheet & Reporting Automation',
  },
  {
    id: 'payroll-attendance-excel',
    index: '09.',
    category: 'Excel Automation',
    name: 'Payroll, Attendance & Shift Excel Suite',
    target: 'Workshops · Garment & Food Units',
    deployment: 'Windows Excel Automation',
    summary:
      'Import biometric machine punch logs, calculate shift overtime, PF/ESI deductions, and salary advances, and export individual PDF payslips in seconds.',
    features: [
      'Parses eSSL, ZKTeco, and generic biometric CSV/DAT punch exports',
      'Handles night-shift wrap-arounds, half-days, and holiday overtime',
      'Automated PF, ESI, and advance EMI deduction schedules',
      'Bulk generates printable or WhatsApp-ready PDF salary slips',
    ],
    stack: 'Excel · VBA · Python · OpenPyXL · ReportLab',
    contactSector: 'Manufacturing Plant',
    contactFocus: 'Excel Sheet & Reporting Automation',
  },
  {
    id: 'nse-bse-algo-bridge',
    index: '10.',
    category: 'Trading & Finance',
    name: 'NSE/BSE Algorithmic Trading Bridge',
    target: 'Prop Desks · Active Retail Traders',
    deployment: 'Local PC or Dedicated India VPS',
    summary:
      'Connect TradingView webhook alerts or custom Python strategies straight to Indian broker APIs with hard daily loss limits and instant order logging.',
    features: [
      'Supports Zerodha Kite, Angel One, Dhan, and Fyers REST/WebSocket APIs',
      'Built-in max-drawdown kill switch, slippage cap, and lot-size guard',
      'Real-time order fill confirmation logged to Excel and Telegram',
      'Paper-trading dry-run mode to validate rules before live capital',
    ],
    stack: 'Python · FastAPI · Broker APIs · WebSockets · SQLite',
    contactSector: 'Enterprise Engineering',
    contactFocus: 'Test Automation Framework Architecture',
  },
  {
    id: 'intraday-stock-screener',
    index: '11.',
    category: 'Trading & Finance',
    name: 'Intraday Stock Screener & Alert Bot',
    target: 'Independent Traders · Research Analysts',
    deployment: 'Lightweight Python Cloud/Desktop Bot',
    summary:
      'Scan NSE watchlists continuously for volume spikes, VWAP crossovers, ORB breakouts, and RSI divergences with clean instant alerts.',
    features: [
      'Customizable multi-timeframe indicator rules across NIFTY 500',
      'Deduplicated alerts pushed to Telegram, Discord, or WhatsApp',
      'Auto-logs every triggered setup with EOD return tracking in Excel',
      'Low-latency polling respecting broker API rate limits cleanly',
    ],
    stack: 'Python · Pandas · TA-Lib · Telegram Bot API',
    contactSector: 'Enterprise Engineering',
    contactFocus: 'Test Automation Framework Architecture',
  },
  {
    id: 'options-strategy-backtester',
    index: '12.',
    category: 'Trading & Finance',
    name: 'Options Chain & Strategy Backtester',
    target: 'Options Traders · Advisory Boutiques',
    deployment: 'Python Engine + Excel Report Pack',
    summary:
      'Backtest NIFTY, BANKNIFTY, and FINNIFTY intraday or positional option spreads against historical minute data with realistic brokerage and STT.',
    features: [
      'Models straddles, strangles, iron condors, and dynamic adjustments',
      'Includes brokerage, STT, stamp duty, and configurable slippage',
      'Outputs equity curve, max drawdown, win-rate, and expectancy tabs',
      'Exports structured trade-by-trade Excel journal for manual review',
    ],
    stack: 'Python · NumPy · Pandas · OpenPyXL · Plotly',
    contactSector: 'Enterprise Engineering',
    contactFocus: 'Excel Sheet & Reporting Automation',
  },
  {
    id: 'portfolio-capital-gains-tax',
    index: '13.',
    category: 'Trading & Finance',
    name: 'Portfolio & Capital Gains Tax Automator',
    target: 'Family Offices · Tax Consultants · CAs',
    deployment: 'Offline Desktop Excel + Python Tool',
    summary:
      'Combine PDF/CSV tradebooks from multiple brokers to generate FIFO short-term/long-term capital gains statements formatted for Indian ITR filing.',
    features: [
      'Merges contract notes across Zerodha, Upstox, Groww, and ICICI Direct',
      'Applies FIFO matching, corporate actions, bonus splits, and charges',
      'Separates intraday speculative, F&O turnover, STCG, and LTCG buckets',
      'Creates clean audit-ready Excel workbooks for CA sign-off',
    ],
    stack: 'Python · Pandas · PDFPlumber · OpenPyXL',
    contactSector: 'Enterprise Engineering',
    contactFocus: 'Excel Sheet & Reporting Automation',
  },
  {
    id: 'embedded-firmware-auto-flasher',
    index: '14.',
    category: 'Embedded & Plant',
    name: 'Embedded Firmware Auto-Flasher & Tester',
    target: 'PCB Assemblers · Electronics MSMEs',
    deployment: 'Station PC + USB/CAN/JTAG Fixture',
    summary:
      'Operator-friendly end-of-line bench app that scans a board barcode, flashes production firmware, runs sanity checks, and prints a pass sticker.',
    features: [
      'One-button station UI designed for non-engineer assembly operators',
      'Supports STM32, ESP32, PIC, and AVR flashing plus UART/CAN checks',
      'Logs serial number, firmware hash, and voltage measurements to CSV/Excel',
      'Locks board test records to prevent duplicate shipment of failed units',
    ],
    stack: 'Python · PySerial · python-can · OpenOCD · PyQt',
    contactSector: 'Manufacturing Plant',
    contactFocus: 'Embedded SW Automation Testing',
  },
  {
    id: 'pytest-hil-harness',
    index: '15.',
    category: 'Embedded & Plant',
    name: 'Pytest HIL Regression Harness',
    target: 'Automotive & Industrial OEMs',
    deployment: 'Lab Rig + Jenkins / GitLab CI',
    summary:
      'Reusable hardware-in-the-loop test architecture automating power cycling, relay banks, fault injection, and requirement-mapped Excel reports.',
    features: [
      'Clean hardware abstraction layer runs on both SIL laptops and HIL racks',
      'Automated power-supply SCPI control and CAN/LIN frame capture on failure',
      'Zero-flakiness function-scoped fixture resets and bounded polling',
      'Emits JUnit XML for CI and readable Excel pass/fail packs for QA leads',
    ],
    stack: 'Python · Pytest · SCPI · CAN/LIN · Jenkins',
    contactSector: 'Automotive / Industrial OEM',
    contactFocus: 'Embedded SW Automation Testing',
  },
  {
    id: 'machine-oee-downtime-logger',
    index: '16.',
    category: 'Embedded & Plant',
    name: 'Machine Downtime & OEE Floor Logger',
    target: 'Injection Moulding · CNC Workshops',
    deployment: 'Factory LAN + PLC / Sensor Gateway',
    summary:
      'Capture shift cycle counts, idle minutes, and operator rejection reasons from shop-floor machines and compile automatic morning OEE Excel reports.',
    features: [
      'Reads digital pulse counters or Modbus/OPC-UA PLC registers reliably',
      'Simple operator screen to tag breakdowns (tooling, power, material)',
      'Computes shift-wise Availability, Performance, Quality, and OEE',
      'Delivers daily plant bottleneck digest via Excel and email/WhatsApp',
    ],
    stack: 'Python · Modbus TCP · SQLite · React · OpenPyXL',
    contactSector: 'Manufacturing Plant',
    contactFocus: 'Embedded SW Automation Testing',
  },
];

