export interface SlideMeta {
  id: string;
  label: string;
  theme: 'light' | 'dark';
  speakerNote: string;
}

export const SLIDES_META: SlideMeta[] = [
  {
    id: 'cover',
    label: '01 · Cover',
    theme: 'light',
    speakerNote:
      'Hi everyone — we are Sergey, Yuval, and Or. We are building CoverOS: the independent AI operating system that helps families actually understand and use the health insurance they already pay for.',
  },
  {
    id: 'hook',
    label: '02 · The Hook',
    theme: 'light',
    speakerNote:
      'Meet Noa and Amit — a typical Israeli family of five with three young kids. Between Maccabi Gold, a personal private health policy, and Amit’s workplace group plan, they pay roughly ₪1,100 a month — ₪13,200 every year. Yet the moment a child needs an MRI, or they plan 12 pregnancy tests, Noa is buried in 84-page PDFs, four different apps, and hidden exclusions — with no idea what is actually covered.',
  },
  {
    id: 'tangle',
    label: '03 · The Tangle',
    theme: 'light',
    speakerNote:
      'Why is this so hard? Because in Israel, insurance is not one PDF — it is four overlapping layers across five people. Each family member has their own HMO supplemental plan and personal private policy, and on top of that, Dad’s workplace group policy also covers the kids under completely different rules. Take one real case: an 8-year-old needs an urgent ₪1,800 private MRI. Which policy pays first? Does Dad’s work plan override Mom’s policy? Do they need a referral first? Nobody knows.',
  },
  {
    id: 'market',
    label: '04 · Market & Leakage',
    theme: 'dark',
    speakerNote:
      'This is a massive national problem. Israel’s commercial health market reached ₪17.9 billion in 2024 (CMA). Over 90% of people who buy private health insurance ALSO pay for Maccabi Gold or Clalit supplemental plans (State Comptroller). The Ministries of Finance and Health estimate households waste ₪1.5 billion a year — ₪1,300 to ₪2,000 per family — on overlapping double spend. At the same time, only about half of ₪17.9B flows back as claims, and with Israel’s OECD-leading 2.9 kids per family and 7 doctor visits a year, routine reimbursements get abandoned in paperwork.',
  },
  {
    id: 'alternatives',
    label: '05 · Why Existing Tools Fail',
    theme: 'light',
    speakerNote:
      'Why hasn’t anyone solved this? Every tool today fails on at least two critical dimensions. Insurer apps only see one carrier and never read Maccabi Gold. Har HaBituach is just a static government list with no HMO plans and no policy text. Human agents offer a free check as a sales hook tied to commissions. Rights-recovery firms take a steep percentage only on huge disputes. Nobody gives families an independent workspace across all policies.',
  },
  {
    id: 'solution',
    label: '06 · Introducing CoverOS',
    theme: 'light',
    speakerNote:
      'That is why we built CoverOS. Families upload their messy bundle once — 84-page policy wording, personal exclusions, workplace group booklets, Maccabi Gold terms, receipts, and referrals. Our hybrid engine weaves AI for unstructured policy text together with deterministic code for exact caps, dates, and math — turning chaos into cited answers, exclusion warnings, and one-click claim packets that only submit on your approval.',
  },
  {
    id: 'product',
    label: '07 · Product in Motion',
    theme: 'light',
    speakerNote:
      'Let’s walk through the four core capabilities. First, Instant Q&A: ask about a child’s ₪1,800 MRI and immediately catch a personal exclusion while routing to Dad’s workplace plan. Second, Claims & History: one household wallet showing remaining annual visits and flagging approved claims whose money never actually landed in your bank. Third, Double-Spend Audit: an always-on radar flagging ₪145/month duplicate riders and expiring annual benefits without ever auto-canceling. Fourth, Event Planner: 90% of pregnancy or surgery tests are predictable — we put them on a calendar and route each appointment to the optimal policy.',
  },
  {
    id: 'vision',
    label: '08 · Vision & Expansion',
    theme: 'light',
    speakerNote:
      'We start with Private Health Insurance (P0) because it has the highest complexity and out-of-pocket stakes. Next (P1) we expand into always-on Household Health: family sharing, tracking, audits, and life-event calendars. Long term (P2), the exact same engine becomes the independent hub for every policy a family owns — Travel, Home, and Auto — funded by a clean subscription or employer benefit with zero commission conflict. Thank you!',
  },
];
