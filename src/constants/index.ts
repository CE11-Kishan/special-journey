const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
];

const navIcons = [
  {
    id: 1,
    img: "/icons/wifi.svg",
  },
  {
    id: 2,
    img: "/icons/search.svg",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
  {
    id: 4,
    img: "/icons/mode.svg",
  },
];

const dockApps = [
  {
    id: "finder",
    name: "Portfolio", // was "Finder"
    icon: "finder.png",
    canOpen: true,
  },
  {
    id: "safari",
    name: "Articles", // was "Safari"
    icon: "safari.png",
    canOpen: true,
  },
  // {
  //   id: "photos",
  //   name: "Gallery", // was "Photos"
  //   icon: "photos.png",
  //   canOpen: true,
  // },
  {
    id: "contact",
    name: "Contact", // or "Get in touch"
    icon: "contact.png",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills", // was "Terminal"
    icon: "terminal.png",
    canOpen: true,
  },
  {
    id: "trash",
    name: "Archive", // was "Trash"
    icon: "trash.png",
    canOpen: false,
  },
];

const blogPosts = [
  {
    id: 1,
    date: "Oct 2025",
    title:
      "Building AI-Powered Analytics Platforms: Lessons from Tower",
    image: "/images/blog1.png",
    link: "https://github.com/CE11-Kishan",
  },
  {
    id: 2,
    date: "Sep 2025",
    title: "Full-Stack Development with Angular and .NET: A Deep Dive",
    image: "/images/blog2.png",
    link: "https://github.com/CE11-Kishan",
  },
  {
    id: 3,
    date: "Aug 2025",
    title: "LLM Integration and Generative AI: Building Production Systems",
    image: "/images/blog3.png",
    link: "https://github.com/CE11-Kishan",
  },
  {
    id: 4,
    date: "Jan 2025",
    title: "Co-Founding a Startup: Technical and Leadership Lessons from Optimize Everything",
    image: "/images/blog1.png",
    link: "https://github.com/CE11-Kishan",
  },
  {
    id: 5,
    date: "Dec 2024",
    title: "Real-Time Features in Production: WebRTC, SignalR, and WebSockets",
    image: "/images/blog2.png",
    link: "https://github.com/CE11-Kishan",
  },
];

const techStack = [
  {
    category: "Languages",
    items: ["Python", "C#", "TypeScript", "JavaScript", "SQL"],
  },
  {
    category: "Frontend",
    items: ["Angular", "React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["FastAPI", ".NET", "REST APIs"],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "SQL Server", "Firebase", "DynamoDB", "Supabase"],
  },
  {
    category: "Cloud & DevOps",
    items: ["GCP", "AWS", "GitLab CI/CD", "Nginx", "Git"],
  },
  {
    category: "AI & Data",
    items: ["LLMs", "OpenAI API", "LangChain", "LangGraph", "PySpark", "Dataiku"],
  },
];

const socials = [
  {
    id: 1,
    text: "Github",
    icon: "/icons/github.svg",
    bg: "#f4656b",
    link: "https://github.com/CE11-Kishan",
  },
  {
    id: 2,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#05b6f6",
    link: "https://www.linkedin.com/in/kishan2025/",
  },
];

const photosLinks = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "Library",
  },
  {
    id: 2,
    icon: "/icons/gicon2.svg",
    title: "Memories",
  },
  {
    id: 3,
    icon: "/icons/file.svg",
    title: "Places",
  },
  {
    id: 4,
    icon: "/icons/gicon4.svg",
    title: "People",
  },
  {
    id: 5,
    icon: "/icons/gicon5.svg",
    title: "Favorites",
  },
];

const gallery = [
  {
    id: 1,
    img: "/images/gal1.png",
  },
  {
    id: 2,
    img: "/images/gal2.png",
  },
  {
    id: 3,
    img: "/images/gal3.png",
  },
  {
    id: 4,
    img: "/images/gal4.png",
  },
];

export {
  navLinks,
  navIcons,
  dockApps,
  blogPosts,
  techStack,
  socials,
  photosLinks,
  gallery,
};

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Company Work Folder (Left Side)
    {
      id: 10,
      name: "Journey",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-5",
      windowPosition: "top-[5vh] left-5",
      children: [
        // Tower - Codygon
        {
          id: 5,
          name: "Tower - AI Analytics Platform",
          icon: "/images/folder.png",
          kind: "folder",
          position: "top-10 left-5",
          windowPosition: "top-[10vh] left-5",
          children: [
            {
              id: 1,
              name: "Tower Project.txt",
              icon: "/images/txt.png",
              kind: "file",
              fileType: "txt",
              position: "top-5 left-5",
              description: [
                "🏢 Company: Codygon | Role: Software Engineer | Duration: Sep 2024 – Oct 2025",
                "",
                "📊 PROJECT OVERVIEW:",
                "Tower is an AI-powered analytics platform that revolutionizes how users interact with data. Instead of complex query languages, users create dashboards through natural language conversations.",
                "",
                "🔧 TECHNICAL IMPLEMENTATION:",
                "• Built frontend and backend components from scratch in a small, high-impact engineering team",
                "• Developed custom Spotfire and Grafana plugins for seamless enterprise analytics integration",
                "• Implemented real-time data visualizations using Plotly and ECharts for interactive dashboards",
                "• Integrated LLM-based features using OpenAI APIs, LangChain, and LangGraph",
                "• Built streaming and SSE-based chatbot interfaces for interactive analytics",
                "• Used Small Language Models (SLMs) for PII identification and sensitive data handling",
                "",
                "💼 BUSINESS IMPACT:",
                "• Participated in client meetings to gather requirements and translate business needs into technical solutions",
                "• Enabled non-technical users to create complex analytics dashboards through conversational AI",
                "• Delivered production-ready system in a remote environment",
              ],
            },
            {
              id: 2,
              name: "codygon.com/tower",
              icon: "/images/safari.png",
              kind: "file",
              fileType: "url",
              href: "https://codygon.com/products/tower/",
              position: "top-5 left-5",
            },
            {
              id: 4,
              name: "tower.png",
              icon: "/images/image.png",
              kind: "file",
              fileType: "img",
              position: "top-5 left-5",
              imageUrl: "/images/project-1.png",
            },
          ],
        },
        // Zeus Learning
        {
          id: 9,
          name: "Zeus Learning Projects",
          icon: "/images/folder.png",
          kind: "folder",
          position: "top-52 left-5",
          windowPosition: "top-[25vh] left-5",
          children: [
            {
              id: 1,
              name: "Zeus Learning Projects.txt",
              icon: "/images/txt.png",
              kind: "file",
              fileType: "txt",
              position: "top-5 left-5",
              description: [
                "🏢 Company: Zeus Learning | Role: Software Engineer",
                "📍 Location: Mumbai, India (Remote) | Duration: Jun 2023 – Aug 2024",
                "",
                "👥 TEAM ENVIRONMENT:",
                "Worked in a 15-member cross-functional Agile team including QA engineers and designers, delivering high-quality educational technology solutions.",
                "",
                "💻 TECHNICAL WORK:",
                "• Developed scalable frontend components using Angular and React",
                "• Built robust backend APIs using .NET and SQL, handling high-volume daily requests",
                "• Integrated real-time features using WebRTC, SignalR, and WebSockets",
                "• Wrote comprehensive Playwright automation tests for UI reliability and performance",
                "",
                "🎨 COLLABORATION:",
                "• Collaborated closely with designers to deliver pixel-perfect UI implementations",
                "• Participated in Agile ceremonies and sprint planning",
                "• Contributed to code reviews and knowledge sharing sessions",
                "",
                "📈 ACHIEVEMENTS:",
                "• Successfully handled high-traffic applications with optimized performance",
                "• Maintained high code quality through automated testing",
                "• Delivered features on time in a fast-paced Agile environment",
              ],
            },
            {
              id: 2,
              name: "zeuslearning.com",
              icon: "/images/safari.png",
              kind: "file",
              fileType: "url",
              href: "https://www.zeuslearning.com/quantum",
              position: "top-5 left-5",
            },
          ],
        },
      ],
    },

    // ▶ Personal Projects Folder (Right Side)
    {
      id: 11,
      name: "Projects",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 right-5",
      windowPosition: "top-[22vh] left-4",
      children: [
        // Crushr
        {
          id: 6,
          name: "Crushr - Full-Stack App",
          icon: "/images/folder.png",
          kind: "folder",
          position: "top-10 left-5",
          windowPosition: "top-[10vh] left-5",
          children: [
            {
              id: 1,
              name: "Crushr Project.txt",
              icon: "/images/txt.png",
              kind: "file",
              fileType: "txt",
              position: "top-5 left-5",
              description: [
                "🎯 PROJECT TYPE: Personal Full-Stack Application",
                "",
                "📋 PROJECT OVERVIEW:",
                "Crushr is a production-ready full-stack social application that demonstrates enterprise-level architecture and best practices. The platform combines modern frontend technologies with robust backend services.",
                "",
                "🛠️ TECH STACK:",
                "• Frontend: Angular with TypeScript, responsive UI/UX design",
                "• Backend: .NET with clean architecture principles",
                "• Database: Entity Framework Core for ORM and migrations",
                "• Infrastructure: Docker for containerization",
                "",
                "✨ KEY FEATURES:",
                "• Secure JWT-based authentication and authorization",
                "• Role-based access control (RBAC) system",
                "• Real-time notifications using SignalR/WebSockets",
                "• Video calling capabilities using WebRTC",
                "• Scalable REST APIs following design patterns",
                "",
                "🎓 LEARNING OUTCOMES:",
                "• Performance optimization techniques",
                "• Security best practices implementation",
                "• Maintainable and scalable code architecture",
                "• Production deployment strategies",
              ],
            },
            {
              id: 2,
              name: "github.com/crushr",
              icon: "/images/safari.png",
              kind: "file",
              fileType: "url",
              href: "https://github.com/CE11-Kishan",
              position: "top-5 left-5",
            },
            {
              id: 4,
              name: "crushr.png",
              icon: "/images/image.png",
              kind: "file",
              fileType: "img",
              position: "top-5 left-5",
              imageUrl: "/images/project-2.png",
            },
          ],
        },
        // Optimize Everything
        {
          id: 7,
          name: "Optimize Everything",
          icon: "/images/folder.png",
          kind: "folder",
          position: "top-10 left-40",
          windowPosition: "top-[10vh] left-40",
          children: [
            {
              id: 1,
              name: "Optimize Everything Project.txt",
              icon: "/images/txt.png",
              kind: "file",
              fileType: "txt",
              position: "top-5 left-5",
              description: [
                "🚀 PROJECT TYPE: Co-Founded Startup | Role: Co-Founder & Backend Engineer",
                "📍 Location: Canada (Remote) | Duration: Jan 2025 – Oct 2025",
                "",
                "💡 PROJECT VISION:",
                "Optimize Everything is an innovative mobility platform combining car-pooling and trading features to create a sustainable transportation ecosystem.",
                "",
                "🏗️ ARCHITECTURE & DEVELOPMENT:",
                "• Designed and implemented backend APIs using Python FastAPI",
                "• Created comprehensive system architecture and ER diagrams using Mermaid",
                "• Managed PostgreSQL database on GCP VMs with Alembic migrations",
                "• Implemented JWT-based authentication and role-based access control",
                "",
                "🚢 DEVOPS & DEPLOYMENT:",
                "• Built CI/CD pipelines using GitLab for backend APIs and React frontend",
                "• Configured Nginx reverse proxy for production environments",
                "• Deployed and managed production and beta environments on GCP",
                "• Defined Git branching strategy and development workflows",
                "",
                "👥 LEADERSHIP:",
                "• Led a team of 4 engineers and coordinated feature delivery",
                "• Successfully launched MVP, gaining valuable startup experience",
                "",
                "📚 OUTCOME:",
                "While the product didn't gain sufficient market traction, the experience provided invaluable lessons in startup engineering, team leadership, and product development.",
              ],
            },
            {
              id: 2,
              name: "github.com/optimize-everything",
              icon: "/images/safari.png",
              kind: "file",
              fileType: "url",
              href: "https://github.com/CE11-Kishan",
              position: "top-5 left-5",
            },
            {
              id: 4,
              name: "optimize-everything.png",
              icon: "/images/image.png",
              kind: "file",
              fileType: "img",
              position: "top-5 left-5",
              imageUrl: "/images/project-3.png",
            },
          ],
        },
        // Calitopia
        {
          id: 8,
          name: "Calitopia - Medical Platform",
          icon: "/images/folder.png",
          kind: "folder",
          position: "top-10 left-80",
          windowPosition: "top-[10vh] left-80",
          children: [
            {
              id: 1,
              name: "Calitopia Project.txt",
              icon: "/images/txt.png",
              kind: "file",
              fileType: "txt",
              position: "top-5 left-5",
              description: [
                "🏥 PROJECT TYPE: Medical Research Platform | Role: Software Engineer (Part-Time)",
                "📍 Location: California, USA (Remote) | Duration: Jan 2025 – Mar 2025",
                "",
                "🎯 MISSION:",
                "Voluntarily contributed as a software engineer due to alignment with the organization's medical research mission focused on cannabis-based treatment for cancer and opioid medicine.",
                "",
                "💻 TECHNICAL CONTRIBUTIONS:",
                "• Built an email management and analytics platform using Next.js",
                "• Developed a medical chatbot using AWS services (Lambda, DynamoDB, Amplify)",
                "• Created data-driven solutions to support research initiatives",
                "",
                "🌱 IMPACT:",
                "Supported critical medical research initiatives that could potentially help patients with cancer and opioid-related treatments. This project demonstrates commitment to using technology for social good.",
              ],
            },
            {
              id: 2,
              name: "github.com/calitopia",
              icon: "/images/safari.png",
              kind: "file",
              fileType: "url",
              href: "https://github.com/CE11-Kishan",
              position: "top-5 left-5",
            },
            {
              id: 4,
              name: "calitopia.png",
              icon: "/images/image.png",
              kind: "file",
              fileType: "img",
              position: "top-5 left-5",
              imageUrl: "/images/project-1.png",
            },
          ],
        },
        // GunDartGame
        {
          id: 12,
          name: "GunDartGame",
          icon: "/images/folder.png",
          kind: "folder",
          position: "top-52 left-5",
          windowPosition: "top-[52vh] left-5",
          children: [
            {
              id: 1,
              name: "GunDartGame Project.txt",
              icon: "/images/txt.png",
              kind: "file",
              fileType: "txt",
              position: "top-5 left-5",
              description: [
                "🎮 PROJECT TYPE: Game Development | Technology: Dart",
                "",
                "📋 PROJECT OVERVIEW:",
                "GunDartGame is a game developed using Dart programming language. This project demonstrates skills in game development and cross-platform mobile development.",
                "",
                "🛠️ TECH STACK:",
                "• Language: Dart",
                "• Platform: Cross-platform game development",
                "",
                "🔗 GITHUB REPOSITORY:",
                "https://github.com/CE11-Kishan/GunDartGame",
              ],
            },
            {
              id: 2,
              name: "github.com/GunDartGame",
              icon: "/images/safari.png",
              kind: "file",
              fileType: "url",
              href: "https://github.com/CE11-Kishan/GunDartGame",
              position: "top-5 left-5",
            },
          ],
        },
        // Java-NotePad-Software
        {
          id: 13,
          name: "Java-NotePad-Software",
          icon: "/images/folder.png",
          kind: "folder",
          position: "top-52 left-40",
          windowPosition: "top-[52vh] left-40",
          children: [
            {
              id: 1,
              name: "Java-NotePad Project.txt",
              icon: "/images/txt.png",
              kind: "file",
              fileType: "txt",
              position: "top-5 left-5",
              description: [
                "📝 PROJECT TYPE: Desktop Application | Technology: Java",
                "",
                "📋 PROJECT OVERVIEW:",
                "Java-NotePad-Software is a Notepad application developed in Java. This project demonstrates skills in desktop application development, GUI programming, and file handling.",
                "",
                "🛠️ TECH STACK:",
                "• Language: Java",
                "• Type: Desktop Application",
                "• Features: Text editing, file operations",
                "",
                "🔗 GITHUB REPOSITORY:",
                "https://github.com/CE11-Kishan/Java-NotePad-Software",
              ],
            },
            {
              id: 2,
              name: "github.com/Java-NotePad",
              icon: "/images/safari.png",
              kind: "file",
              fileType: "url",
              href: "https://github.com/CE11-Kishan/Java-NotePad-Software",
              position: "top-5 left-5",
            },
          ],
        },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-5",
      imageUrl: "/images/kishan.jpg",
    },
    {
      id: 2,
      name: "casual-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-28 right-72",
      imageUrl: "/images/kishan.jpg",
    },
    {
      id: 3,
      name: "conference-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-52 left-80",
      imageUrl: "/images/kishan.jpg",
    },
    {
      id: 4,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-60 left-5",
      subtitle: "Meet the Developer Behind the Code",
      image: "/images/kishan.jpg",
      description: [
        "👋 Hey! I'm Kishan Gupta, a Software Engineer with 3+ years of experience building scalable full-stack and backend systems.",
        "",
        "💼 PROFESSIONAL SUMMARY:",
        "I've worked across startups, enterprise teams, and early-stage products, leading backend architecture and delivering production-ready systems in remote environments. My experience spans from building AI-driven analytics platforms to co-founding a startup.",
        "",
        "🛠️ TECHNICAL EXPERTISE:",
        "• Frontend: Angular, React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS",
        "• Backend: Python (FastAPI), .NET, REST APIs, Microservices Architecture",
        "• Databases: PostgreSQL, SQL Server, Firebase, DynamoDB, Supabase",
        "• Cloud & DevOps: GCP (VMs, Cloud Run, Storage), AWS (Lambda, Amplify, DynamoDB), GitLab CI/CD, Nginx",
        "• AI & Data: LLMs, OpenAI API, LangChain, LangGraph, PySpark, Dataiku, SSE Streaming",
        "",
        "🎯 CURRENT FOCUS:",
        "I'm passionate about Generative AI, LLM integrations, and building AI-driven analytics platforms that deliver real business value. I specialize in translating complex business requirements into scalable technical solutions.",
        "",
        "🏆 ACHIEVEMENTS:",
        "• Top 10 Finalist (India) — Google Gen AI Exchange Hackathon 2025",
        "• Recognized for building an AI solution for optimizing cement operations using Google Cloud",
        "• Qualified GATE (Graduate Aptitude Test in Engineering) with AIR 3935",
        "• Mathematics and Science educator, taught more than 400 students",
        "",
        "📚 EDUCATION:",
        "Bachelor of Engineering in Computer Engineering | University of Mumbai (2019-2023) | CGPA: 9.0",
        "",
        "🌟 BEYOND CODE:",
        "When I'm not coding, you'll find me exploring new technologies, contributing to open source, working on side projects that solve real-world problems, or sharing knowledge with the developer community.",
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Kishan_Resume.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
      href: "/files/Kishan_Resume.pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "trash1.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-10",
      imageUrl: "/images/trash-1.png",
    },
    {
      id: 2,
      name: "trash2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-40 left-80",
      imageUrl: "/images/trash-2.png",
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };