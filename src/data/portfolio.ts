export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  coverImage: string;
  imageCaption: string;
  shortDescription: string;
  fullDescription: string;
  problemStatement: string;
  role: string[];
  stack: string[];
  impact: string;
  year: string;
  challenges: string[];
  challengesAndSolutions: ChallengeSolution[];
  features: string[];
  codeUrl: string;
  demoUrl?: string;
}

export const PROFILE = {
  name: 'Shaqib Khan',
  firstName: 'Shaqib',
  brandTag: '<shaqib />',
  eyebrow: 'Full-Stack Developer',
  heroHeadline: 'Shaqib Khan.',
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
    title: 'BasketBee',
    category: 'Full-Stack Development · E-Commerce',
    coverImage: '/covers/BasketBee.webp',
    imageCaption: 'BasketBee — Full-stack grocery storefront, cart workflow, and admin order management.',
    shortDescription:
      'A full-stack grocery ordering web application with dynamic catalog browsing, cart workflows, admin inventory control, and secure online checkout via Stripe.',
    fullDescription:
      'Developed a full-stack grocery ordering web application enabling users to browse items, add to cart, place orders, and make secure online payments via Stripe. Built RESTful APIs using Node.js and Express, integrated MongoDB for data management, and implemented an admin panel for product and order management.',
    problemStatement:
      'Local grocery ordering requires a seamless storefront for customers alongside reliable inventory and order tracking for store administrators, backed by secure payment processing.',
    role: [
      'Built the customer-facing React storefront, product catalog, and interactive shopping cart.',
      'Developed RESTful APIs in Node.js and Express.js with MongoDB schemas for products, users, and orders.',
      'Integrated Stripe checkout flows and built a dedicated admin panel for product and order management.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Stripe'],
    impact: 'End-to-end Stripe checkout & admin order control',
    year: 'June 2025',
    challenges: [
      'Designing consistent cart and order state across client browsing and server-side checkout verification.',
      'Structuring MongoDB schemas and RESTful APIs to support both customer storefront and admin management.',
      'Integrating Stripe payment flows cleanly with reliable order status updates.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Designing consistent cart and order state across client browsing and server-side checkout verification.',
        solution: 'Validated cart items and totals server-side before creating orders and initiating Stripe checkout sessions.',
      },
      {
        challenge: 'Structuring MongoDB schemas and RESTful APIs to support both customer storefront and admin management.',
        solution: 'Designed clean Mongoose models and role-scoped REST endpoints for catalog CRUD and order status updates.',
      },
      {
        challenge: 'Integrating Stripe payment flows cleanly with reliable order status updates.',
        solution: 'Connected Stripe payment confirmation with backend order persistence to keep payment and fulfillment states synchronized.',
      },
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
    title: 'SyncPlay',
    category: 'Full-Stack Development · Real-Time Systems',
    coverImage: '/covers/SyncPlay.webp',
    imageCaption: 'SyncPlay — Synchronized YouTube watch party interface with shared queue and live chat.',
    shortDescription:
      'A real-time YouTube watch party platform featuring synchronized playback, role-based access control, a shared video queue, live party chat, and instant guest rooms.',
    fullDescription:
      'SyncPlay is a full-stack Real-Time YouTube Watch Party System featuring synchronized playback across connected viewers, role-based access control, a shared video queue, live party chat, and instant guest rooms. Built with separate frontend, backend, and docs architecture deployed across Vercel and Render.',
    problemStatement:
      'Watching videos remotely with friends often suffers from playback drift, manual timestamp coordination, and cumbersome sign-up flows. SyncPlay solves this with synchronized playback and instant guest rooms.',
    role: [
      'Architected the full-stack real-time synchronization system using WebSockets, Node.js, and React.',
      'Implemented role-based access control alongside frictionless instant guest room creation.',
      'Built the shared collaborative video queue, live party chat, and multi-service deployment across Vercel and Render.',
    ],
    stack: ['React', 'Node.js', 'WebSockets', 'Role-Based Auth', 'Vercel'],
    impact: 'Real-time watch party sync, shared queue & live chat',
    year: '2025',
    challenges: [
      'Keeping YouTube playback timestamps synchronized across all room participants with minimal drift.',
      'Implementing role-based access control alongside frictionless instant guest rooms.',
      'Coordinating shared video queue state and live party chat in real time.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Keeping YouTube playback timestamps synchronized across all room participants with minimal drift.',
        solution: 'Used WebSocket event broadcasting for play, pause, and seek state updates so connected viewers stay aligned with the host.',
      },
      {
        challenge: 'Implementing role-based access control alongside frictionless instant guest rooms.',
        solution: 'Separated host moderation permissions from guest viewer capabilities while allowing one-click room joining.',
      },
      {
        challenge: 'Coordinating shared video queue state and live party chat in real time.',
        solution: 'Maintained server-authoritative room state for the shared queue and streamed chat messages over persistent socket connections.',
      },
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
    category: 'Full-Stack Development · Cybersecurity Education',
    coverImage: '/covers/CyberLaw.webp',
    imageCaption: 'Cyber Law Awareness Portal — Interactive cybercrime scenarios, quizzes, and Indian cyber law mapping.',
    shortDescription:
      'A MERN-stack educational portal for Indian cyber law and digital safety, featuring a client-side threat simulation sandbox, 10+ quizzes, and law mapping.',
    fullDescription:
      'Created a MERN-stack educational portal focused on Indian cyber law, cybercrime identification, digital safety, and practical cyber awareness. Designed an interactive Cyber Awareness Assessment Engine with safe threat simulations, scenario-based decisions, 10+ quizzes, learning progress, law mapping, and study notes.',
    problemStatement:
      'Users often lack practical, hands-on training to recognize phishing and cybercrime scenarios or understand which Indian cyber law provisions apply—without exposing real personal data during simulations.',
    role: [
      'Designed and built the MERN-stack educational portal and Cyber Awareness Assessment Engine.',
      'Engineered a zero-storage client-side sandbox so simulated credential and OTP inputs never leave the browser.',
      'Structured 10+ interactive quizzes, learning progress tracking, law mapping, and study notes.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    impact: 'Zero-storage client sandbox & 10+ interactive quizzes',
    year: 'August 2026',
    challenges: [
      'Simulating realistic phishing and credential-threat scenarios without risking sensitive user inputs.',
      'Mapping practical cybercrime scenarios directly to relevant Indian cyber law provisions and study notes.',
      'Building a responsive assessment engine that tracks learning progress across 10+ quizzes.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Simulating realistic phishing and credential-threat scenarios without risking sensitive user inputs.',
        solution: 'Implemented a strict client-side sandbox ensuring real credentials, OTPs, and card data are never stored or transmitted to the database.',
      },
      {
        challenge: 'Mapping practical cybercrime scenarios directly to relevant Indian cyber law provisions and study notes.',
        solution: 'Linked each scenario outcome to structured study notes and corresponding Indian cyber law references.',
      },
      {
        challenge: 'Building a responsive assessment engine that tracks learning progress across 10+ quizzes.',
        solution: 'Built modular quiz components backed by Express and MongoDB to persist user progress and scores cleanly.',
      },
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
    category: 'Python · AI Automation',
    coverImage: '/covers/AIContentPipeline.webp',
    imageCaption: 'AI Content Pipeline — Automated discovery, Faster-Whisper transcription, Groq clipping, and GitHub Actions scheduling.',
    shortDescription:
      'An automated Python pipeline that discovers, transcribes, and clips short-form educational videos across Facts, Science, and History using Groq LLM and Faster-Whisper.',
    fullDescription:
      'An end-to-end automated Python pipeline that discovers, transcribes, clips, and prepares short-form educational videos across Facts, Science, and History. Integrates Groq inference (openai/gpt-oss-20b) with Faster-Whisper transcription fallback, local caching, history tracking, and scheduled GitHub Actions workflows.',
    problemStatement:
      'Producing short-form educational clips manually requires repetitive video discovery, transcription, highlight selection, and scheduling. This pipeline automates the entire workflow reliably.',
    role: [
      'Built the end-to-end Python automation pipeline for video discovery, transcription, and clipping.',
      'Integrated Groq LLM (openai/gpt-oss-20b) for highlight extraction with Faster-Whisper as a transcription fallback.',
      'Configured local caching, history tracking, and scheduled GitHub Actions workflows.',
    ],
    stack: ['Python', 'Groq AI', 'Faster-Whisper', 'GitHub Actions'],
    impact: 'Automated end-to-end AI Shorts clipping & upload pipeline',
    year: '2025',
    challenges: [
      'Optimizing Groq API quota usage across automated batch runs with intelligent local caching.',
      'Ensuring reliable speech-to-text transcription using Faster-Whisper as a resilient fallback.',
      'Managing history and cache directories cleanly inside automated GitHub Actions workflows.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Optimizing Groq API quota usage across automated batch runs with intelligent local caching.',
        solution: 'Added local caching and persistent history tracking to avoid reprocessing previously handled source videos.',
      },
      {
        challenge: 'Ensuring reliable speech-to-text transcription using Faster-Whisper as a resilient fallback.',
        solution: 'Integrated Faster-Whisper into the transcription stage so the pipeline continues cleanly when primary transcripts are unavailable.',
      },
      {
        challenge: 'Managing history and cache directories cleanly inside automated GitHub Actions workflows.',
        solution: 'Structured workflow steps to persist and reuse state across scheduled CI/CD runs.',
      },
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
    title: 'Portfolio Chatbot',
    category: 'Web Development · Conversational Interface',
    coverImage: '/covers/PortfolioChatbot.webp',
    imageCaption: 'Portfolio Chatbot — Real-time messaging interface for exploring skills, projects, and experience.',
    shortDescription:
      'An interactive messaging-app style portfolio where recruiters and visitors chat directly with a conversational bot to explore skills, projects, and experience.',
    fullDescription:
      'A modern, interactive portfolio website designed as a real-time messaging interface where recruiters and visitors can chat directly with a conversational bot to learn about my skills, projects, and engineering experience.',
    problemStatement:
      'Traditional static resumes and portfolios can feel passive. A conversational interface lets visitors ask directly about projects, skills, and background in a familiar messaging format.',
    role: [
      'Designed and built the messaging-app UI using HTML, CSS, and JavaScript.',
      'Authored the conversational bot logic and structured quick-reply flows for skills, projects, and contact details.',
      'Deployed the live application on Netlify with custom redirect configuration.',
    ],
    stack: ['HTML/CSS', 'JavaScript', 'Conversational UI', 'Netlify'],
    impact: 'Conversational chat-first portfolio experience',
    year: '2025',
    challenges: [
      'Designing a chat interface that feels as responsive and natural as a modern messaging app.',
      'Structuring bot responses so visitors can quickly jump to projects, skills, and contact info.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Designing a chat interface that feels as responsive and natural as a modern messaging app.',
        solution: 'Built smooth message rendering, clear sender/receiver bubbles, and responsive mobile-friendly layout.',
      },
      {
        challenge: 'Structuring bot responses so visitors can quickly jump to projects, skills, and contact info.',
        solution: 'Created concise intent matching and guided prompts so visitors can navigate key portfolio topics effortlessly.',
      },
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
    title: 'NEXUS',
    category: 'IoT · Smart Home Automation',
    coverImage: '/covers/NEXUS.webp',
    imageCaption: 'NEXUS — Modular smart home dashboard for room-level appliance and lighting control.',
    shortDescription:
      'A full-stack smart home automation platform built with a modular client-server architecture to monitor and control connected appliances, lighting, and room workflows.',
    fullDescription:
      'NEXUS is a full-stack Smart Home Automation System built with a modular client-server architecture to monitor and control connected home appliances, lighting, and automation workflows through a responsive dashboard.',
    problemStatement:
      'Managing connected home appliances across multiple rooms often requires fragmented interfaces. NEXUS unifies device monitoring, lighting control, and automation workflows into a single client-server platform.',
    role: [
      'Designed and built the modular client-server architecture separating frontend device controls from backend state management.',
      'Developed the React dashboard interface for real-time room and appliance control.',
      'Implemented Express.js and Node.js backend endpoints for device state updates and automation workflows.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'IoT UI'],
    impact: 'Modular client-server smart home control dashboard',
    year: '2025',
    challenges: [
      'Structuring a clean client-server separation for responsive device state updates.',
      'Designing a clear, intuitive control interface for multiple smart home zones.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Structuring a clean client-server separation for responsive device state updates.',
        solution: 'Built a modular Node.js and Express.js backend API paired with a component-driven React client for predictable state synchronization.',
      },
      {
        challenge: 'Designing an intuitive control interface for multiple smart home zones.',
        solution: 'Organized appliance and lighting controls by room with clear status indicators and streamlined toggle interactions.',
      },
    ],
    features: [
      'Full-stack client and server architecture for smart home management',
      'NEXUS dashboard for real-time appliance and room controls',
      'Deployed live preview with GitHub Pages integration',
    ],
    codeUrl: 'https://github.com/shaqib-khan/Smart-Home-Automation',
  },
];

export const ABOUT_DATA = {
  paragraphs: [
    'As a full-stack developer, I’m drawn to the decisions behind a seamless experience. How quickly a page responds, how efficiently data moves, and how naturally someone navigates an application are details I genuinely care about.',
    'I enjoy working across the stack, from crafting interfaces to designing backend logic. I’m constantly exploring better ways to build, learning from the problems I encounter, and discovering how emerging technologies like AI can improve the software I create.',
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
  education: [
    {
      degree: 'Bachelor of Technology in Computer Science',
      school: 'Integral University, Lucknow, UP',
      period: 'Oct. 2023 – Present',
    },
    {
      degree: 'Intermediate – PCM with CS',
      school: 'Rani Laxmi Bai Sr. Sec. School, Lucknow, UP',
      period: 'April 2023',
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

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
  contributions: { label: string; detail: string }[];
  tools: string[];
}

export interface ExtracurricularItem {
  title: string;
  organization: string;
  period: string;
  description: string;
}

export const EXPERIENCE_DATA: {
  roles: ExperienceItem[];
  extracurricular: ExtracurricularItem[];
} = {
  roles: [
    {
      role: 'Python Data Science Intern',
      company: 'EtrainIndia',
      period: 'Jun. 2025 – Jul. 2025',
      summary:
        'Spent two months working alongside four teammates to turn raw e-commerce sales records into clear, visual stories that could guide merchandising and pricing decisions.',
      contributions: [
        {
          label: 'Pattern Discovery',
          detail:
            'Explored sales datasets through exploratory data analysis, correlation checks, and customer segmentation to surface underlying buying patterns.',
        },
        {
          label: 'Visual Storytelling',
          detail:
            'Built clean Matplotlib and Seaborn charts translating multi-dimensional sales metrics into readable trend breakdowns.',
        },
        {
          label: 'Business Insights',
          detail:
            'Synthesized findings around product performance, discount impact, customer behavior, and seasonal shifts for team review.',
        },
      ],
      tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    },
  ],
  extracurricular: [
    {
      title: 'Hackathon Participant',
      organization: 'Institute of Engineering and Technology, Lucknow',
      period: 'Aug. 2024',
      description:
        'Built under a 6-hour sprint format—rapidly prototyping ideas and collaborating on practical technical problem-solving.',
    },
    {
      title: 'Volunteer, Fiesta',
      organization: 'Integral University, Lucknow',
      period: 'Feb. 2025',
      description:
        'Helped coordinate university-wide festival events, aligning schedules, logistics, and on-ground volunteer teams.',
    },
  ],
};
