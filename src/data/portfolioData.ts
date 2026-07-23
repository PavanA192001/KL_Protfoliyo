import type { PortfolioData } from '../types/portfolio';

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: "Anusha K L",
    role: "Software Engineer",
    email: "anushagowdaa30@gmail.com",
    phone: "+91 9113567964",
    location: "Bangalore, Karnataka",
    linkedin: "https://www.linkedin.com/in/anusha-k-l-68769034a/",
    github: "https://github.com/Anusha24-cre",
    about: "Building scalable web applications, enterprise systems and industrial automation solutions with modern technologies.",
  },
  navigation: [
    { name: 'Home', href: '#home' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Journey', href: '#journey' },
    { name: 'Contact', href: '#contact' },
  ],
  statistics: [
    { value: "3+", label: "Enterprise Projects", icon: "briefcase" },
    { value: "12+", label: "REST APIs Built", icon: "code" },
    { value: "3", label: "User Roles Secured", icon: "shield" }
  ],
  skillCategories: [
    {
      title: "Frontend",
      skills: [
        { name: "React.js", icon: "SiReact" },
        { name: "TypeScript", icon: "SiTypescript" },
        { name: "HTML5", icon: "SiHtml5" },
        { name: "CSS3", icon: "FaCss3" },
        { name: "Vite", icon: "SiVite" }
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "ASP.NET Core", icon: "SiDotnet" },
        { name: "FastAPI", icon: "SiFastapi" },
        { name: "REST APIs", icon: "TbApi" },
        { name: "JWT Auth", icon: "SiJsonwebtokens" },
        { name: "Swagger", icon: "SiSwagger" }
      ]
    },
    {
      title: "Databases",
      skills: [
        { name: "PostgreSQL", icon: "SiPostgresql" },
        { name: "SQLite", icon: "SiSqlite" },
        { name: "MongoDB", icon: "SiMongodb" }
      ]
    },
    {
      title: "Tools & Platforms",
      skills: [
        { name: "GitHub", icon: "SiGithub" },
        { name: "VS Code", icon: "FaWindows" },
        { name: "Visual Studio", icon: "DiVisualstudio" },
        { name: "Postman", icon: "SiPostman" },
        { name: "IIS", icon: "FaServer" }
      ]
    },
    {
      title: "Concepts",
      skills: [
        { name: "CRUD", icon: "FaDatabase" },
        { name: "RBAC", icon: "FaUserShield" },
        { name: "RESTful API Design", icon: "TbApiApp" },
        { name: "Responsive UI", icon: "MdDevices" }
      ]
    }
  ],
  experience: {
    company: "Indxo AI Pvt. Ltd.",
    role: "Software Engineer",
    period: "Nov 2025 – Jun 2026",
    location: "Bangalore, Karnataka",
    achievements: [
      { text: "Designed and implemented 12+ REST API endpoints using FastAPI and ASP.NET Core Web API." },
      { text: "Implemented Role-Based Access Control across application modules for 3 distinct user roles." },
      { text: "Built end-to-end ticket management workflows, improving issue tracking and coordination." },
      { text: "Integrated React frontend components with backend APIs, ensuring smooth and consistent data flow." },
      { text: "Designed and optimized PostgreSQL schemas and queries for high-traffic modules." },
      { text: "Collaborated throughout development, testing and deployment using Git-based workflows." }
    ],
    highlight: "Built secure, scalable and maintainable enterprise solutions that drive real impact."
  },
  projects: [
    {
      id: 1,
      title: "Ticket Raising System",
      description: "A centralized ticket management system for logging, assigning and tracking service requests in real time.",
      objective: "Replace manual issue coordination with a secure, centralized support workflow.",
      keyFeatures: [
        "Ticket creation and assignment",
        "Role-based access control",
        "Ticket status tracking",
        "Dashboard analytics",
        "Kiosk management",
        "Service history and resolution tracking",
        "Real-time frontend and backend integration"
      ],
      contributions: [
        "Built React frontend components",
        "Developed FastAPI endpoints",
        "Implemented role-based authentication",
        "Designed PostgreSQL schemas",
        "Integrated frontend and backend APIs"
      ],
      architecture: ["React", "FastAPI", "JWT Authentication", "PostgreSQL"],
      tags: ["React", "FastAPI", "PostgreSQL", "Vite"],
      links: { demo: "#", github: "#", caseStudy: "#" },
      caseStudyContent: {
        problem: "Users had no centralized system for raising and tracking service requests.",
        solution: "Built a complete ticket management platform using FastAPI APIs, React frontend and PostgreSQL.",
        contributions: [
          "Backend API Development",
          "RBAC Authentication",
          "Database Design",
          "React Integration"
        ],
        techStack: "React • FastAPI • PostgreSQL • JWT"
      }
    },
    {
      id: 2,
      title: "System Monitoring Dashboard",
      description: "A system monitoring solution using background workers, ETL pipelines and centralized performance visualization.",
      objective: "Collect and centralize system-health metrics for easier monitoring and issue identification.",
      keyFeatures: [
        "Scheduled system metric collection",
        "ASP.NET Core background workers",
        "CPU, memory and storage monitoring",
        "SQLite data collection",
        "ETL processing",
        "PostgreSQL central storage",
        "System health dashboard"
      ],
      contributions: [
        "Built background worker services",
        "Designed the ETL pipeline",
        "Integrated SQLite and PostgreSQL",
        "Developed system-health dashboard views",
        "Implemented scheduled data processing"
      ],
      architecture: ["SQLite", "ASP.NET Core Worker", "ETL Processing", "PostgreSQL", "Monitoring Dashboard"],
      tags: ["ASP.NET Core", "PostgreSQL", "SQLite"],
      links: { demo: "#", caseStudy: "#" }
    },
    {
      id: 3,
      title: "Clone Trooper Integration System",
      description: "An industrial automation platform integrating RFID, barcode devices, PLCs, printers and weighing machines through REST APIs.",
      objective: "Connect multiple industrial devices through a secure and configurable centralized workflow.",
      keyFeatures: [
        "RFID authentication",
        "Barcode validation",
        "Raspberry Pi integration",
        "PLC communication",
        "Printer integration",
        "Weighing-machine integration",
        "PostgreSQL synchronization",
        "Secure machine-access validation"
      ],
      contributions: [
        "Developed FastAPI REST endpoints",
        "Integrated industrial hardware",
        "Designed PostgreSQL integration",
        "Implemented access validation",
        "Optimized database queries",
        "Created configurable multi-device deployment support"
      ],
      architecture: ["RFID / Barcode / PLC", "Raspberry Pi", "FastAPI", "Business Validation", "PostgreSQL"],
      tags: ["Python", "FastAPI", "PostgreSQL", "Raspberry Pi"],
      links: { demo: "#", caseStudy: "#" }
    }
  ],
  education: [
    {
      degree: "Bachelor of Computer Applications",
      institution: "Seshadripuram Degree College, Mysore",
      period: "2022–2025",
      score: "CGPA: 8.9"
    },
    {
      degree: "Pre-University Course",
      institution: "Government PU College, Kodagu",
      period: "2022",
      score: "Percentage: 77%"
    },
    {
      degree: "SSLC",
      institution: "St Joseph High School, Somwarpet",
      period: "2020",
      score: "Percentage: 80%"
    }
  ],
  certifications: [
    { title: "Java Full Stack Development", issuer: "JSpiders" },
    { title: "Python for Everybody", issuer: "Coursera", year: "2024" }
  ],
  journey: [
    { year: "2022", title: "Started BCA Journey" },
    { year: "2024", title: "Completed Python Certification" },
    { year: "2025", title: "Graduated with CGPA 8.9" },
    { year: "Nov 2025", title: "Joined Indxo AI Pvt. Ltd." },
    { year: "2026", title: "Built enterprise and industrial automation solutions" }
  ],
  githubStats: {
    username: "Anusha24-cre",
    repositories: 42,
    commits: 128,
    stars: 96,
    contributions: 18
  },
  radarData: [
    { subject: 'React', A: 90, fullMark: 100 },
    { subject: 'TypeScript', A: 85, fullMark: 100 },
    { subject: 'FastAPI', A: 80, fullMark: 100 },
    { subject: 'PostgreSQL', A: 85, fullMark: 100 },
    { subject: 'Python', A: 80, fullMark: 100 },
    { subject: 'ASP.NET Core', A: 75, fullMark: 100 }
  ]
};
