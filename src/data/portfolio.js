/**
 * Centralized portfolio content.
 * Replace these placeholder values with your own details.
 */

export const PERSONAL_INFO = {
  name: 'PRABANI DISSANAYAKE',
  initials: 'D.M',
  role: 'Computer Science Undergraduate | Aspiring AI / QA / PM Intern',
  typingRoles: [
    'Aspiring AI Engineer',
    'Software QA Enthusiast',
    'Aspiring Project Manager',
  ],
  location: 'Colombo, Sri Lanka',
  availability: 'Open to opportunities',
  shortIntro:
    'Passionate about building user-friendly software, exploring modern tech, and delivering quality digital products.',
  cvUrl: '/cv.pdf', // Replace public/cv.pdf with your actual resume
  cvFileName: 'Your_Name_CV.pdf',
  profileImage: '/profile.jpeg', // Matches public/profile.jpeg (update if renamed to /profile.jpg)
  email: 'dmprabani001@gmail.com',
  githubUrl: 'https://github.com/Prabanimaheesha',
  githubHandle: '@PrabaniMeheesha',
  linkedinUrl: 'https://www.linkedin.com/in/prabani-dissanayake/',
  linkedinHandle: 'in/prabani-dissanayake',
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const ABOUT_INFO = {
  bio: [
    'I’m an undergraduate at Uva Wellassa University of Sri Lanka who thrives at the intersection of technology, quality, and strategy—bridging the gap between writing clean code and delivering products people actually trust.',
    'Whether I’m exploring AI-driven solutions, catching edge cases through structured QA testing, or keeping workflows organized with Agile practices, I focus on turning complex ideas into reliable, user-friendly software. I’m currently seeking an internship where I can learn fast and add real value to a forward-thinking team.',
  ],
  highlights: [
    { label: 'Focus', value: 'AI, QA & Project Management' },
    { label: 'Experience', value: 'Seeking Internships' },
    { label: 'Location', value: 'Sri Lanka (On-site / Hybrid)' },
  ],
  education: [
    {
      degree: 'B.S. in Computer Science',
      institution: 'Uva Wellassa University of Sri Lanka',
      period: '2023 – Present',
      details:
        'Relevant coursework: Python, SQL, JavaScript, C, Object-Oriented Programming, Software Architecture (MVC/MVVM), and Software Quality Assurance.',
    },

  ],
}

export const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    icon: 'Layout',
    skills: [
      'Python',
      'SQL',
      'JavaScript',
      'Tailwind CSS',
      'HTML5 & CSS3',
      'Next.js',
      'C',
    ],
  },
  {
    title: 'Web & Software Concepts:',
    icon: 'Server',
    skills: [
      'MVC & MVVM',
      'React',
      'OOP',
    ],
  },
  {
    title: 'QA & Project Management:',
    icon: 'Database',
    skills: [
      'Manual & Functional Testing',
      'Decision Table Testing',
      'Agile / Scrum',
      'Product Requirements Document',
    ],
  },
  {
    title: 'Tools & Workflow',
    icon: 'Wrench',
    skills: [
      'Git & GitHub',
      'CI/CD (GitHub Actions)',
      'Linux / CLI',
      'Vercel',
      'Figma',
      'Agile / Scrum',
    ],
  },
]

export const PROJECTS = [
  {
    id: 'project-1',
    title: 'LIMATA — AI & AR Furniture E-Commerce Platform',
    description:
      'A full-stack luxury furniture e-commerce platform combining 3D/WebAR visualization with AI-powered room spatial analysis, enabling customers to preview furniture fit and order seamlessly.',
    longDescription:
      'A full-stack luxury furniture e-commerce platform combining 3D/WebAR visualization with AI-powered room spatial analysis, enabling customers to preview furniture fit and order seamlessly.',
    highlights: [
      'Engineered secure User Registration, Login, and JWT Authentication workflows alongside the full Shopping Cart and Order Placement modules.',
      'Developed the Customer Review & Rating System to support verified product feedback and buyer trust.',
      'Built the Intelligent Furniture Placement Suggestion System to recommend optimal room layouts within the AI-assisted shopping experience.',
    ],
    imageLabel: 'LIMATA Storefront & AI Spatial Analysis',
    imageUrl: '/limata.jpeg',
    accent: 'from-[#881337]/40 via-[#E11D48]/15 to-[#181416]',
    techStack: [
      'Next.js',
      'React',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'FastAPI',
      'YOLOv8',
      'MiDaS',
      'WebXR',
    ],
    githubUrl: 'https://github.com/Prabanimaheesha/LIMATA',
    liveUrl: '',
  },
  {
    id: 'project-2',
    title: 'SafeStay.lk — Boarding House Management System',
    description:
      'A web-based accommodation and boarding house management platform built to streamline student housing discovery, real-time room availability checks, and booking workflows.',
    longDescription:
      'A web-based accommodation and boarding house management platform built to streamline student housing discovery, real-time room availability checks, and booking workflows.',
    highlights: [
      'Implemented the core Booking and Availability Checking module along with its supporting backend logic and database interactions.',
      'Designed and developed the Student Dashboard, enabling students to track bookings, check room availability, and manage their accommodation details.',
      'Collaborated within a team following structured SDLC practices to integrate booking workflows with listing, authentication, and payment modules.',
    ],
    imageLabel: 'SafeStay.lk Accommodation Dashboard',
    imageUrl: '/safestay.jpeg',
    accent: 'from-[#9F1239]/35 via-[#881337]/20 to-[#181416]',
    techStack: ['React', 'JavaScript', 'PHP', 'MySQL', 'Bootstrap'],
    githubUrl: 'https://github.com/yourusername/finpulse',
    liveUrl: '',
  },
  {
    id: 'project-3',
    title: 'FraudX — ML Transaction Fraud Detection',
    description:
      'Machine learning web app trained on 6.36M mobile-money transactions with explainable, interactive risk scoring—achieving 93.3% fraud recall on 1.9M+ hold-out transactions.',
    longDescription:
      'An end-to-end machine learning fraud detection web application trained on 6.36M mobile-money transactions, pairing a high-recall classification pipeline with an explainable, interactive Streamlit dashboard and automated CI testing.',
    highlights: [
      'Trained a balanced scikit-learn classification pipeline on 6.36M mobile-money transactions, achieving 93.3% fraud recall and 94.6% accuracy on a 1.9M+ stratified hold-out set.',
      'Built an interactive Streamlit dashboard with explainable risk scoring, real-time input validation, Plotly charts, and dark/light theme support.',
      'Implemented automated unit testing with pytest and GitHub Actions CI running tests on every push.',
    ],
    imageLabel: 'FraudX — Transaction Fraud Detection Banner',
    imageUrl: '/fraudx.png',
    imageFit: 'contain',
    imageContainerBg: 'bg-[#0E1525]',
    accent: 'from-[#E11D48]/25 via-[#881337]/25 to-[#181416]',
    techStack: [
      'Python',
      'scikit-learn',
      'Streamlit',
      'pandas',
      'Plotly',
      'pytest',
      'GitHub Actions',
    ],
    githubUrl: 'https://github.com/chandhim/FraudX',
    liveUrl: '',
  },
]

export const CERTIFICATIONS = [
  {
    title: 'AI Fundamentals: Foundations for Understanding AI',
    issuer: 'IBM',
    date: '2026',
    credentialId: 'CRED-ID-12345',
    credentialUrl: 'https://www.credly.com/badges/96aa67ab-19cf-47c9-8342-c7dd7840f4b3/linked_in_profile',
  },
  {
    title: 'Career Essentials in Project Management',
    issuer: 'Microsoft',
    date: '2026',
    credentialId: 'CRED-ID-67890',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/394117db79374f4f00e8c58802a03cbbba2f994272d32b9f1fbe93f4028451f7?trk=share_certificate',
  },
  {
    title: 'Career Essentials in GitHub Professional',
    issuer: 'linkedin',
    date: '2026',
    credentialId: 'CRED-ID-54321',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/dae56305808a168849e7cb0a85042c5aad2ab8a1ab34efab612bf3dcc6bdd641?trk=share_certificate',
  },
  {
    title: 'Python Essentials 2',
    issuer: 'Cisco',
    date: '2026',
    credentialId: 'CRED-ID-54321',
    credentialUrl: 'https://www.credly.com/earner/earned/badge/871e35ba-558a-4735-bbac-57266da5ba87',
  },
  {
    title: 'Atlassian Agile Project Management Professional',
    issuer: 'Atlassian',
    date: '2026',
    credentialId: 'CRED-ID-54321',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/6a8b4351f3cba51c70ed49acd8a1200e5a189b1366f185629ec15dfb2dd05f3a?trk=share_certificate',
  },
  {
    title: 'Software Testing Foundations: Test Techniques',
    issuer: 'CompTIA',
    date: '2026',
    credentialId: 'CRED-ID-54321',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/ab7b139bc24eb08afb5cdecdfcf63a38470a8b053c3facc54b5b2225edcc691f?trk=share_certificate',
  },
]
