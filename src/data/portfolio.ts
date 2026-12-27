export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  stack: string[];
  impact: string;
  year: string;
  challenges: string[];
  features: string[];
  codeUrl: string;
  demoUrl?: string;
}

export const PROFILE = {
  name: 'Shaqib Khan',
  firstName: 'Shaqib',
  brandTag: '<Shaqib Khan />',
  eyebrow: 'Full-Stack Developer',
  heroHeadline: "Hi, I'm Shaqib.",
  heroSubheadline: 'I build reliable digital systems',
  heroBio:
    'Full-Stack Developer with hands-on experience in the MERN stack, RESTful APIs, and database design—crafting scalable, user-centric solutions and expanding into AI.',
  location: 'Indira Nagar, Lucknow, UP — India',
  email: 'shaqibkhan135@gmail.com',
  phone: '+91 8953077757',
  github: 'https://github.com/shaqib-khan',
  linkedin: 'https://linkedin.com/in/shaqib-khan/',
  availability: 'Open to Software Engineer, Full-Stack & AI opportunities',
};

export const PROJECTS: Project[] = [
  {
    slug: 'basketbee',
    title: 'BasketBee: Grocery App',
    shortDescription:
      'Full-stack grocery ordering web application with cart workflows, admin inventory control, and secure Stripe checkout.',
    fullDescription:
      'Developed a full-stack grocery ordering web application enabling users to browse items, add to cart, place orders, and make secure online payments via Stripe. Built RESTful APIs using Node.js and Express, integrated MongoDB for data management, and implemented an admin panel for product and order management.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Stripe'],
    impact: 'End-to-end Stripe checkout & admin order control',
    year: 'June 2025',
    challenges: [
      'Designing consistent cart and order state across client browsing and server-side checkout verification.',
      'Structuring MongoDB schemas and RESTful APIs to support both customer storefront and admin management.',
      'Integrating Stripe payment flows cleanly with reliable order status updates.',
    ],
    features: [
      'Dynamic product catalog browsing and interactive shopping cart',
      'RESTful Node.js & Express backend APIs backed by MongoDB',
      'Secure online payment processing via Stripe',
      'Dedicated admin panel for product catalog and order management',
    ],
    codeUrl: 'https://github.com/shaqib-khan/basketbee-grocery',
    demoUrl: 'https://basketbee-grocery-store.netlify.app/',
  },
  {
    slug: 'syncplay',
    title: 'SyncPlay: YouTube Watch Party',
    shortDescription:
      'Real-time YouTube Watch Party platform with synchronized playback, role-based access control, shared video queue, live chat, and instant guest rooms.',
    fullDescription:
      'SyncPlay is a full-stack Real-Time YouTube Watch Party System featuring synchronized playback across connected viewers, role-based access control, a shared video queue, live party chat, and instant guest rooms. Built with separate frontend, backend, and docs architecture deployed across Vercel and Render.',
    stack: ['React', 'Node.js', 'WebSockets', 'Role-Based Auth', 'Vercel'],
    impact: 'Real-time watch party sync, shared queue & live chat',
    year: '2025',
    challenges: [
      'Keeping YouTube playback timestamps synchronized across all room participants with minimal drift.',
      'Implementing role-based access control alongside frictionless instant guest rooms.',
      'Coordinating shared video queue state and live party chat in real time.',
    ],
    features: [
      'Synchronized YouTube playback across host and guest viewers',
      'Role-based access control and instant guest room creation',
      'Shared collaborative video queue and live party chat',
      'Multi-service deployment with Vercel frontend and Render backend',
    ],
    codeUrl: 'https://github.com/shaqib-khan/Web3task',
    demoUrl: 'https://syncplay-updated.vercel.app/',
  },
  {
    slug: 'cyber-law-portal',
    title: 'Cyber Law Awareness Portal',
    shortDescription:
      'MERN-stack educational portal for Indian cyber law, cybercrime identification, and safe client-side threat simulations.',
    fullDescription:
      'Created a MERN-stack educational portal focused on Indian cyber law, cybercrime identification, digital safety, and practical cyber awareness. Designed an interactive Cyber Awareness Assessment Engine with safe threat simulations, scenario-based decisions, 10+ quizzes, learning progress, law mapping, and study notes.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    impact: 'Zero-storage client sandbox & 10+ interactive quizzes',
    year: 'August 2026',
    challenges: [
      'Simulating realistic phishing and credential-threat scenarios without risking sensitive user inputs.',
      'Mapping practical cybercrime scenarios directly to relevant Indian cyber law provisions and study notes.',
      'Building a responsive assessment engine that tracks learning progress across 10+ quizzes.',
    ],
    features: [
      'Interactive Cyber Awareness Assessment Engine with scenario-based decisions',
      'Client-side sandbox ensuring real credentials, OTPs, and card data are never stored or sent to the database',
      '10+ quizzes, learning progress tracking, law mapping, and structured study notes',
      'Full MERN-stack architecture for seamless content and progress delivery',
    ],
    codeUrl: 'https://github.com/shaqib-khan',
  },
];

export const ABOUT_DATA = {
  paragraphs: [
    "I'm Shaqib Khan, a Full-Stack Developer and Computer Science undergraduate at Integral University, Lucknow. I specialize in building scalable, user-centric web applications with the MERN stack, RESTful APIs, and modern TypeScript tooling.",
    'Alongside full-stack engineering, I have hands-on experience in Python data science—applying EDA, customer segmentation, and visualization to turn raw datasets into clear decisions—and I am actively expanding my expertise in AI.',
    'Whether shipping secure e-commerce workflows, sandboxing cyber-awareness simulations, or collaborating in 6-hour hackathons and campus leadership roles, I focus on clean architecture and reliable execution.',
  ],
  philosophy: [
    'Clean, maintainable code over clever shortcuts',
    'Security and user privacy by design (zero-trust client sandboxes)',
    'Data-driven decisions backed by core CS fundamentals',
    'Consistent iteration—ship, measure, and refine',
  ],
  skills: [
    'Full-Stack Web Development (MERN & Next.js)',
    'RESTful API Design & Database Architecture',
    'Python Data Analysis, EDA & Visualization',
    'Secure Payment & Client-Side Sandbox Flows',
    'Leadership, Public Speaking & Event Management',
  ],
  stack: [
    'Python',
    'C/C++',
    'JavaScript',
    'TypeScript',
    'Java',
    'SQL',
    'React',
    'Next.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'PostgreSQL',
    'Tailwind CSS',
    'Git & GitHub',
  ],
  experience: [
    {
      role: 'Python Data Science Intern',
      org: 'EtrainIndia',
      period: 'Jun. 2025 – Jul. 2025',
    },
    {
      role: 'B.Tech in Computer Science',
      org: 'Integral University, Lucknow',
      period: 'Oct. 2023 – Present',
    },
    {
      role: 'Volunteer, Fiesta & Hackathon Participant',
      org: 'Integral University / IET Lucknow',
      period: '2024 – 2025',
    },
  ],
  proofSkills: [
    {
      category: 'Full-Stack & Payments',
      tools: 'React · Node.js · Express · MongoDB · Stripe',
      projectTitle: 'BasketBee',
      projectSlug: 'basketbee',
    },
    {
      category: 'Real-Time & WebSockets',
      tools: 'Synchronized Playback · Role-Based Auth · Live Chat',
      projectTitle: 'SyncPlay',
      projectSlug: 'syncplay',
    },
    {
      category: 'Security & Sandboxing',
      tools: 'Zero-Storage Sandbox · Assessment Engine · MERN',
      projectTitle: 'Cyber Law Portal',
      projectSlug: 'cyber-law-portal',
    },
  ],
};
