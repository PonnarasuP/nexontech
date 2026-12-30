import { PRODUCTS, type ProductSample } from '../data/content';

export interface ChatAction {
  label: string;
  type: 'whatsapp' | 'email' | 'linkedin' | 'scroll' | 'product' | 'enquiry';
  target: string;
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actions?: ChatAction[];
}

export const QUICK_PROMPTS = [
  'Billing & Supermarket POS',
  'Excel & Tally Automation',
  'Stock Trading Bots',
  'Embedded SW Testing',
  'Ask for Free Demo',
];

export const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'bot',
  text: 'Hi! I am the NexonTech assistant. Ask me about our embedded SW testing, Excel automation, billing software, trading bots, or how to book a free demo.',
  actions: [
    { label: 'Ask for Free Demo', type: 'enquiry', target: 'popup' },
    { label: 'Browse 16 Products', type: 'scroll', target: 'products' },
  ],
};

function makeProductActions(matches: ProductSample[]): ChatAction[] {
  const actions: ChatAction[] = matches.slice(0, 2).map((p) => ({
    label: `View: ${p.name}`,
    type: 'product',
    target: p.id,
  }));
  actions.push({
    label: 'Ask for Free Demo on WhatsApp',
    type: 'whatsapp',
    target: `Hello NexonTech, I would like a free demo of ${matches[0].name}.`,
  });
  return actions;
}

export function generateBotReply(rawInput: string): ChatMessage {
  const q = rawInput.trim().toLowerCase();
  const id = `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

  // Pricing / Cost / Rollout / Free Demo
  if (/(price|pricing|cost|rate|budget|charge|fee|how much|timeline|rollout|duration|days|weeks|quote|demo)/.test(q)) {
    return {
      id,
      sender: 'bot',
      text: 'Pricing and rollout depend on your exact workflow size, integrations, and hardware setup—so we do not list fixed prices. Ask for a free demo and we will walk you through the right solution and share a tailored quote.',
      actions: [
        { label: 'Open Enquiry Form', type: 'enquiry', target: 'popup' },
        {
          label: 'Ask for Free Demo on WhatsApp',
          type: 'whatsapp',
          target: 'Hello NexonTech, I would like to ask for a free demo and discuss pricing and rollout for my requirement.',
        },
      ],
    };
  }

  // Contact / WhatsApp / Email / Location
  if (/(contact|whatsapp|phone|number|call|email|mail|location|where|coimbatore|tamil nadu|india|reach)/.test(q)) {
    return {
      id,
      sender: 'bot',
      text: 'NexonTech Solutions operates from Coimbatore, Tamil Nadu, India. You can reach us directly on WhatsApp at +91 99627 83386 or email nexontech.solution@gmail.com.',
      actions: [
        {
          label: 'Chat on WhatsApp',
          type: 'whatsapp',
          target: 'Hello NexonTech, I would like to discuss an automation requirement.',
        },
        { label: 'Email Us', type: 'email', target: 'nexontech.solution@gmail.com' },
        { label: 'Open Enquiry Form', type: 'enquiry', target: 'popup' },
      ],
    };
  }

  // Founder / LinkedIn / Experience
  if (/(founder|ponnarasu|linkedin|who|about|experience|education|degree|mepco|profile|consultant)/.test(q)) {
    return {
      id,
      sender: 'bot',
      text: 'NexonTech Solutions is led by Ponnarasu Periyasamy, Software Test Architect based in Coimbatore with 15+ years of embedded, validation, and engineering automation experience (B.E. ECE, Mepco Schlenk Engineering College). Visit his LinkedIn profile to review his full career history.',
      actions: [
        {
          label: 'View LinkedIn Profile',
          type: 'linkedin',
          target: 'https://www.linkedin.com/in/ponnarasu-periyasamy-4b3b7145/',
        },
        { label: 'Ask for Free Demo', type: 'enquiry', target: 'popup' },
      ],
    };
  }

  // Specific product matches by keyword
  const productKeywordMap: { regex: RegExp; ids: string[] }[] = [
    {
      regex: /(gst|invoice|invoicing|thermal|upi|billing|pos|supermarket|barcode|godown|wholesale|kot|restaurant|cafe|reminder)/,
      ids: ['gst-billing-invoicing', 'supermarket-pos-barcode', 'wholesale-stock-godown', 'restaurant-kot-billing', 'whatsapp-ledger-reminders'],
    },
    {
      regex: /(excel|spreadsheet|tally|power query|vba|openpyxl|payroll|attendance|biometric|bom|costing|reconcil)/,
      ids: ['excel-daily-reconciliation', 'tally-to-excel-dashboard', 'bom-production-costing', 'payroll-attendance-excel'],
    },
    {
      regex: /(stock|trading|trade|algo|nse|bse|nifty|banknifty|option|backtest|screener|zerodha|angel|dhan|fyers|capital gain|itr|tax|portfolio)/,
      ids: ['nse-bse-algo-bridge', 'intraday-stock-screener', 'options-strategy-backtester', 'portfolio-capital-gains-tax'],
    },
    {
      regex: /(embedded|hil|sil|canoe|capl|vteststudio|ni daq|ecu|firmware|flasher|pytest|robot|can\b|lin\b|uart|spi|oee|plc|modbus|downtime|manufacturing|plant)/,
      ids: ['embedded-firmware-auto-flasher', 'pytest-hil-harness', 'machine-oee-downtime-logger'],
    },
  ];

  // First check exact product name words
  const directMatches = PRODUCTS.filter((p) => {
    const hay = `${p.name} ${p.summary} ${p.stack} ${p.target}`.toLowerCase();
    return q.length >= 4 && q.split(/\s+/).some((w) => w.length >= 4 && hay.includes(w));
  });

  for (const group of productKeywordMap) {
    if (group.regex.test(q)) {
      const groupProducts = group.ids
        .map((pid) => PRODUCTS.find((p) => p.id === pid))
        .filter((p): p is ProductSample => Boolean(p));
      const list = groupProducts.map((p) => `• ${p.name}`).join('\n');
      return {
        id,
        sender: 'bot',
        text: `Here are matching MSME solutions we customize:\n${list}\n\nClick any sample below to inspect features or ask for a free demo.`,
        actions: makeProductActions(groupProducts),
      };
    }
  }

  if (directMatches.length > 0) {
    const list = directMatches
      .slice(0, 3)
      .map((p) => `• ${p.name} (${p.category})`)
      .join('\n');
    return {
      id,
      sender: 'bot',
      text: `I found these matching solutions:\n${list}`,
      actions: makeProductActions(directMatches),
    };
  }

  // Case studies / testimonials / blog
  if (/(case study|case studies|testimonial|review|client|proof|blog|article|insight)/.test(q)) {
    return {
      id,
      sender: 'bot',
      text: 'You can explore our manufacturing, supermarket, and enterprise case studies, read client testimonials, or browse technical articles in the Insights section.',
      actions: [
        { label: 'View Case Studies', type: 'scroll', target: 'case-studies' },
        { label: 'Read Insights', type: 'scroll', target: 'insights' },
      ],
    };
  }

  // Greeting
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|namaste|vanakkam)/.test(q)) {
    return {
      id,
      sender: 'bot',
      text: 'Hello! How can NexonTech Solutions help your team today? We specialize in embedded SW automation testing, test frameworks, Excel automation, GST billing software, and trading automation.',
      actions: [
        { label: 'Browse Products', type: 'scroll', target: 'products' },
        { label: 'Ask for Free Demo', type: 'enquiry', target: 'popup' },
      ],
    };
  }

  // Fallback
  return {
    id,
    sender: 'bot',
    text: 'I can help with our 16 MSME software & automation samples (billing, Excel/Tally, stock trading bots, embedded HIL/SIL testing) or connect you directly with Ponnarasu for a custom requirement.',
    actions: [
      { label: 'Open Enquiry Form', type: 'enquiry', target: 'popup' },
      {
        label: 'Ask on WhatsApp',
        type: 'whatsapp',
        target: `Hello NexonTech, I have a question: ${rawInput.trim()}`,
      },
      { label: 'Browse Products', type: 'scroll', target: 'products' },
    ],
  };
}
