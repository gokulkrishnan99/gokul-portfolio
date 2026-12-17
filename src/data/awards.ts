export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  context: string;
  url?: string;
}

export const awards: AwardItem[] = [
  {
    id: 'rising-star-q1-2026',
    title: 'Rising Star Award, Q1 2026',
    issuer: 'Cognizant · Quality Engineering & Assurance (Communications unit)',
    date: 'Q1 2026',
    context:
      'Recognized at the unit’s all-India town hall for delivery excellence on the communications-domain project.',
    url: 'https://www.linkedin.com/in/gokul-krishnan-062004220/overlay/Honor/78261195/treasury/?profileId=ACoAADeHm0oBWSlS5hZw_y1ET0CQdHXRAfsLKB8',
  },
  {
    id: 'build-and-win-finalist',
    title: 'Build and Win Award, Finalist',
    issuer: 'AI builder challenge powered by Bluehost',
    date: 'Nov 2026',
    context:
      'Selected as a finalist at the Small Business AI Builder Tour in Bengaluru for an AI builder project.',
    url: 'https://drive.google.com/file/d/1Vswqop34WSesK9SscPHa9tlrONVT8S5v/view?usp=sharing',
  },
];
