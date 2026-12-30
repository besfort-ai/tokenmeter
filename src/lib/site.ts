export interface NavItem {
  href: string;
  label: string;
  external?: boolean;
}

export const site = {
  name: 'TokenMeter by Besfort',
  shortName: 'TokenMeter',
  tagline: 'What LLM APIs actually cost',
  description:
    'An independent, open-source, zero-tracker LLM API cost calculator. Compare input, cached and output token prices across providers in USD, CHF and EUR.',
  url: 'https://tokenmeter.besfort.ai',
  author: 'Besfort',
  authorUrl: 'https://besfort.ai',
  rangeUrl: 'https://besfort.ai/range',
  license: 'MIT',
} as const;

export const nav: NavItem[] = [
  { href: '/', label: 'Calculator' },
  { href: '/compare', label: 'Compare' },
  { href: '/freshness', label: 'Freshness' },
  { href: '/changelog', label: 'Changelog' },
  { href: 'https://besfort.ai/range', label: 'Range', external: true },
];
