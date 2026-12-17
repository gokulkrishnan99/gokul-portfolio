export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score?: string;
  visible: boolean;
}

export const educationList: EducationItem[] = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Rajiv Gandhi Institute of Technology',
    location: 'Kottayam, India',
    period: 'Oct 2021 – May 2023',
    score: 'CGPA 7.6 / 10',
    visible: true,
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Gurudev Arts and Science College',
    location: 'Mathil, India',
    period: 'Jun 2017 – May 2020',
    visible: true,
  },
  {
    id: 'career-break-note',
    degree: 'Career break (COVID-19 admissions pause)',
    institution: 'Admissions on hold',
    location: 'India',
    period: 'Jun 2020 – Sep 2021',
    visible: false,
  },
];
