export interface NavItem {
  label: string;
  to: string;
  matchPrefix?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Projects', to: '/projects', matchPrefix: '/projects' },
  { label: 'Certifications', to: '/#certifications' },
  { label: 'Contact', to: '/contact' },
];
