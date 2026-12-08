import { GithubProject } from '../types/Project';

export const frontend_tags = [
  'Angular',
  'React',
  'Svelte',
  'Vue',
  'Quasar',
  'TypeScript',
];
export const backend_tags = [
  'Python',
  'Go',
  'C',
  'C#',
  'Flask',
  'GraphQL',
  'Apollo Server',
  'Node.js',
  'Express',
  'REST',
  'API',
  'TCP',
  'UDP',
];
export const cloud_tags = ['AWS', 'CDK', 'Amplify'];
export const database_tags = ['PostgreSQL', 'SQL Server', 'DynamoDB'];
export const devops_tags = ['Docker', 'Netlify'];
export const design_tags = ['CSS', 'SCSS', 'Tailwind'];
export const data_tags = ['Jupyter', 'NumPy', 'Pandas', 'OpenCV'];

export const projects: GithubProject[] = [
  {
    title: 'GraphQL Query Builder',
    image: 'https://access-portfolio-images.s3.amazonaws.com/graphql-bg.png',
    github: 'https://github.com/devinobrien-css/query-builder',
    demo: '',
    skills: [
      {
        name: 'GraphQL',
        icon: '',
      },
      {
        name: 'Node.js',
        icon: '',
      },
      {
        name: 'Express',
        icon: '',
      },
      {
        name: 'PostgreSQL',
        icon: '',
      },
    ],
    description:
      'A GraphQL API over PostgreSQL, built with Node, Express, Nexus and Prisma.',
    tags: ['GraphQL', 'Node.js', 'Express', 'PostgreSQL', 'TypeScript'],
  },
  {
    title: 'Query Builder Client',
    image:
      'https://access-portfolio-images.s3.amazonaws.com/apollo-react-bg.jpeg',
    github: 'https://github.com/devinobrien-css/query-builder-UI',
    demo: '',
    skills: [
      {
        name: 'React',
        icon: '',
      },
      {
        name: 'TypeScript',
        icon: '',
      },
      {
        name: 'Apollo',
        icon: '',
      },
      {
        name: 'GraphQL',
        icon: '',
      },
    ],
    description: 'A React and Apollo client for the GraphQL Query Builder API.',
    tags: ['GraphQL', 'React', 'TypeScript', 'Apollo Server'],
  },
  {
    title: 'CDK Infrastructure',
    image: 'https://access-portfolio-images.s3.amazonaws.com/aws-bg.png',
    github: 'https://github.com/devinobrien-css/aws-cdk-example/',
    demo: '',
    skills: [
      {
        name: 'AWS',
        icon: '',
      },
      {
        name: 'CDK',
        icon: '',
      },
      {
        name: 'Lambda',
        icon: '',
      },
      {
        name: 'RDS',
        icon: '',
      },
      {
        name: 'S3',
        icon: '',
      },
    ],
    description:
      'A serverless AWS stack (Lambda, API Gateway, RDS and S3) defined in AWS CDK.',
    tags: ['AWS', 'CDK'],
  },
  {
    title: 'NeuroExed',
    image: 'https://access-portfolio-images.s3.amazonaws.com/neuroexed-bg.png',
    github: 'https://github.com/devinobrien-css/neuroexed',
    demo: 'https://neuroexed.com/',
    preview: '/previews/neuroexed.jpg',
    skills: [
      {
        name: 'React',
        icon: 'https://access-portfolio-images.s3.amazonaws.com/react-icon.png',
      },
      {
        name: 'TypeScript',
        icon: 'https://access-portfolio-images.s3.amazonaws.com/typescript-icon.png',
      },
      {
        name: 'Tailwind',
        icon: 'https://access-portfolio-images.s3.amazonaws.com/tailwind-icon.png',
      },
    ],
    description:
      "The lab's website, built with React and TypeScript on a Python API and other AWS services.",
    tags: ['React', 'TypeScript', 'Tailwind', 'DynamoDB', 'AWS', 'Netlify'],
    featured: true,
  },
  {
    title: 'PlayARTi',
    image: 'https://access-portfolio-images.s3.amazonaws.com/vue.png',
    // playarti.com lapsed and now redirects to a parked-domain sponsor.
    demo: '',
    skills: [
      {
        name: 'Vue',
        icon: '',
      },
      {
        name: 'TypeScript',
        icon: '',
      },
      {
        name: 'Quasar',
        icon: '',
      },
      {
        name: 'AWS',
        icon: '',
      },
    ],
    description:
      'A proof of concept that turns emoji picks into AI-generated art for kids, built with Vue and Quasar.',
    tags: ['Vue', 'TypeScript', 'Quasar', 'AWS'],
    featured: true,
  },
  {
    title: 'Amplify Geo Maps',
    image: 'https://access-portfolio-images.s3.amazonaws.com/amplify-bg.png',
    github: 'https://github.com/devinobrien-css/Map-API-Example',
    demo: '',
    skills: [
      {
        name: 'AWS',
        icon: '',
      },
      {
        name: 'Amplify',
        icon: '',
      },
      {
        name: 'Geo',
        icon: '',
      },
      {
        name: 'Maps',
        icon: '',
      },
      {
        name: 'React',
        icon: '',
      },
    ],
    description: 'Interactive maps in React, using AWS Amplify Geo.',
    tags: ['AWS', 'Amplify', 'Geo', 'Maps', 'React', 'TypeScript'],
  },
  {
    title: 'Diversity at College',
    image: 'https://access-portfolio-images.s3.amazonaws.com/college-bg.jpeg',
    github: 'https://github.com/devinobrien-css/Diversity-at-College',
    demo: 'https://diversityatcollege.com/',
    preview: '/previews/diversity.jpg',
    skills: [
      {
        name: 'React',
        icon: '',
      },
      {
        name: 'TypeScript',
        icon: '',
      },
      {
        name: 'Tailwind',
        icon: '',
      },
      {
        name: 'Netlify',
        icon: '',
      },
    ],
    description: 'A publication site built with React and TypeScript.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Netlify'],
    featured: true,
  },
  {
    title: 'Object Detection',
    image: 'https://access-portfolio-images.s3.amazonaws.com/python-bg.jpeg',
    github: 'https://github.com/devinobrien-css/image-object-detection',
    demo: '',
    skills: [
      {
        name: 'Python',
        icon: '',
      },
      {
        name: 'OpenCV',
        icon: '',
      },
      {
        name: 'NumPy',
        icon: '',
      },
    ],
    description:
      'Detects objects in images with a pre-trained model, using Python and OpenCV.',
    tags: ['Python', 'OpenCV'],
  },
  {
    title: 'Spotify API Example',
    image: 'https://access-portfolio-images.s3.amazonaws.com/spotify-bg.png',
    github: 'https://github.com/devinobrien-css/spotify-api-sample',
    demo: 'https://spotify-api-sample.netlify.app/',
    skills: [
      {
        name: 'React',
        icon: '',
      },
      {
        name: 'TypeScript',
        icon: '',
      },
      {
        name: 'Spotify',
        icon: '',
      },
      {
        name: 'Netlify',
        icon: '',
      },
    ],
    description: 'A React and TypeScript client for the Spotify Web API.',
    tags: ['REST', 'API', 'TypeScript', 'React', 'Netlify'],
  },
];
