export interface ScriptBeat {
  /** For multi-step slides (e.g. Slide 2), which build step (0-based) this beat belongs to. */
  step?: number;
  /** Short cue shown before this beat (e.g. 'CLICK → Kids' or 'Problem 1'). */
  cue?: string;
  /** Spoken English text. Wrap key emphasis words/numbers in **double asterisks**. */
  text: string;
}

export interface SlideMeta {
  id: string;
  label: string;
  shortTitle: string;
  timing: string;
  theme: 'light' | 'dark';
  /** Number of in-slide build steps (→ / Space advances them before moving on). */
  steps?: number;
  speakerNote: string;
  beats: ScriptBeat[];
}

export const SLIDES_META: SlideMeta[] = [
  {
    id: 'cover',
    label: '01 · Cover',
    shortTitle: 'Cover',
    timing: '0:00 – 0:20',
    theme: 'light',
    speakerNote:
      'Hi, we’re Or, Yuval, and Sergey. Israeli families pay thousands of shekels a year for health insurance — and when they actually need it, they don’t know how to use it. We’re building CoverOS: an independent AI assistant that helps families use the health insurance they already pay for.',
    beats: [
      {
        cue: 'Opening Hook',
        text: 'Hi, we’re Or, Yuval, and Sergey. Israeli families pay thousands of shekels a year for health insurance — and when they actually need it, they don’t know how to use it.',
      },
      {
        cue: 'One-Liner',
        text: 'We’re building **CoverOS**: an independent AI assistant that helps families use the health insurance they already pay for.',
      },
    ],
  },
  {
    id: 'problem',
    label: '02 · The Problem',
    shortTitle: 'Problem',
    timing: '0:20 – 1:15',
    theme: 'light',
    steps: 4,
    speakerNote:
      'Meet Noa and Amit. Besides basic Maccabi and Maccabi Sheli, Amit has a private Harel policy and a Menora plan through work. Noa has a private Migdal policy, with the kids on it, and a Phoenix plan through work — and each of them added the whole family to their work plan. [click] So even their three kids sit on four extra plans — five insurance companies, about ₪1,200 a month. [click] Then their son Uri, who’s five, needs a private specialist. The bill: ₪1,800. [click] Now Noa has four questions: Does basic Maccabi cover it? Who do we send it to first? Which forms does each company want? Can we claim from more than one? So the receipt goes in the drawer — and they pay out of pocket.',
    beats: [
      {
        step: 0,
        cue: 'Step 1 · Parents',
        text: 'Meet Noa and Amit. Besides basic Maccabi and Maccabi Sheli, Amit has a private Harel policy and a Menora plan through work. Noa has a private Migdal policy, with the kids on it, and a Phoenix plan through work — and **each of them added the whole family to their work plan**.',
      },
      {
        step: 1,
        cue: 'CLICK → Step 2 · Kids',
        text: 'So even their three kids sit on **four extra plans** — **five companies**, about **₪1,200 a month**.',
      },
      {
        step: 2,
        cue: 'CLICK → Step 3 · Uri needs a specialist',
        text: 'Then their son **Uri**, who’s five, needs a private specialist. The bill: **₪1,800**.',
      },
      {
        step: 3,
        cue: 'CLICK → Step 4 · 4 Questions & Punchline',
        text: 'Now Noa has four questions: Does basic Maccabi cover it? Who do we send it to first? Which forms does each company want? Can we claim from more than one? So **the receipt goes in the drawer** — and they pay out of pocket.',
      },
    ],
  },
  {
    id: 'market',
    label: '03 · The Market',
    shortTitle: 'Market',
    timing: '1:15 – 2:05',
    theme: 'dark',
    speakerNote:
      'In 2025, Israelis spent 19.6 billion shekels on health insurance. And through our research, we identified two major problems in this market. Problem one — paying twice. The Israeli Competition Authority found that around one in three privately insured people held overlapping insurance coverage. The Ministry of Finance estimated that overlapping surgical coverage alone cost Israeli households around 1.3 billion shekels a year. Problem two — leaving money and care behind. Even when people are entitled to compensation, they don’t always claim it. The Competition Authority found that 70% of people who filed a claim while holding critical illness policies with multiple insurers claimed from only one. On top of that, more than half of Israelis have very limited knowledge of their medical rights, and 27% have delayed or given up seeing a specialist because of the complexity of the process. We’re starting with families with two or more children, where managing multiple policies, insurance providers and medical needs can become particularly complicated.',
    beats: [
      {
        cue: 'Market Size',
        text: 'In 2025, Israelis spent **19.6 billion shekels** on health insurance. And through our research, we identified two major problems in this market.',
      },
      {
        cue: 'Problem 1 · Paying Twice',
        text: '**Problem one — paying twice.** The Israeli Competition Authority found that around **one in three** privately insured people held overlapping insurance coverage. The Ministry of Finance estimated that overlapping surgical coverage alone cost Israeli households around **1.3 billion shekels a year**.',
      },
      {
        cue: 'Problem 2 · Leaving Money & Care Behind',
        text: '**Problem two — leaving money and care behind.** Even when people are entitled to compensation, they don’t always claim it. The Competition Authority found that **70%** of people who filed a claim while holding critical illness policies with multiple insurers claimed from only one. On top of that, more than half of Israelis have very limited knowledge of their medical rights, and **27%** have delayed or given up seeing a specialist because of the complexity of the process.',
      },
      {
        cue: 'Go-to-Market',
        text: 'We’re starting with **families with two or more children**, where managing multiple policies, insurance providers and medical needs can become particularly complicated.',
      },
    ],
  },
  {
    id: 'alternatives',
    label: '04 · Why Existing Tools Fail',
    shortTitle: 'Alternatives',
    timing: '2:05 – 2:40',
    theme: 'light',
    speakerNote:
      'So why hasn’t anyone fixed this? Insurer apps only show their own policy. Har HaBituach lists your policies — but doesn’t read them or help you claim. Insurance agents are paid commissions by the insurers. And rights-recovery firms take a big cut, and only want the big cases. Nobody works only for the family, across all its plans.',
    beats: [
      {
        cue: 'The 4 Gaps',
        text: 'So why hasn’t anyone fixed this? **Insurer apps** only show their own policy. **Har HaBituach** lists your policies — but doesn’t read them or help you claim. **Insurance agents** are paid commissions by the insurers. And **rights-recovery firms** take a big cut, and only want the big cases.',
      },
      {
        cue: 'The Gap CoverOS Owns',
        text: '**Nobody works only for the family, across all its plans.**',
      },
    ],
  },
  {
    id: 'solution',
    label: '05 · The Solution',
    shortTitle: 'Solution',
    timing: '2:40 – 3:20',
    theme: 'light',
    speakerNote:
      'That’s CoverOS. The family uploads all its policies once, and gets four simple tools. Two are built and tested today: Ask before you pay — a clear answer with the exact clause. And Claim in a minute — we check the documents, calculate the refund, and the family approves. Next: Track and audit — what’s left in each plan, and where you’re paying twice. And Plan big events, like a pregnancy or surgery. AI reads the fine print. Code checks the dates, the caps, and the numbers.',
    beats: [
      {
        cue: 'One Library · 4 Tools',
        text: 'That’s CoverOS. The family uploads all its policies once, and gets four simple tools.',
      },
      {
        cue: 'Now · Built & Tested',
        text: '**Two are built and tested today:** *Ask before you pay* — a clear answer with the exact clause. And *Claim in a minute* — we check the documents, calculate the refund, and the family approves.',
      },
      {
        cue: 'Next · Roadmap',
        text: '**Next:** *Track and audit* — what’s left in each plan, and where you’re paying twice. And *Plan big events*, like a pregnancy or surgery.',
      },
      {
        cue: 'Architecture Line',
        text: '**AI reads the fine print. Code checks the dates, the caps, and the numbers.**',
      },
    ],
  },
  {
    id: 'product',
    label: '06 · Product in Action',
    shortTitle: 'Product',
    timing: '3:20 – 4:05',
    theme: 'light',
    steps: 3,
    speakerNote:
      'Here’s how it works. Noa asks: who pays for Uri’s specialist? CoverOS answers in order: Maccabi Sheli first, about ₪500, then Migdal tops up ₪1,000 — with the exact clauses. After the visit, she writes: I want a refund. She uploads the receipt. CoverOS checks the Maccabi letter and the waiting period, and calculates the Migdal refund in code: ₪1,000. Noa approves — and it’s submitted. That’s ₪1,500 back, instead of the drawer. And on another day, Noa asks about a specialist for her own lower back. Migdal has a personal exclusion — but CoverOS finds that her Phoenix work plan covers it, before she pays.',
    beats: [
      {
        step: 0,
        cue: '1 · Ask Before You Pay',
        text: 'Here’s how it works. Noa asks: who pays for Uri’s specialist? CoverOS answers in order: **Maccabi Sheli first**, about ₪500, then **Migdal tops up ₪1,000** — with the exact clauses.',
      },
      {
        step: 1,
        cue: 'CLICK → 2 · Claim in a Minute',
        text: 'After the visit, she writes: I want a refund. She uploads the receipt. CoverOS checks the Maccabi letter and the waiting period, and calculates the **Migdal refund in code: ₪1,000**. Noa approves — and it’s submitted. That’s **₪1,500 back**, instead of the drawer.',
      },
      {
        step: 2,
        cue: 'CLICK → Side Case · Noa’s Back',
        text: 'And on another day, Noa asks about a specialist for her own lower back. Migdal has a **personal exclusion** — but CoverOS finds that her **Phoenix work plan covers it**, **before** she pays.',
      },
    ],
  },
  {
    id: 'why-us',
    label: '07 · Why Us & Vision',
    shortTitle: 'Why Us',
    timing: '4:05 – 4:50',
    theme: 'light',
    speakerNote:
      'Why us? I make complex things simple for consumers. Yuval knows how policies, caps and payouts really work. And Sergey leads go-to-market at Google Cloud — he builds our sales channels. We take no commission from insurers. Families or employers pay us — so we’re always on the family’s side. Today, we help families use the health insurance they already have. Next, with licensing in place, we match each family with better policies. Then travel, home, and car. No more receipts in the drawer. CoverOS: for every Noa and Amit. Thank you.',
    beats: [
      {
        cue: 'The Team',
        text: 'Why us? **I** make complex things simple for consumers. **Yuval** knows how policies, caps and payouts really work. And **Sergey** leads go-to-market at Google Cloud — he builds our sales channels.',
      },
      {
        cue: 'Business Model',
        text: 'We take **no commission from insurers**. Families or employers pay us — so we’re always on the family’s side.',
      },
      {
        cue: 'Vision & Close',
        text: 'Today, we help families use the health insurance they already have. Next, **with licensing in place**, we match each family with better policies. Then travel, home, and car. **No more receipts in the drawer. CoverOS: for every Noa and Amit. Thank you.**',
      },
    ],
  },
];
