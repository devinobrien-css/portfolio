export interface Site {
  title: string;
  kind: string;
  url: string;
  image?: string;
  note: string;
  stack: string[];
}

/** Sites I designed and built that are live on the web. */
export const sites: Site[] = [
  {
    title: 'Maro for Schools',
    kind: 'Mental health screening for K-12 schools',
    url: 'https://meetmaro.com',
    image: '/previews/maro.jpg',
    note: 'Staff and parent portals for running screenings, collecting consent and following up with students.',
    stack: ['React', 'TypeScript', 'Tailwind', 'Node.js'],
  },
  {
    title: 'NeuroExed',
    kind: 'Neuroscience research lab',
    url: 'https://neuroexed.com/',
    image: '/previews/neuroexed.jpg',
    note: "Publications, podcast and course material for the lab's work on experiential learning.",
    stack: ['React', 'Next.js', 'TypeScript'],
  },
  {
    title: 'GrowthlyAI',
    kind: 'Sewing pattern generator',
    url: 'https://growthlyai.netlify.app/',
    image: '/previews/growthly.jpg',
    note: 'Describe a garment in plain language and get a printable clothing pattern back.',
    stack: ['React', 'TypeScript', 'Tailwind'],
  },
  {
    title: 'Diversity at College',
    kind: 'Education publication',
    url: 'https://diversityatcollege.com/',
    image: '/previews/diversity.jpg',
    note: 'A small publication site collecting resources on diversity in higher education.',
    stack: ['React', 'TypeScript', 'Tailwind'],
  },
];
