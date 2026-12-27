export type Update = {
  /** ISO year-month, e.g. '2026-10'. Newest first. */
  date: string;
  text: string;
  href?: string;
};

export const updates: Update[] = [
  { date: '2026-10', text: 'Won the PrinSys challenge at Mimir Deep Dive 2026.', href: '/awards/mimir-deep-dive-2026' },
  { date: '2026-09', text: 'Finished as Data Engineer at Lifeline Ventures.', href: '/experience/lifeline-data-engineer' },
  { date: '2026-06', text: 'Became Vice Chair of AaltoAI.', href: '/leadership/aaltoai-vice-chair' },
  { date: '2026-06', text: 'Top 5 at Junction Quantum Hack 2026, QMill challenge.', href: '/projects/unction' },
];
