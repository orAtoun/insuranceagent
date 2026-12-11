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
      'So, how does CoverOS actually work? The idea is simple. The family uploads all its insurance policies once, and from that point, CoverOS provides four main capabilities. First, ask before you pay. We provide an easy-to-use interface where you can ask any question about your insurance coverage in plain language and get a clear answer based on your actual policies. No need to go through dozens of pages or contact different insurance providers. Second, claim in a minute. One place to submit claims across all your insurance providers. Our agent checks the required documents, calculates the expected refund, and prepares the claim for your approval. These are the two capabilities we’ve already built and tested. Moving forward, we want to introduce two additional capabilities. Track and audit. It’s not just about submitting the claim. It’s about closing the loop, making sure you actually get your money back, and identifying overlapping or unnecessary coverage. And finally, plan big events. Imagine you’re expecting a baby or planning surgery. CoverOS helps you understand in advance what you’re entitled to, which provider covers each step, and how to maximize your benefits. Essentially, we want to move families from reactively dealing with insurance to proactively managing it.',
    beats: [
      {
        cue: 'One Library · 4 Capabilities',
        text: 'So, how does CoverOS actually work? The idea is simple. The family uploads all its insurance policies **once**, and from that point, CoverOS provides **four main capabilities**.',
      },
      {
        cue: '1 · Ask Before You Pay',
        text: 'First, **ask before you pay**. We provide an easy-to-use interface where you can ask any question about your insurance coverage in plain language and get a clear answer based on your actual policies. No need to go through dozens of pages or contact different insurance providers.',
      },
      {
        cue: '2 · Claim in a Minute',
        text: 'Second, **claim in a minute**. One place to submit claims across all your insurance providers. Our agent checks the required documents, calculates the expected refund, and prepares the claim for your approval. These are the two capabilities we’ve **already built and tested**.',
      },
      {
        cue: '3 · Track & Audit (Next)',
        text: 'Moving forward, we want to introduce two additional capabilities. **Track and audit.** It’s not just about submitting the claim. It’s about closing the loop, making sure you actually get your money back, and identifying overlapping or unnecessary coverage.',
      },
      {
        cue: '4 · Plan Big Events (Next)',
        text: 'And finally, **plan big events.** Imagine you’re expecting a baby or planning surgery. CoverOS helps you understand in advance what you’re entitled to, which provider covers each step, and how to maximize your benefits.',
      },
      {
        cue: 'Close · Reactive → Proactive',
        text: 'Essentially, we want to move families from **reactively dealing with insurance** to **proactively managing it**.',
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
      'So, I’ll quickly show you how CoverOS works. In this example, Noa asks whether Uri’s visit to a specialist is covered. CoverOS shows her which plan to contact first, how much she might get back, and where that information comes from in her policies. She starts with Maccabi Sheli, which could reimburse about 500 shekels. Then she can claim another 1,000 from Migdal. After the visit, Noa uploads the receipt. CoverOS checks the letter from Maccabi and the waiting period, then prepares the claim for her to review. Altogether, she could get about 1,500 shekels back. Later, Noa needs to see a specialist herself. Her Migdal policy excludes the visit, but CoverOS finds coverage through her Phoenix plan at work.',
    beats: [
      {
        step: 0,
        cue: '1 · Ask Before You Pay',
        text: 'So, I’ll quickly show you how CoverOS works. In this example, Noa asks whether Uri’s visit to a specialist is covered. CoverOS shows her which plan to contact first, how much she might get back, and where that information comes from in her policies. She starts with **Maccabi Sheli**, which could reimburse about **500 shekels**. Then she can claim another **1,000 from Migdal**.',
      },
      {
        step: 1,
        cue: 'CLICK → 2 · Claim in a Minute',
        text: 'After the visit, Noa uploads the receipt. CoverOS checks the letter from Maccabi and the waiting period, then prepares the claim for her to review. Altogether, she could get about **1,500 shekels back**.',
      },
      {
        step: 2,
        cue: 'CLICK → Side Case · Noa’s Own Specialist',
        text: 'Later, Noa needs to see a specialist herself. Her Migdal policy **excludes the visit**, but CoverOS finds coverage through her **Phoenix plan at work**.',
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
      'Just a quick word about the team. Or focuses on making the product easy to use. My background is in finance, so I focus on how the policy terms affect what people can actually get back. Sergey brings go-to-market experience from Google Cloud and focuses on how we reach customers. The idea is that families can subscribe directly, or employers can offer CoverOS as a benefit. We don’t take commissions from insurers. For now, we’re focused on helping families use the health insurance they already have. Later, once we have the right licensing, we’d like to help them find policies that fit their needs. We could eventually do the same for travel, home, and car insurance. That’s it from us. Thanks.',
    beats: [
      {
        cue: 'The Team',
        text: 'Just a quick word about the team. **Or** focuses on making the product easy to use. My background is in **finance**, so I focus on how the policy terms affect what people can actually get back. **Sergey** brings go-to-market experience from **Google Cloud** and focuses on how we reach customers.',
      },
      {
        cue: 'Business Model',
        text: 'The idea is that **families can subscribe directly**, or **employers can offer CoverOS as a benefit**. We **don’t take commissions** from insurers.',
      },
      {
        cue: 'Vision & Close',
        text: 'For now, we’re focused on helping families use the health insurance they already have. Later, once we have the right licensing, we’d like to help them **find policies that fit their needs**. We could eventually do the same for **travel, home, and car insurance**. That’s it from us. Thanks.',
      },
    ],
  },
];
