import { CompanyTarget, StudentProfile } from '../types';

export const POPULAR_COMPANIES: CompanyTarget[] = [
  {
    name: 'Google',
    category: 'Product / FAANG+',
    logoColor: 'from-blue-500 via-red-500 to-yellow-500',
    accentColor: 'border-blue-500 text-blue-400 bg-blue-500/10',
    description: 'SDE-1, Cloud & AI Engineering',
    salaryPackage: '₹35 - 60 LPA',
    tierTag: 'Dream FAANG'
  },
  {
    name: 'Microsoft',
    category: 'Product / FAANG+',
    logoColor: 'from-blue-600 to-cyan-500',
    accentColor: 'border-sky-500 text-sky-400 bg-sky-500/10',
    description: 'Software Engineer, Azure & Core Services',
    salaryPackage: '₹28 - 48 LPA',
    tierTag: 'Tier-1 Product'
  },
  {
    name: 'Amazon',
    category: 'Product / FAANG+',
    logoColor: 'from-amber-500 to-orange-600',
    accentColor: 'border-amber-500 text-amber-400 bg-amber-500/10',
    description: 'SDE-1, AWS & E-Commerce Systems',
    salaryPackage: '₹30 - 45 LPA',
    tierTag: 'Dream FAANG'
  },
  {
    name: 'Atlassian',
    category: 'Product / FAANG+',
    logoColor: 'from-blue-600 to-indigo-600',
    accentColor: 'border-indigo-500 text-indigo-400 bg-indigo-500/10',
    description: 'Associate Software Engineer, Jira/Confluence',
    salaryPackage: '₹38 - 62 LPA',
    tierTag: 'Super Dream'
  },
  {
    name: 'Adobe',
    category: 'Product / FAANG+',
    logoColor: 'from-red-600 to-rose-700',
    accentColor: 'border-rose-500 text-rose-400 bg-rose-500/10',
    description: 'Member of Technical Staff (MTS-1)',
    salaryPackage: '₹26 - 44 LPA',
    tierTag: 'Tier-1 Product'
  },
  {
    name: 'Uber',
    category: 'Product / FAANG+',
    logoColor: 'from-zinc-900 via-zinc-800 to-zinc-700',
    accentColor: 'border-zinc-400 text-zinc-300 bg-zinc-800/40',
    description: 'Software Engineer, Mobility & Distributed Systems',
    salaryPackage: '₹40 - 65 LPA',
    tierTag: 'Super Dream'
  },
  {
    name: 'Flipkart',
    category: 'Tier 1 Tech',
    logoColor: 'from-blue-500 to-yellow-500',
    accentColor: 'border-yellow-500 text-yellow-400 bg-yellow-500/10',
    description: 'SDE-1, Supply Chain & High-Scale Backend',
    salaryPackage: '₹22 - 36 LPA',
    tierTag: 'Tier-1 Tech'
  },
  {
    name: 'Goldman Sachs',
    category: 'Fintech',
    logoColor: 'from-sky-700 to-blue-900',
    accentColor: 'border-cyan-500 text-cyan-400 bg-cyan-500/10',
    description: 'Engineering Analyst, High-Frequency Trading',
    salaryPackage: '₹26 - 40 LPA',
    tierTag: 'Fintech Quant'
  },
  {
    name: 'NVIDIA',
    category: 'Tier 1 Tech',
    logoColor: 'from-emerald-500 to-green-700',
    accentColor: 'border-emerald-500 text-emerald-400 bg-emerald-500/10',
    description: 'Software & GPU Systems Engineer',
    salaryPackage: '₹28 - 46 LPA',
    tierTag: 'AI & Systems'
  },
  {
    name: 'Cisco',
    category: 'Tier 1 Tech',
    logoColor: 'from-teal-500 to-blue-600',
    accentColor: 'border-teal-500 text-teal-400 bg-teal-500/10',
    description: 'Software Consulting Engineer / Network SDE',
    salaryPackage: '₹18 - 26 LPA',
    tierTag: 'Tier-1 Tech'
  },
  {
    name: 'Salesforce',
    category: 'Product / FAANG+',
    logoColor: 'from-sky-400 to-blue-600',
    accentColor: 'border-sky-400 text-sky-300 bg-sky-500/10',
    description: 'Associate Software Engineer, Platform Cloud',
    salaryPackage: '₹25 - 42 LPA',
    tierTag: 'Cloud Giant'
  },
  {
    name: 'TCS (Digital / Prime)',
    category: 'Service / Mass Recruiter',
    logoColor: 'from-purple-600 to-indigo-800',
    accentColor: 'border-purple-500 text-purple-400 bg-purple-500/10',
    description: 'Digital / Prime Developer Cadre (7-9 LPA)',
    salaryPackage: '₹7.5 - 11 LPA',
    tierTag: 'Digital Prime'
  },
  {
    name: 'Infosys (SpringBoard / SES)',
    category: 'Service / Mass Recruiter',
    logoColor: 'from-blue-600 to-blue-800',
    accentColor: 'border-blue-500 text-blue-300 bg-blue-500/10',
    description: 'Specialist Programmer (SES) / DSE',
    salaryPackage: '₹8 - 12 LPA',
    tierTag: 'Specialist IT'
  }
];

export const BTECH_BRANCHES = [
  'Computer Science & Engineering (CSE)',
  'Information Technology (IT)',
  'Artificial Intelligence & Data Science (AI & DS)',
  'Electronics & Communication Engineering (ECE)',
  'Electrical & Electronics Engineering (EEE)',
  'Mechanical Engineering',
  'Civil Engineering',
  'Chemical Engineering',
  'Robotics & Automation',
  'Data Science & Analytics',
  'Cyber Security Engineering'
];

export const COMMON_SKILLS = [
  { name: 'C++', category: 'Programming' as const, level: 'Intermediate' as const },
  { name: 'Java', category: 'Programming' as const, level: 'Intermediate' as const },
  { name: 'Python', category: 'Programming' as const, level: 'Intermediate' as const },
  { name: 'JavaScript / TypeScript', category: 'Programming' as const, level: 'Intermediate' as const },
  { name: 'Data Structures & Algorithms (DSA)', category: 'DSA' as const, level: 'Intermediate' as const },
  { name: 'React.js', category: 'Framework' as const, level: 'Intermediate' as const },
  { name: 'Node.js / Express', category: 'Framework' as const, level: 'Beginner' as const },
  { name: 'Spring Boot', category: 'Framework' as const, level: 'Beginner' as const },
  { name: 'MySQL / PostgreSQL', category: 'Database' as const, level: 'Intermediate' as const },
  { name: 'MongoDB', category: 'Database' as const, level: 'Intermediate' as const },
  { name: 'Operating Systems (OS)', category: 'Core CS' as const, level: 'Beginner' as const },
  { name: 'DBMS & SQL Queries', category: 'Core CS' as const, level: 'Intermediate' as const },
  { name: 'Computer Networks (CN)', category: 'Core CS' as const, level: 'Beginner' as const },
  { name: 'Object-Oriented Programming (OOPs)', category: 'Core CS' as const, level: 'Advanced' as const },
  { name: 'System Design (LLD / HLD)', category: 'Core CS' as const, level: 'Beginner' as const },
  { name: 'Git & GitHub', category: 'Tools' as const, level: 'Intermediate' as const },
  { name: 'Docker & Cloud (AWS/Azure/GCP)', category: 'Tools' as const, level: 'Beginner' as const },
  { name: 'Technical Communication & Behavioral', category: 'Soft Skills' as const, level: 'Intermediate' as const }
];

export const DOMAIN_INTERESTS = [
  'Full Stack Web Development',
  'Backend & Microservices Architecture',
  'Data Structures & Competitive Programming',
  'Artificial Intelligence & Machine Learning',
  'Cloud Computing & DevOps',
  'Data Engineering & Big Data',
  'Cybersecurity & Network Defense',
  'Mobile App Development (Android / iOS / Flutter)',
  'Low-Level Systems & Distributed Systems',
  'Product Management & Technical Consulting'
];

export const COMMON_STRENGTHS = [
  'Solid understanding of Arrays, Strings, and Two Pointers in DSA',
  'Consistent daily problem solver on LeetCode/GeeksforGeeks',
  'Clear grasp of Object Oriented Programming (OOPs) concepts',
  'Built and deployed end-to-end full stack web applications',
  'Strong academic CGPA and fast learning ability',
  'Good verbal and technical communication skills in project demos',
  'Proficient with Git version control and collaborative team projects',
  'Comfortable with relational databases and writing complex SQL queries'
];

export const COMMON_WEAKNESSES = [
  'Struggle with Dynamic Programming (DP) and Graph Algorithms (BFS/DFS/Dijkstra)',
  'Lack of Low-Level System Design (LLD) and SOLID design patterns knowledge',
  'Get nervous in rapid live coding or whiteboard interview rounds',
  'Need revision in Core CS subjects (OS Paging, Virtual Memory, Deadlocks, CN TCP/UDP)',
  'Haven’t implemented caching (Redis) or message queues (Kafka) in projects yet',
  'Difficulty answering Amazon Leadership Principles / Google behavioral STAR questions',
  'Low speed in timed Online Coding Assessments (OA) under high pressure'
];

// Sample pre-populated student profiles for quick 1-click test
export const SAMPLE_PROFILES: { label: string; profile: StudentProfile }[] = [
  {
    label: '3rd Year CSE aiming for Google SDE',
    profile: {
      fullName: 'Aarav Sharma',
      email: 'aarav.sharma@btech.edu',
      btechBranch: 'Computer Science & Engineering (CSE)',
      yearOfStudy: '3rd Year',
      currentSemester: 'Semester 5',
      collegeName: 'National Institute of Technology (NIT)',
      cgpa: 8.7,
      education: {
        tenthPercentage: '94.2%',
        twelfthPercentage: '92.8%',
        btechCollege: 'National Institute of Technology (NIT)',
        btechBranch: 'Computer Science & Engineering (CSE)',
        cgpa: 8.7,
        currentYear: '3rd Year',
        currentSemester: 'Semester 5',
        certifications: ['Meta Front-End Developer Specialization', 'AWS Certified Cloud Practitioner'],
        projects: [
          {
            title: 'Real-Time Code Collaboration Platform',
            techStack: 'React, Node.js, WebSockets, Redis, Docker',
            description: 'Collaborative code editor supporting syntax highlighting, real-time cursor sync, and code execution via sandboxed containers.'
          },
          {
            title: 'Campus Placement & Alumni Portal',
            techStack: 'Next.js, PostgreSQL, TailwindCSS, Prisma',
            description: 'Centralized portal for managing on-campus recruitment drives, student ATS resume scoring, and interview scheduling.'
          }
        ]
      },
      skills: [
        { name: 'C++', category: 'Programming', level: 'Advanced' },
        { name: 'Data Structures & Algorithms', category: 'DSA', level: 'Intermediate' },
        { name: 'JavaScript / TypeScript', category: 'Programming', level: 'Intermediate' },
        { name: 'React.js', category: 'Framework', level: 'Intermediate' },
        { name: 'Node.js', category: 'Framework', level: 'Intermediate' },
        { name: 'PostgreSQL', category: 'Database', level: 'Intermediate' },
        { name: 'OOPs Concepts', category: 'Core CS', level: 'Advanced' },
        { name: 'Operating Systems', category: 'Core CS', level: 'Beginner' },
        { name: 'DBMS & SQL', category: 'Core CS', level: 'Intermediate' },
        { name: 'Git & GitHub', category: 'Tools', level: 'Intermediate' }
      ],
      interests: [
        'Full Stack Web Development',
        'Data Structures & Competitive Programming',
        'Distributed Systems'
      ],
      careerGoals: {
        targetRole: 'Software Development Engineer - 1 (SDE-1)',
        placementTimeline: 'Upcoming 6 Months (Day 1 Campus Placement)',
        targetPackageCategory: '25-45 LPA (Tier-1 Product Company)',
        dreamAspirations: 'Work on hyper-scale infrastructure and search algorithms at Google.'
      },
      strengths: [
        'Consistent daily problem solver on LeetCode/GeeksforGeeks',
        'Built and deployed end-to-end full stack web applications',
        'Solid understanding of Arrays, Strings, and Two Pointers in DSA',
        'Strong academic CGPA and fast learning ability'
      ],
      weaknesses: [
        'Struggle with Dynamic Programming (DP) and Graph Algorithms (BFS/DFS/Dijkstra)',
        'Lack of Low-Level System Design (LLD) and SOLID design patterns knowledge',
        'Need revision in Core CS subjects (OS Paging, Virtual Memory, Deadlocks, CN TCP/UDP)'
      ],
      favouriteCompany: POPULAR_COMPANIES[0] // Google
    }
  },
  {
    label: '4th Year ECE aiming for Amazon SDE',
    profile: {
      fullName: 'Priya Nambiar',
      email: 'priya.nambiar@btech.edu',
      btechBranch: 'Electronics & Communication Engineering (ECE)',
      yearOfStudy: '4th Year',
      currentSemester: 'Semester 7',
      collegeName: 'Vellore Institute of Technology (VIT)',
      cgpa: 8.1,
      education: {
        tenthPercentage: '89.5%',
        twelfthPercentage: '88.0%',
        btechCollege: 'Vellore Institute of Technology (VIT)',
        btechBranch: 'Electronics & Communication Engineering (ECE)',
        cgpa: 8.1,
        currentYear: '4th Year',
        currentSemester: 'Semester 7',
        certifications: ['Oracle Certified Java Associate', 'HackerRank 5-Star Problem Solving'],
        projects: [
          {
            title: 'IoT-Enabled Smart Energy Grid Dashboard',
            techStack: 'Python, Flask, MQTT Protocol, Chart.js, SQLite',
            description: 'Monitored power consumption from smart node sensors with automated peak load alerts and predictive usage analysis.'
          }
        ]
      },
      skills: [
        { name: 'Java', category: 'Programming', level: 'Intermediate' },
        { name: 'Python', category: 'Programming', level: 'Intermediate' },
        { name: 'Data Structures & Algorithms', category: 'DSA', level: 'Intermediate' },
        { name: 'MySQL', category: 'Database', level: 'Intermediate' },
        { name: 'OOPs Concepts', category: 'Core CS', level: 'Intermediate' },
        { name: 'Computer Networks', category: 'Core CS', level: 'Intermediate' },
        { name: 'Operating Systems', category: 'Core CS', level: 'Beginner' }
      ],
      interests: [
        'Backend & Microservices Architecture',
        'Cloud Computing & DevOps'
      ],
      careerGoals: {
        targetRole: 'Software Development Engineer - 1 (SDE-1)',
        placementTimeline: 'Immediate (Ongoing Campus Placement Season)',
        targetPackageCategory: '18-32 LPA (Tier-1 Product Company)',
        dreamAspirations: 'Crack Amazon SDE-1 and work on AWS high-availability cloud services.'
      },
      strengths: [
        'Clear grasp of Object Oriented Programming (OOPs) concepts',
        'Strong fundamentals in Java collections and multi-threading basics',
        'Good verbal and technical communication skills in project demos'
      ],
      weaknesses: [
        'Struggle with Dynamic Programming (DP) and Graph Algorithms (BFS/DFS/Dijkstra)',
        'Difficulty answering Amazon Leadership Principles / Google behavioral STAR questions',
        'Low speed in timed Online Coding Assessments (OA) under high pressure'
      ],
      favouriteCompany: POPULAR_COMPANIES[2] // Amazon
    }
  },
  {
    label: '2nd Year CSE aiming for Microsoft',
    profile: {
      fullName: 'Rohan Patel',
      email: 'rohan.patel@btech.edu',
      btechBranch: 'Computer Science & Engineering (CSE)',
      yearOfStudy: '2nd Year',
      currentSemester: 'Semester 3',
      collegeName: 'BMS College of Engineering',
      cgpa: 7.9,
      education: {
        tenthPercentage: '87.0%',
        twelfthPercentage: '85.4%',
        btechCollege: 'BMS College of Engineering',
        btechBranch: 'Computer Science & Engineering (CSE)',
        cgpa: 7.9,
        currentYear: '2nd Year',
        currentSemester: 'Semester 3',
        certifications: ['freeCodeCamp Responsive Web Design'],
        projects: [
          {
            title: 'Personal Portfolio & Task Management Web App',
            techStack: 'HTML5, CSS3, JavaScript, LocalStorage',
            description: 'Interactive task tracker with category tags, filtering, and responsive mobile-first UI.'
          }
        ]
      },
      skills: [
        { name: 'C++', category: 'Programming', level: 'Beginner' },
        { name: 'JavaScript', category: 'Programming', level: 'Intermediate' },
        { name: 'Data Structures Basics', category: 'DSA', level: 'Beginner' },
        { name: 'HTML & CSS', category: 'Framework', level: 'Intermediate' },
        { name: 'Git', category: 'Tools', level: 'Beginner' }
      ],
      interests: [
        'Full Stack Web Development',
        'Artificial Intelligence & Machine Learning'
      ],
      careerGoals: {
        targetRole: 'Software Engineer Intern / Graduate Engineer',
        placementTimeline: '1-2 Years (Internship & Placement Season)',
        targetPackageCategory: '15-28 LPA (Top Product Firm)',
        dreamAspirations: 'Build scalable AI-driven developer tooling at Microsoft.'
      },
      strengths: [
        'Enthusiastic beginner with high drive to learn and code',
        'Consistent practice schedule and active GitHub profile'
      ],
      weaknesses: [
        'Struggle with Dynamic Programming (DP) and Graph Algorithms (BFS/DFS/Dijkstra)',
        'Lack of Low-Level System Design (LLD) and SOLID design patterns knowledge',
        'Haven’t implemented caching (Redis) or message queues (Kafka) in projects yet',
        'Need revision in Core CS subjects (OS Paging, Virtual Memory, Deadlocks, CN TCP/UDP)'
      ],
      favouriteCompany: POPULAR_COMPANIES[1] // Microsoft
    }
  }
];
