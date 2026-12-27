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
  heroSubheadline: 'Simplicity takes engineering.',
  heroBio:
    'I build full-stack applications with clean code and thoughtful design.',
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
  {
    slug: 'ai-content-pipeline',
    title: 'AI Content Pipeline',
    shortDescription:
      'Automated YouTube Shorts clipping pipeline for Facts, Science & History powered by Groq LLM, Faster-Whisper, and GitHub Actions.',
    fullDescription:
      'An end-to-end automated Python pipeline that discovers, transcribes, clips, and prepares short-form educational videos across Facts, Science, and History. Integrates Groq inference (openai/gpt-oss-20b) with Faster-Whisper transcription fallback, local caching, history tracking, and scheduled GitHub Actions workflows.',
    stack: ['Python', 'Groq AI', 'Faster-Whisper', 'GitHub Actions'],
    impact: 'Automated end-to-end AI Shorts clipping & upload pipeline',
    year: '2025',
    challenges: [
      'Optimizing Groq API quota usage across automated batch runs with intelligent local caching.',
      'Ensuring reliable speech-to-text transcription using Faster-Whisper as a resilient fallback.',
      'Managing history and cache directories cleanly inside automated GitHub Actions workflows.',
    ],
    features: [
      'Automated Facts, Science & History YouTube Shorts clipping pipeline',
      'Groq LLM (openai/gpt-oss-20b) highlight extraction with quota optimization',
      'Faster-Whisper fallback transcription and persistent history/cache tracking',
      'Scheduled CI/CD automation via GitHub Actions',
    ],
    codeUrl: 'https://github.com/shaqib-khan/facts-shorts-bot',
  },
  {
    slug: 'chatbot-portfolio',
    title: 'Chatbot Portfolio',
    shortDescription:
      'Interactive messaging-app style portfolio where visitors chat with a bot to explore skills, projects, and experience.',
    fullDescription:
      'A modern, interactive portfolio website designed as a real-time messaging interface where recruiters and visitors can chat directly with a conversational bot to learn about my skills, projects, and engineering experience.',
    stack: ['HTML/CSS', 'JavaScript', 'Conversational UI', 'Netlify'],
    impact: 'Conversational chat-first portfolio experience',
    year: '2025',
    challenges: [
      'Designing a chat interface that feels as responsive and natural as a modern messaging app.',
      'Structuring bot responses so visitors can quickly jump to projects, skills, and contact info.',
    ],
    features: [
      'Real-time messaging-app UI with interactive bot replies',
      'Instant Q&A for skills, projects, and background',
      'Deployed live on Netlify with custom redirect configuration',
    ],
    codeUrl: 'https://github.com/shaqib-khan/ChatBot-Portfolio',
    demoUrl: 'https://portfoliochatbotshaqib.netlify.app/',
  },
  {
    slug: 'smart-home-automation',
    title: 'NEXUS: Smart Home Automation',
    shortDescription:
      'Futuristic full-stack smart home automation platform with dedicated client/server architecture for device control.',
    fullDescription:
      'NEXUS is a full-stack Smart Home Automation System built with a modular client-server architecture to monitor and control connected home appliances, lighting, and automation workflows through a futuristic dashboard.',
    stack: ['React', 'Node.js', 'Express.js', 'IoT UI'],
    impact: 'Modular client-server smart home control dashboard',
    year: '2025',
    challenges: [
      'Structuring a clean client-server separation for responsive device state updates.',
      'Designing a futuristic, intuitive control interface for multiple smart home zones.',
    ],
    features: [
      'Full-stack client and server architecture for smart home management',
      'Futuristic NEXUS dashboard for real-time appliance & room controls',
      'Deployed live preview with GitHub Pages integration',
    ],
    codeUrl: 'https://github.com/shaqib-khan/Smart-Home-Automation',
  },
];

export const ABOUT_DATA = {
  paragraphs: [
    "Hi, I'm Shaqib Khan, a final-year Computer Science Engineering student and passionate Full-Stack Developer specializing in the MERN stack. I enjoy turning ideas into responsive, user-friendly web applications that solve real-world problems.",
    "I'm currently exploring Artificial Intelligence and continuously improving my development and problem-solving skills. I'm always eager to learn new technologies, collaborate on meaningful projects, and grow as a Software Engineer.",
  ],
  philosophyText:
    'I believe great software starts with understanding real problems. I focus on writing clean, maintainable code, creating intuitive user experiences, and continuously learning new technologies. Every project is an opportunity to improve, experiment, and build something meaningful.',
  philosophyQuote: '“Keep learning, stay curious, and build with purpose.”',
  technicalSkills: [
    { label: 'Programming Languages', value: 'JavaScript, Python, Java, C' },
    { label: 'Frontend Development', value: 'HTML5, CSS3, React.js, Tailwind CSS' },
    { label: 'Backend Development', value: 'Node.js, Express.js, REST APIs' },
    { label: 'Databases', value: 'MongoDB, MySQL, Mongoose' },
    { label: 'Tools & Platforms', value: 'Git, GitHub, VS Code, Postman, Vercel, Netlify' },
    { label: 'Data Science', value: 'Pandas, NumPy, Matplotlib, Seaborn' },
    { label: 'Core Concepts', value: 'Data Structures & Algorithms, OOPs, DBMS, Computer Networks' },
    { label: 'Currently Learning', value: 'Artificial Intelligence and Machine Learning' },
  ],
  softSkills:
    'Problem Solving • Teamwork • Communication • Adaptability • Time Management • Critical Thinking',
  stack: [
    'JavaScript',
    'Python',
    'Java',
    'C',
    'React.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'MySQL',
    'Mongoose',
    'Tailwind CSS',
    'Pandas',
    'NumPy',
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
