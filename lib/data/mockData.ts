import { Company, Job, User, Education, Experience, Skill, Language, Application } from './types';

export const mockCompanies: Company[] = [
  {
    id: '1',
    name: 'TechFlow',
    logo: '/logos/techflow.png',
    description: 'A fast-growing SaaS company building innovative productivity tools for remote teams.',
    industry: 'Software & Technology',
    size: '50-200 employees',
    website: 'https://techflow.example.com'
  },
  {
    id: '2',
    name: 'DataSphere',
    logo: '/logos/datasphere.png',
    description: 'Data analytics platform helping businesses make data-driven decisions.',
    industry: 'Data Analytics',
    size: '200-500 employees',
    website: 'https://datasphere.example.com'
  },
  {
    id: '3',
    name: 'GreenTech Solutions',
    logo: '/logos/greentech.png',
    description: 'Sustainability-focused tech company creating solutions for a greener future.',
    industry: 'Clean Tech',
    size: '10-50 employees',
    website: 'https://greentech.example.com'
  },
  {
    id: '4',
    name: 'DesignHub',
    logo: '/logos/designhub.png',
    description: 'Creative agency specializing in UX/UI design and branding for startups.',
    industry: 'Design & Creative',
    size: '10-50 employees',
    website: 'https://designhub.example.com'
  },
  {
    id: '5',
    name: 'CodeCraft',
    logo: '/logos/codecraft.png',
    description: 'Software development company building custom solutions for enterprise clients.',
    industry: 'Software Development',
    size: '50-200 employees',
    website: 'https://codecraft.example.com'
  }
];

export const mockJobs: Job[] = [
  {
    id: '1',
    companyId: '1',
    title: 'Junior Frontend Developer',
    description: 'We are looking for an enthusiastic Junior Frontend Developer to join our remote team. You will work on building modern web applications using React and TypeScript.',
    requirements: [
      'Basic knowledge of HTML, CSS, and JavaScript',
      'Familiarity with React or similar frameworks',
      'Good communication skills in English',
      'Eager to learn and grow',
      'Available for at least 32 hours per week'
    ],
    responsibilities: [
      'Develop and maintain web applications using React',
      'Collaborate with designers and backend developers',
      'Write clean, maintainable code',
      'Participate in code reviews',
      'Learn and apply best practices in web development'
    ],
    benefits: [
      'Fully remote work',
      'Flexible working hours',
      'Learning budget for courses and conferences',
      'Mentorship from senior developers',
      'Modern tech stack',
      'International team'
    ],
    type: 'remote',
    employmentType: 'full-time',
    experienceLevel: 'entry-level',
    location: 'Netherlands (Remote)',
    salary: {
      min: 2500,
      max: 3500,
      currency: 'EUR'
    },
    postedDate: '2025-09-20',
    applicationDeadline: '2025-10-20',
    requiredSkills: ['JavaScript', 'React', 'HTML', 'CSS', 'TypeScript'],
    requiredLanguages: [{ language: 'English', proficiency: 'fluent' }]
  },
  {
    id: '2',
    companyId: '2',
    title: 'Data Analytics Intern',
    description: 'Join our data team as an intern and learn how to extract insights from large datasets. Perfect for students pursuing data science or business analytics.',
    requirements: [
      'Currently enrolled in a relevant study program',
      'Basic understanding of statistics',
      'Experience with Excel or Google Sheets',
      'Interest in data analysis and visualization',
      'Dutch and English proficiency'
    ],
    responsibilities: [
      'Assist in data collection and cleaning',
      'Create reports and visualizations',
      'Support data analysts in various projects',
      'Learn to use data analytics tools',
      'Present findings to the team'
    ],
    benefits: [
      'Hybrid work (2 days office, 3 days remote)',
      'Internship compensation',
      'Hands-on experience with real projects',
      'Professional development opportunities',
      'Potential for full-time position after graduation'
    ],
    type: 'hybrid',
    employmentType: 'internship',
    experienceLevel: 'entry-level',
    location: 'Amsterdam (Hybrid)',
    salary: {
      min: 500,
      max: 800,
      currency: 'EUR'
    },
    postedDate: '2025-09-22',
    applicationDeadline: '2025-10-15',
    requiredSkills: ['Excel', 'Statistics', 'Data Analysis'],
    requiredLanguages: [
      { language: 'English', proficiency: 'fluent' },
      { language: 'Dutch', proficiency: 'intermediate' }
    ]
  },
  {
    id: '3',
    companyId: '3',
    title: 'Junior UX/UI Designer',
    description: 'We are seeking a creative Junior UX/UI Designer passionate about sustainability. You will help design user interfaces for our clean tech applications.',
    requirements: [
      'Portfolio showcasing design work',
      'Proficiency in Figma or similar design tools',
      'Understanding of UX principles',
      'Strong visual design skills',
      'Fluent in English'
    ],
    responsibilities: [
      'Create wireframes and prototypes',
      'Design user interfaces for web and mobile apps',
      'Conduct user research and testing',
      'Collaborate with developers and product managers',
      'Iterate designs based on feedback'
    ],
    benefits: [
      '100% remote work',
      'Flexible hours (20-32 hours/week)',
      'Work on meaningful sustainability projects',
      'Creative freedom',
      'Modern design tools and software',
      'Young and dynamic team'
    ],
    type: 'remote',
    employmentType: 'part-time',
    experienceLevel: 'junior',
    location: 'Netherlands (Remote)',
    salary: {
      min: 2000,
      max: 2800,
      currency: 'EUR'
    },
    postedDate: '2025-09-18',
    applicationDeadline: '2025-10-10',
    requiredSkills: ['Figma', 'UI Design', 'UX Design', 'Prototyping', 'User Research'],
    requiredLanguages: [{ language: 'English', proficiency: 'fluent' }]
  },
  {
    id: '4',
    companyId: '4',
    title: 'Content Creator & Social Media Assistant',
    description: 'Help us create engaging content for social media and marketing campaigns. Perfect for creative students interested in digital marketing.',
    requirements: [
      'Strong writing skills',
      'Familiarity with social media platforms',
      'Basic photo/video editing skills',
      'Creative mindset',
      'Available 16-24 hours per week'
    ],
    responsibilities: [
      'Create content for Instagram, LinkedIn, and TikTok',
      'Edit photos and short videos',
      'Engage with online community',
      'Track social media metrics',
      'Brainstorm campaign ideas'
    ],
    benefits: [
      'Fully remote position',
      'Flexible schedule around your studies',
      'Build your portfolio',
      'Learn from experienced marketers',
      'Access to Adobe Creative Cloud',
      'Fun and creative work environment'
    ],
    type: 'remote',
    employmentType: 'part-time',
    experienceLevel: 'entry-level',
    location: 'Netherlands (Remote)',
    salary: {
      min: 1200,
      max: 1800,
      currency: 'EUR'
    },
    postedDate: '2025-09-25',
    applicationDeadline: '2025-10-25',
    requiredSkills: ['Content Creation', 'Social Media', 'Copywriting', 'Photo Editing'],
    requiredLanguages: [
      { language: 'English', proficiency: 'fluent' },
      { language: 'Dutch', proficiency: 'native' }
    ]
  },
  {
    id: '5',
    companyId: '5',
    title: 'Junior Backend Developer',
    description: 'Join our development team to build scalable backend systems. You will work with modern technologies and learn from experienced engineers.',
    requirements: [
      'Knowledge of at least one backend language (Python, Node.js, or Java)',
      'Understanding of REST APIs',
      'Basic database knowledge (SQL)',
      'Good problem-solving skills',
      'English proficiency'
    ],
    responsibilities: [
      'Develop and maintain backend services',
      'Write unit and integration tests',
      'Optimize database queries',
      'Collaborate with frontend developers',
      'Participate in agile development process'
    ],
    benefits: [
      'Hybrid work model (flexible office days)',
      'Competitive salary',
      'Annual training budget',
      'Modern development tools',
      'Career growth opportunities',
      'Regular team events'
    ],
    type: 'hybrid',
    employmentType: 'full-time',
    experienceLevel: 'junior',
    location: 'Rotterdam (Hybrid)',
    salary: {
      min: 3000,
      max: 4000,
      currency: 'EUR'
    },
    postedDate: '2025-09-23',
    applicationDeadline: '2025-10-23',
    requiredSkills: ['Python', 'Node.js', 'REST API', 'SQL', 'Git'],
    requiredLanguages: [{ language: 'English', proficiency: 'fluent' }]
  },
  {
    id: '6',
    companyId: '1',
    title: 'Customer Success Intern',
    description: 'Support our Customer Success team in helping clients get the most out of our platform. Great opportunity to learn about SaaS and customer relations.',
    requirements: [
      'Excellent communication skills',
      'Customer-oriented mindset',
      'Available for 3-6 months',
      'Interest in tech and SaaS',
      'Fluent in Dutch and English'
    ],
    responsibilities: [
      'Assist customers via email and chat',
      'Create help articles and tutorials',
      'Gather and analyze customer feedback',
      'Support onboarding new customers',
      'Contribute to improving customer experience'
    ],
    benefits: [
      'Remote internship',
      'Internship allowance',
      'Learn about SaaS business model',
      'Direct mentorship',
      'Possible job offer after internship',
      'International exposure'
    ],
    type: 'remote',
    employmentType: 'internship',
    experienceLevel: 'entry-level',
    location: 'Netherlands (Remote)',
    salary: {
      min: 450,
      max: 650,
      currency: 'EUR'
    },
    postedDate: '2025-09-26',
    applicationDeadline: '2025-10-30',
    requiredSkills: ['Customer Service', 'Communication', 'Writing'],
    requiredLanguages: [
      { language: 'English', proficiency: 'fluent' },
      { language: 'Dutch', proficiency: 'fluent' }
    ]
  }
];

export const mockUser: User = {
  id: 'user-1',
  email: 'emma.johnson@example.com',
  firstName: 'Emma',
  lastName: 'Johnson',
  phone: '+31 6 12345678',
  location: 'Amsterdam, Netherlands',
  bio: 'Motivated Computer Science student passionate about web development and user experience. Looking for opportunities to apply my skills in a real-world environment.',
  profileImage: '/avatars/emma.jpg',
  cvUrl: '/cvs/emma-johnson-cv.pdf',
  createdAt: '2025-09-15'
};

export const mockEducation: Education[] = [
  {
    id: 'edu-1',
    userId: 'user-1',
    degree: 'Bachelor of Science',
    institution: 'University of Amsterdam',
    fieldOfStudy: 'Computer Science',
    startDate: '2022-09',
    current: true,
    description: 'Focus on software engineering, web development, and data structures. Expected graduation: June 2026.'
  },
  {
    id: 'edu-2',
    userId: 'user-1',
    degree: 'VWO Diploma',
    institution: 'Amsterdam International School',
    fieldOfStudy: 'Science & Technology',
    startDate: '2016-09',
    endDate: '2022-06',
    current: false,
    description: 'Graduated with honors. Focus on mathematics, physics, and computer science.'
  }
];

export const mockExperience: Experience[] = [
  {
    id: 'exp-1',
    userId: 'user-1',
    position: 'Web Development Intern',
    company: 'Local Digital Agency',
    startDate: '2024-06',
    endDate: '2024-08',
    current: false,
    description: 'Worked on client websites using WordPress and custom JavaScript. Learned responsive design, worked in an agile team, and gained experience with version control (Git).',
    skills: ['JavaScript', 'HTML', 'CSS', 'WordPress', 'Git']
  },
  {
    id: 'exp-2',
    userId: 'user-1',
    position: 'Freelance Web Designer',
    company: 'Self-employed',
    startDate: '2023-01',
    current: true,
    description: 'Creating websites for small businesses and personal projects. Specialized in modern, responsive designs using Figma and implementing them with HTML/CSS.',
    skills: ['Figma', 'HTML', 'CSS', 'UI Design', 'Client Communication']
  }
];

export const mockSkills: Skill[] = [
  { id: 'skill-1', userId: 'user-1', name: 'JavaScript', level: 'intermediate' },
  { id: 'skill-2', userId: 'user-1', name: 'React', level: 'intermediate' },
  { id: 'skill-3', userId: 'user-1', name: 'TypeScript', level: 'beginner' },
  { id: 'skill-4', userId: 'user-1', name: 'HTML', level: 'advanced' },
  { id: 'skill-5', userId: 'user-1', name: 'CSS', level: 'advanced' },
  { id: 'skill-6', userId: 'user-1', name: 'Figma', level: 'intermediate' },
  { id: 'skill-7', userId: 'user-1', name: 'Git', level: 'intermediate' },
  { id: 'skill-8', userId: 'user-1', name: 'Python', level: 'beginner' }
];

export const mockLanguages: Language[] = [
  { id: 'lang-1', userId: 'user-1', language: 'English', proficiency: 'fluent' },
  { id: 'lang-2', userId: 'user-1', language: 'Dutch', proficiency: 'native' },
  { id: 'lang-3', userId: 'user-1', language: 'Spanish', proficiency: 'intermediate' }
];

export const mockApplications: Application[] = [
  {
    id: 'app-1',
    userId: 'user-1',
    jobId: '1',
    motivation: 'I am very excited about the Junior Frontend Developer position at TechFlow. As a Computer Science student with hands-on experience in React and JavaScript, I believe I would be a great fit for your team. During my internship at a local digital agency, I worked on several web projects and learned the importance of clean code and collaboration. I am eager to continue learning and growing as a developer in a remote environment.',
    availability: 'Available immediately, 40 hours per week',
    appliedDate: '2025-09-21',
    status: 'matched',
    matchScore: 87,
    feedback: {
      strengths: [
        'Strong alignment with required technical skills (React, JavaScript, TypeScript)',
        'Previous internship experience demonstrates practical knowledge',
        'Clear motivation and enthusiasm for the role',
        'Available for full-time work as required'
      ],
      areasForImprovement: [
        'Could benefit from more TypeScript experience',
        'Portfolio could showcase more complex React projects'
      ],
      recommendations: [
        'Consider building a personal project using TypeScript to strengthen this skill',
        'Prepare examples of collaborative work for the interview'
      ],
      nextSteps: 'Congratulations! Your profile is a great match. The hiring manager will contact you within 3 business days to schedule an interview.'
    }
  },
  {
    id: 'app-2',
    userId: 'user-1',
    jobId: '3',
    motivation: 'The Junior UX/UI Designer role at GreenTech Solutions aligns perfectly with my passion for both design and sustainability. I have experience with Figma from my freelance work and academic projects. I would love to contribute to creating meaningful products that help our planet.',
    availability: 'Available for 24 hours per week alongside my studies',
    appliedDate: '2025-09-19',
    status: 'reviewing',
    matchScore: 72
  },
  {
    id: 'app-3',
    userId: 'user-1',
    jobId: '5',
    motivation: 'While my primary experience is in frontend development, I am very interested in learning backend development. I have completed several Python courses and built a few small API projects. I believe this position would be a great opportunity to expand my skills.',
    availability: 'Available immediately',
    appliedDate: '2025-09-24',
    status: 'not-matched',
    matchScore: 45,
    feedback: {
      strengths: [
        'Shows initiative in learning backend technologies',
        'Good foundation in programming fundamentals',
        'Honest about skill level and eager to learn'
      ],
      areasForImprovement: [
        'Limited backend development experience',
        'No production-level experience with Python or Node.js',
        'Missing required SQL and database knowledge'
      ],
      recommendations: [
        'Continue building backend projects and expand your portfolio',
        'Take a database course (SQL) to strengthen your backend foundation',
        'Consider applying for more frontend-focused positions that match your current skill set',
        'Look for backend internship positions that are specifically designed for learning'
      ],
      nextSteps: 'Unfortunately, we are looking for candidates with more backend experience for this role. We encourage you to keep developing your skills and apply again in the future.'
    }
  }
];
