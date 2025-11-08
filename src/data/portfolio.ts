import { Project, Experience, Skill, Education, Service } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'CalTrack – AI-Powered Calorie Tracking Web App',
    description: 'Developed an AI-powered calorie tracking platform that estimates calorie content from food images using CNN and Zero-Shot Learning. Built with React.js for the frontend, FastAPI for the backend, and MongoDB for data storage.',
    technologies: ['React.js', 'FastAPI', 'MongoDB', 'CNN', 'Zero-Shot Learning', 'Python', 'Machine Learning'],
    features: [
      'AI-powered calorie estimation from food images using CNN',
      'Zero-Shot Learning for accurate food recognition',
      'Calorie calculator based on user information',
      'Daily and monthly calorie intake tracking',
      'Streak and badge system for healthy habits',
      'Real-time data synchronization',
    ],
    github: 'https://github.com/saiem004',
  },
  {
    id: '2',
    title: 'Mobile Shop Management System',
    description: 'Full-stack web application for managing mobile shop operations with comprehensive inventory and sales management.',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'MERN Stack'],
    features: [
      'Inventory management and product categorization',
      'Barcode generation and sales system with cart',
      'Discounts and receipt generation',
      'Real-time stock updates',
      'Monthly sales reports and revenue dashboard',
    ],
  },
  {
    id: '3',
    title: 'Personal Portfolio Website',
    description: 'Fully responsive portfolio website showcasing projects and technical skills with interactive elements.',
    technologies: ['React.js', 'TypeScript', 'TailwindCSS', 'Framer Motion', 'EmailJS'],
    features: [
      'Responsive design for all devices',
      'Interactive animations and transitions',
      'Contact form integration',
      'Modern UI/UX design',
    ],
  },
  {
    id: '4',
    title: 'Car Management Backend Project',
    description: 'Scalable backend system for car management with secure RESTful APIs and comprehensive admin features.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Postman'],
    features: [
      'Car listing and booking system',
      'User authentication and authorization',
      'Admin management panel',
      'Data validation and error handling',
      'Performance optimized APIs',
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: '1',
    title: 'Frontend Developer Intern',
    company: 'Ark Intelligence',
    period: 'JULY 2024 - OCT 2024',
    description: [
      'Hands-on experience in front-end development using React.js',
      'Translated Figma and UI/UX design mockups into responsive and accessible HTML, CSS, and JavaScript code',
      'Built and deployed a personal portfolio project using React',
      'Applied modern front-end tools and best practices including responsive design and cross-browser compatibility',
    ],
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Git', 'Figma'],
  },
];

export const skills: Skill[] = [
  {
    category: 'Web Development',
    items: ['React.js', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3', 'Node.js', 'Express.js', 'FastAPI'],
  },
  {
    category: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQL'],
  },
  {
    category: 'Programming Languages',
    items: ['JavaScript', 'Python', 'C++', 'TypeScript'],
  },
  {
    category: 'Artificial Intelligence',
    items: ['Machine Learning', 'Deep Learning', 'CNN', 'Zero-Shot Learning', 'Computer Vision'],
  },
  {
    category: 'Tools & Technologies',
    items: ['Git', 'GitHub', 'Postman', 'Visual Studio Code', 'REST APIs', 'JSON', 'Vercel'],
  },
];

export const education: Education[] = [
  {
    degree: 'BS of Software Engineering',
    institution: 'University of Central Punjab, Lahore',
    period: '2022 - Present',
    details: '',
  },
];

export const services: Service[] = [
  {
    id: '1',
    title: 'AI-Powered Website Development',
    description: 'Revolutionary web solutions powered by artificial intelligence. Build intelligent, adaptive websites that learn from user behavior and deliver personalized experiences.',
    features: [
      'AI-driven content personalization',
      'Intelligent search and recommendations',
      'Automated user experience optimization',
      'Chatbot integration with natural language processing',
      'Predictive analytics and insights',
      'Smart content generation',
    ],
    technologies: ['React.js', 'Next.js', 'TensorFlow.js', 'OpenAI API', 'Machine Learning', 'TypeScript'],
    icon: 'AI',
  },
  {
    id: '2',
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications that deliver exceptional user experiences. From iOS to Android, we build apps that users love.',
    features: [
      'Native iOS and Android development',
      'Cross-platform React Native solutions',
      'Real-time synchronization',
      'Offline functionality',
      'Push notifications',
      'App Store optimization',
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'REST APIs'],
    icon: 'Mobile',
  },
  {
    id: '3',
    title: 'Full-Stack Web Development',
    description: 'End-to-end web solutions from concept to deployment. Scalable, secure, and performant applications built with modern technologies.',
    features: [
      'Responsive and mobile-first design',
      'RESTful and GraphQL APIs',
      'Database design and optimization',
      'Cloud deployment and DevOps',
      'Performance optimization',
      'Security best practices',
    ],
    technologies: ['MERN Stack', 'Next.js', 'PostgreSQL', 'AWS', 'Docker', 'CI/CD'],
    icon: 'Web',
  },
];

export const personalInfo = {
  name: 'M SAIEM KHALID',
  email: 'msalemkhalid04@gmail.com',
  phone: '(+92)3021473924',
  linkedin: 'muhammad-saiem-khalid-726a6722a',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-saiem-khalid-726a6722a/',
  github: 'saiem004',
  githubUrl: 'https://github.com/saiem004',
  location: 'Lahore, Pakistan',
  title: 'AI & Full-Stack Developer',
  tagline: 'Transforming Ideas into Intelligent Digital Solutions',
  objective: 'A passionate and goal-oriented Software Engineer specializing in AI-powered web development and mobile applications. I create intelligent, scalable solutions that drive business growth and deliver exceptional user experiences.',
  avatar: '/avatar.png',
};

