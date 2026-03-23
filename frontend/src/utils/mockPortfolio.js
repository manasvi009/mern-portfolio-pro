export const mockPortfolio = {
  profile: {
    _id: "mock-profile",
    developerName: "Aarav Mehta",
    title: "MERN Stack Developer & Product Engineer",
    tagline: "Building polished web products that feel fast, clear, and conversion-focused.",
    heroDescription:
      "I design and ship recruiter-friendly web experiences with React, Node.js, Express, and MongoDB. My focus is production-ready interfaces, reliable APIs, and thoughtful UX that helps products stand out.",
    about:
      "I am a software developer who enjoys translating product ideas into polished digital experiences. My work combines frontend craft, backend architecture, and a strong eye for performance, scalability, and user trust. I like building clean systems that recruiters, founders, and users immediately understand.",
    careerGoal:
      "My goal is to join a high-impact engineering team where I can contribute to product thinking, build modern full-stack experiences, and keep growing as a developer who ships meaningful work end to end.",
    location: "Ahmedabad, India",
    email: "aarav.dev@example.com",
    phone: "+91 98765 43210",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
    yearsExperience: "3+",
    clientsServed: "12+",
    projectCount: "20+",
    education: [
      "B.Tech in Computer Science, Gujarat Technological University",
      "Advanced MERN Stack Specialization, Self-paced Professional Track",
    ],
    highlights: [
      "Specialized in building full-stack dashboards, SaaS frontends, and portfolio systems.",
      "Comfortable with REST APIs, authentication, admin systems, and deployment workflows.",
      "Focused on responsive UI, code quality, and recruiter-ready presentation of technical work.",
    ],
    socials: [
      { label: "GitHub", url: "https://github.com/aaravmehta", icon: "Github" },
      { label: "LinkedIn", url: "https://linkedin.com/in/aaravmehta", icon: "Linkedin" },
      { label: "LeetCode", url: "https://leetcode.com/aaravmehta", icon: "Code2" },
      { label: "Email", url: "mailto:aarav.dev@example.com", icon: "Mail" },
    ],
    services: [
      {
        title: "Web Development",
        description: "Responsive, high-conversion interfaces with scalable frontend architecture.",
        icon: "Globe",
      },
      {
        title: "MERN Applications",
        description: "End-to-end full stack products with auth, dashboards, and clean APIs.",
        icon: "Layers3",
      },
      {
        title: "API Integration",
        description: "Third-party integrations, backend workflows, and data orchestration.",
        icon: "ServerCog",
      },
      {
        title: "UI Engineering",
        description: "Modern interfaces with motion, accessibility, and premium polish.",
        icon: "Palette",
      },
    ],
    currentlyLearning: [
      "System design for scalable MERN products",
      "Advanced TypeScript patterns for large React apps",
      "CI/CD pipelines with GitHub Actions and Render",
    ],
    achievementCounters: [
      { label: "Projects shipped", value: 24, suffix: "+" },
      { label: "DSA problems solved", value: 420, suffix: "+" },
      { label: "Hackathon wins", value: 6, suffix: "" },
      { label: "Open source contributions", value: 75, suffix: "+" },
    ],
    githubStats: {
      username: "aaravmehta",
      overviewImage:
        "https://github-readme-stats.vercel.app/api?username=aaravmehta&show_icons=true&theme=nord&hide_border=true&bg_color=0b1120&title_color=67e8f9&text_color=e2e8f0&icon_color=22d3ee",
      streakImage:
        "https://streak-stats.demolab.com?user=aaravmehta&theme=transparent&ring=22d3ee&fire=22d3ee&currStreakLabel=67e8f9&hide_border=true&background=0B1120",
      topLangsImage:
        "https://github-readme-stats.vercel.app/api/top-langs/?username=aaravmehta&layout=compact&theme=nord&hide_border=true&bg_color=0b1120&title_color=67e8f9&text_color=e2e8f0",
    },
    codingProfiles: [
      {
        platform: "LeetCode",
        username: "aaravmehta",
        rating: "Knight",
        solved: "420+ solved",
        url: "https://leetcode.com/aaravmehta",
      },
      {
        platform: "Codeforces",
        username: "aarav_cf",
        rating: "Specialist 1452",
        solved: "140+ contests",
        url: "https://codeforces.com/profile/aarav_cf",
      },
    ],
    resume: {
      title: "Aarav Mehta Resume",
      fileUrl: "#",
      previewImage:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
      updatedAtLabel: "Updated March 2026",
    },
  },
  projects: [
    {
      _id: "mock-project-1",
      title: "RecruitFlow CRM",
      slug: "recruitflow-crm",
      description:
        "A recruiter-focused CRM dashboard for managing leads, hiring pipelines, and communication touchpoints.",
      longDescription:
        "RecruitFlow CRM is a production-style MERN application built to streamline candidate management, internal notes, and recruiting analytics. It features secure authentication, a modern admin dashboard, and reusable card/table components optimized for both desktop and mobile workflows.",
      category: "SaaS",
      techStack: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
      githubUrl: "https://github.com/aaravmehta/recruitflow-crm",
      liveUrl: "https://recruitflow-demo.vercel.app",
      imageUrl:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
      featured: true,
      metrics: ["JWT authentication", "Analytics dashboard", "Role-based views"],
    },
    {
      _id: "mock-project-2",
      title: "DevHire Portfolio OS",
      slug: "devhire-portfolio-os",
      description:
        "A premium portfolio CMS where developers manage projects, testimonials, skills, and resume assets from one place.",
      longDescription:
        "This project combines a polished marketing-style frontend with a lightweight admin system for managing portfolio content. It is designed to help developers present their work to recruiters with strong storytelling, visual hierarchy, and update flexibility.",
      category: "Portfolio",
      techStack: ["React", "Framer Motion", "Express", "MongoDB"],
      githubUrl: "https://github.com/aaravmehta/devhire-portfolio-os",
      liveUrl: "https://devhire-portfolio.vercel.app",
      imageUrl:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
      featured: true,
      metrics: ["Admin CMS", "Responsive design", "SEO friendly"],
    },
    {
      _id: "mock-project-3",
      title: "ShopOrbit Commerce",
      slug: "shoporbit-commerce",
      description:
        "A full-stack e-commerce experience with product discovery, cart flows, and inventory-ready admin controls.",
      longDescription:
        "ShopOrbit Commerce showcases scalable component architecture, API-driven filtering, and a clean checkout-style experience. The emphasis is on performance, modular UI, and realistic business workflows that can be extended into a production store.",
      category: "E-Commerce",
      techStack: ["React", "Redux Toolkit", "Node.js", "MongoDB"],
      githubUrl: "https://github.com/aaravmehta/shoporbit-commerce",
      liveUrl: "https://shoporbit-demo.vercel.app",
      imageUrl:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80",
      featured: false,
      metrics: ["Filtering", "REST APIs", "Admin workflows"],
    },
  ],
  skills: [
    { _id: "mock-skill-1", name: "React.js", category: "Frontend", level: 95, icon: "MonitorSmartphone", order: 1, accent: "from-cyan-400 to-blue-600" },
    { _id: "mock-skill-2", name: "Tailwind CSS", category: "Frontend", level: 92, icon: "Sparkles", order: 2, accent: "from-sky-400 to-cyan-600" },
    { _id: "mock-skill-3", name: "JavaScript", category: "Frontend", level: 91, icon: "FileCode2", order: 3, accent: "from-amber-400 to-orange-600" },
    { _id: "mock-skill-4", name: "Node.js", category: "Backend", level: 90, icon: "Server", order: 4, accent: "from-emerald-400 to-green-600" },
    { _id: "mock-skill-5", name: "Express.js", category: "Backend", level: 88, icon: "Network", order: 5, accent: "from-lime-400 to-emerald-600" },
    { _id: "mock-skill-6", name: "MongoDB", category: "Database", level: 86, icon: "Database", order: 6, accent: "from-green-400 to-teal-600" },
    { _id: "mock-skill-7", name: "Git & GitHub", category: "Tools", level: 89, icon: "GitBranch", order: 7, accent: "from-slate-400 to-slate-700" },
    { _id: "mock-skill-8", name: "Postman", category: "Tools", level: 84, icon: "Send", order: 8, accent: "from-orange-400 to-rose-500" },
    { _id: "mock-skill-9", name: "Vercel", category: "Deployment", level: 82, icon: "Rocket", order: 9, accent: "from-cyan-400 to-blue-600" },
    { _id: "mock-skill-10", name: "Render", category: "Deployment", level: 80, icon: "Cloud", order: 10, accent: "from-indigo-400 to-cyan-600" },
  ],
  certificates: [
    {
      _id: "mock-cert-1",
      title: "Meta Front-End Developer",
      provider: "Coursera",
      issueDate: "January 2026",
      imageUrl:
        "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80",
      credentialUrl: "https://coursera.org/share/example",
      summary: "Advanced frontend systems, component architecture, and responsive UI patterns.",
    },
    {
      _id: "mock-cert-2",
      title: "Node.js API Mastery",
      provider: "Udemy",
      issueDate: "October 2025",
      imageUrl:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
      credentialUrl: "https://udemy.com/certificate/example",
      summary: "Focused on Express APIs, middleware design, auth, validation, and deployment readiness.",
    },
  ],
  timeline: [
    {
      _id: "mock-timeline-1",
      type: "experience",
      title: "Software Developer Intern",
      organization: "PixelForge Studio",
      duration: "2025 - 2026",
      description:
        "Built reusable React interfaces, integrated Node APIs, and helped reduce page load time across core dashboard screens.",
      location: "Remote",
      order: 1,
    },
    {
      _id: "mock-timeline-2",
      type: "education",
      title: "B.Tech in Computer Science",
      organization: "Gujarat Technological University",
      duration: "2021 - 2025",
      description:
        "Studied software engineering, web technologies, data structures, and applied full-stack development in project-led coursework.",
      location: "Ahmedabad, India",
      order: 2,
    },
    {
      _id: "mock-timeline-3",
      type: "achievement",
      title: "Top 5 Finalist - Campus Product Hackathon",
      organization: "Innovation Cell",
      duration: "2025",
      description:
        "Led the frontend and product storytelling for a hiring-assistant platform prototype that reached the finals among 70+ teams.",
      location: "Ahmedabad",
      order: 3,
    },
  ],
  testimonials: [
    {
      _id: "mock-testimonial-1",
      name: "Riya Shah",
      role: "Product Manager",
      company: "PixelForge Studio",
      quote:
        "Aarav consistently translated rough product ideas into polished interfaces and dependable backend flows. He is fast, thoughtful, and easy to collaborate with.",
      avatarUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
      rating: 5,
    },
    {
      _id: "mock-testimonial-2",
      name: "Karan Patel",
      role: "Founder",
      company: "LaunchSprint",
      quote:
        "What stood out most was the balance of design polish and engineering discipline. The dashboard he built felt premium from day one.",
      avatarUrl:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
      rating: 5,
    },
  ],
  blogPosts: [
    {
      _id: "mock-blog-1",
      title: "How I structure MERN dashboards for fast iteration",
      slug: "mern-dashboard-structure",
      excerpt:
        "A practical look at component boundaries, API layering, and admin UX decisions that keep full-stack dashboards maintainable.",
      coverImage:
        "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=1200&q=80",
      category: "Engineering",
      readTime: "6 min read",
      publishedAt: "March 2026",
      articleUrl: "https://medium.com/@aaravmehta/mern-dashboard-structure",
    },
    {
      _id: "mock-blog-2",
      title: "Design choices that make developer portfolios feel premium",
      slug: "premium-developer-portfolio-design",
      excerpt:
        "From spacing systems to narrative hierarchy, these are the UI details that make a portfolio feel like product work instead of a template.",
      coverImage:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
      category: "Design",
      readTime: "4 min read",
      publishedAt: "February 2026",
      articleUrl: "https://dev.to/aaravmehta/premium-developer-portfolio-design",
    },
  ],
  projectCategories: ["All", "SaaS", "Portfolio", "E-Commerce"],
};
