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
      'A full-stack e-commerce platform featuring 3D/WebAR furniture visualization and AI-assisted room spatial analysis (YOLOv8 & MiDaS). Contributed to JWT authentication, shopping cart & order placement, customer reviews, and the intelligent furniture placement suggestion system.',
    imageLabel: 'LIMATA Storefront & AI Spatial Analysis',
    imageUrl: '/limata.jpeg',
    accent: 'from-[#881337]/40 via-[#E11D48]/15 to-[#181416]',
    techStack: ['Next.js', 'Node.js', 'FastAPI', 'YOLOv8', 'PostgreSQL', 'WebXR',],
    githubUrl: 'https://github.com/Prabanimaheesha/LIMATA',
    liveUrl: '',
  },
  {
    id: 'project-2',
    title: 'SafeStay.lk — Boarding House Management System',
    description:
      'A centralized web platform connecting university students with verified boarding houses. Designed and implemented the real-time room availability checking, online booking backend logic, and the student dashboard.',
    imageLabel: 'SafeStay.lk Accommodation Dashboard',
    imageUrl: '/safestay.jpeg',
    accent: 'from-[#9F1239]/35 via-[#881337]/20 to-[#181416]',
    techStack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'HTML5 & CSS'],
    githubUrl: 'https://github.com/yourusername/finpulse',
    liveUrl: '',
  },
  {
    id: 'project-3',
    title: 'Personal Developer Portfolio',
    description:
      'A modern, responsive personal portfolio website built with a modular React architecture to showcase software engineering, AI, and QA projects with seamless CV download and contact integration..',
    imageLabel: 'Portfolio Website Preview',
    imageUrl: '/portfolio.png',
    accent: 'from-[#E11D48]/25 via-[#881337]/25 to-[#181416]',
    techStack: ['React', 'Tailwind CSS', 'Vercel', 'Vite'],
    githubUrl: 'https://github.com/Prabanimaheesha/my-portfolio',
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
