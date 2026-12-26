import type {
  AboutPillar,
  CertificationItem,
  DsaTopic,
  JourneyMilestone,
  NavItem,
  ProfileData,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PROFILE: ProfileData = {
  name: 'Suraj Matole',
  monogram: 'SM.',
  eyebrow: 'SURAJ MATOLE',
  headline: ['Software Developer', 'AI & ML Enthusiast.'],
  roleLine: 'Software Developer | AI & ML Enthusiast',
  supportingDescription:
    'I build intelligent applications by combining software engineering, AI, and modern web technologies.',
  status: 'OPEN TO INTERNSHIP OPPORTUNITIES',
  location: 'Pune, Maharashtra, India',
  philosophy: 'Build with logic. Think with intelligence. Create with purpose.',
  careerObjective:
    'Growing into an AI-powered software engineer with strong engineering fundamentals and practical problem-solving habits.',
  // Verified PDF on disk at `public/Suraj_Matole_Resume.pdf`.
  resumeUrl: '/Suraj_Matole_Resume.pdf',
  resumeIsPlaceholder: false,
  aboutParagraphs: [
    'B.Tech Computer Science and Engineering (AI & ML) student at JSPM University, Pune, following a Diploma in Computer Engineering from Government Polytechnic, Jalna.',
    'Interested in software engineering, artificial intelligence, full-stack web development, and emerging technologies that solve everyday problems cleanly.',
    'Currently building practical applications and steadily sharpening problem-solving skills through Data Structures and Algorithms in Java.',
  ],
  email: 'surajmatole71@gmail.com',
  emailIsPlaceholder: false,
  phone: '+91 9028172289',
  phoneHref: 'tel:+919028172289',
  githubUrl: 'https://github.com/Surajmatole',
  linkedinUrl: 'https://www.linkedin.com/in/suraj-matole-471003323/',
  linkedinIsPlaceholder: false,
};

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    index: '01',
    title: 'Software Foundations',
    description:
      'Focused on writing clean, structured code in Java, Python, and modern JavaScript while strengthening core computer science fundamentals.',
    focusTag: 'Engineering',
  },
  {
    index: '02',
    title: 'AI & ML Curiosity',
    description:
      'Exploring machine learning fundamentals, generative AI workflows, and practical API integrations such as Gemini.',
    focusTag: 'AI / ML',
  },
  {
    index: '03',
    title: 'Practical Builder',
    description:
      'Turning ideas into working projects — from Python voice automation to responsive web applications built for real usability.',
    focusTag: 'Execution',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    tagline: 'Core languages used across projects & coursework',
    subtitle: 'Languages supporting application development, scripting, and ongoing DSA practice.',
    items: [
      { name: 'Java', note: 'Language foundation & ongoing DSA learning' },
      { name: 'Python', note: 'Automation, scripting & ML workflows' },
      { name: 'C', note: 'Core programming fundamentals' },
      { name: 'C++', note: 'Structured programming & logic' },
      { name: 'JavaScript', note: 'Interactive web applications' },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    tagline: 'Clean, responsive user interfaces',
    subtitle: 'Web fundamentals and component-driven tooling for accessible, mobile-friendly experiences.',
    items: [
      { name: 'HTML', note: 'Semantic markup & document structure' },
      { name: 'CSS', note: 'Responsive layouts, Flexbox & Grid' },
      { name: 'JavaScript', note: 'Client-side logic & interactivity' },
      { name: 'React.js', note: 'Reusable components & state' },
    ],
  },
  {
    id: 'backend-db',
    index: '03',
    title: 'Backend & Database',
    tagline: 'Relational data & API-backed workflows',
    subtitle: 'Database fundamentals and API integration concepts used in current projects.',
    items: [
      { name: 'SQL', note: 'Relational queries & schema basics' },
      { name: 'API Integration', note: 'Connecting apps with external services & AI APIs' },
    ],
  },
  {
    id: 'ai-ml',
    index: '04',
    title: 'AI & Machine Learning',
    tagline: 'Fundamentals, generative AI & API integration',
    subtitle: 'Building practical understanding of machine learning concepts and AI-powered applications.',
    items: [
      { name: 'Machine Learning Fundamentals', note: 'Preprocessing, regression & classification' },
      { name: 'Generative AI', note: 'Prompt workflows & practical applications' },
      { name: 'Gemini API', note: 'Conversational AI integration in Python' },
    ],
  },
  {
    id: 'tools',
    index: '05',
    title: 'Developer Tools',
    tagline: 'Version control & AI-assisted workflow',
    subtitle: 'Everyday development environment for building, testing, and collaborating on code.',
    items: [
      { name: 'Git', note: 'Version control workflow' },
      { name: 'GitHub', note: 'Repositories & project hosting' },
      { name: 'VS Code', note: 'Primary code editor' },
      { name: 'Claude Code', note: 'AI-assisted development' },
      { name: 'Antigravity', note: 'Agentic development workflow' },
      { name: 'Postman', note: 'API testing & inspection' },
    ],
  },
];

export const DSA_LEARNING_TOPICS: DsaTopic[] = [
  {
    index: '01',
    title: 'Problem Solving',
    status: 'Currently Learning',
    focus: 'Breaking problems down logically and practicing step-by-step reasoning.',
  },
  {
    index: '02',
    title: 'Arrays and Strings',
    status: 'Currently Learning',
    focus: 'Traversal, manipulation, and common pattern exercises in Java.',
  },
  {
    index: '03',
    title: 'Searching and Sorting',
    status: 'Currently Learning',
    focus: 'Understanding foundational search and ordering strategies.',
  },
  {
    index: '04',
    title: 'Recursion',
    status: 'Currently Learning',
    focus: 'Base cases, call stack intuition, and recursive decomposition.',
  },
  {
    index: '05',
    title: 'Data Structures',
    status: 'Currently Learning',
    focus: 'Core linear and non-linear structures as coursework progresses.',
  },
  {
    index: '06',
    title: 'Algorithms',
    status: 'Currently Learning',
    focus: 'Complexity thinking and structured algorithmic approaches.',
  },
];

export const DSA_REPO_URL = 'https://github.com/Surajmatole/DSA-Java';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-jarvis-assistant',
    index: '01',
    title: 'AI Jarvis Assistant',
    category: 'Python · Voice Automation & AI',
    shortDescription:
      'A Python-based voice assistant designed to interact with a computer through voice commands, launch applications and websites, and automate everyday desktop tasks.',
    problemSolved:
      'Reduces repetitive manual mouse-and-keyboard steps for routine desktop actions by letting users launch apps, open websites, adjust system controls, and query AI via natural voice commands.',
    fullOverview:
      'Built in Python to combine voice interaction with practical operating system automation. The assistant listens for spoken commands, performs browser and desktop actions, displays clear operational status feedback, and integrates with Google Gemini API where implemented for conversational responses.',
    highlights: [
      'Voice interaction powered by speech recognition and text-to-speech responses.',
      'Desktop automation to launch apps, open folders, and navigate everyday websites.',
      'System control utilities and OpenCV-assisted camera functionality where implemented.',
      'Google Gemini API integration for intelligent conversational answers.',
    ],
    techStack: ['Python', 'Speech Recognition', 'Text-to-Speech', 'CustomTkinter', 'Gemini API'],
    githubUrl: 'https://github.com/Surajmatole/AI-Jarvis-Assistant',
    visualType: 'jarvis',
    visualCaption: 'Conceptual Architecture Visual — Not a Live Screenshot',
    statusLabel: 'Desktop Application',
  },
  {
    id: 'resume-builder',
    index: '02',
    title: 'Resume Builder',
    category: 'Web Application · Frontend',
    shortDescription:
      'A web-based resume builder designed to help users create clean, professional resumes through a simple, responsive browser interface.',
    problemSolved:
      'Removes the formatting friction of word processors by giving students and job seekers a straightforward form layout with live preview feedback directly in the browser.',
    fullOverview:
      'A modern browser-based resume creation tool built with JavaScript that prioritizes simplicity and instant visual feedback. Users can enter and structure their details seamlessly across desktop and mobile viewports.',
    highlights: [
      'Simple, structured form workflow tailored for professional resumes.',
      'Live preview updates directly as content is entered.',
      'Responsive interface usable across laptop, tablet, and mobile screens.',
      'Deployed live on Vercel for instant browser access.',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS', 'Responsive UI', 'Vercel'],
    githubUrl: 'https://github.com/Surajmatole/Resume_builder',
    liveUrl: 'https://resume-builder-rho-azure.vercel.app/',
    visualType: 'resume',
    visualCaption: 'Conceptual Interface Preview — Visit Live Demo for Actual UI',
    statusLabel: 'Web App · Live',
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'diploma',
    index: '01',
    displayYear: '2022–25',
    period: '2022 – 2025',
    kind: 'Education',
    role: 'Diploma in Computer Engineering',
    organization: 'Government Polytechnic, Jalna',
    location: 'Jalna, Maharashtra',
    highlightBadge: '84%',
    summary:
      'Completed foundational engineering coursework in computer science, programming, and practical problem-solving.',
  },
  {
    id: 'btech',
    index: '02',
    displayYear: '2025–28',
    period: '2025 – 2028',
    kind: 'Education',
    role: 'B.Tech — CSE (Artificial Intelligence & Machine Learning)',
    organization: 'JSPM University, Pune',
    location: 'Pune, Maharashtra',
    highlightBadge: '3rd Year',
    summary:
      'Pursuing specialization in Artificial Intelligence and Machine Learning alongside core computer science and software development.',
  },
  {
    id: 'soft-nexis',
    index: '03',
    displayYear: 'MAY 26',
    period: 'May 2026 – June 2026',
    kind: 'Internship',
    role: 'Machine Learning Intern',
    organization: 'Soft Nexis Technology',
    location: 'Internship',
    summary: 'Gained hands-on exposure to core machine learning workflows and Python data tooling.',
    bullets: [
      'Developed regression and classification models.',
      'Worked with Pandas, NumPy, and Matplotlib.',
    ],
  },
  {
    id: 'codec-technologies',
    index: '04',
    displayYear: 'JUL 26',
    period: 'May 2026 – July 2026',
    kind: 'Internship',
    role: 'Artificial Intelligence Intern',
    organization: 'Codec Technologies Pvt. Ltd.',
    location: 'Internship',
    summary: 'Applied Python-based machine learning pipelines focused on data preparation and evaluation.',
    bullets: [
      'Built machine learning models using Python and Scikit-learn.',
      'Performed data preprocessing and model evaluation.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-vr',
    title: 'Foundations of Virtual Reality',
    issuer: 'NPTEL',
    type: 'Certification',
    period: '12-Week Course · 2026',
    scoreBadge: '80% Score',
    summary: 'Completed a structured 12-week course covering foundational concepts in virtual reality.',
  },
  {
    id: 'be10x-ai',
    title: 'AI Tools Workshop',
    issuer: 'Be10x',
    type: 'Workshop',
    period: '2026',
    summary: 'Participated in a practical workshop exploring modern AI productivity and developer tools.',
  },
];
