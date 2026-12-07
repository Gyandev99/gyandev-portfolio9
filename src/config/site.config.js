export const siteConfig = {
  activeTheme: "blackGoldPro",
  activeFont: "poppins",

  fonts: {
    poppins: { label: "Poppins", family: "var(--font-poppins), sans-serif" },
    montserrat: { label: "Montserrat", family: "var(--font-montserrat), sans-serif" },
    orbitron: { label: "Orbitron", family: "var(--font-orbitron), sans-serif" },
    raleway: { label: "Raleway", family: "var(--font-raleway), sans-serif" },
    roboto: { label: "Roboto", family: "var(--font-roboto), sans-serif" },
  },

  themes: {
    blackGoldPro: {
      name: "Black & Gold Pro",
      swatch: "#fbbf24",
      bg: "#070709",
      cardBg: "rgba(18, 18, 22, 0.86)",
      primary: "#fbbf24",
      secondary: "#d97706",
      pyramidColor: "#f8fafc",
      gridColor: "#292212",
      glowRgb: "251, 191, 36",
    },
    cyberCyan: {
      name: "Cyber Cyan Studio",
      swatch: "#38bdf8",
      bg: "#050914",
      cardBg: "rgba(12, 20, 36, 0.86)",
      primary: "#38bdf8",
      secondary: "#0284c7",
      pyramidColor: "#e0f2fe",
      gridColor: "#11243e",
      glowRgb: "56, 189, 248",
    },
    emeraldMatrix: {
      name: "Emerald Tech Pro",
      swatch: "#10b981",
      bg: "#040d0a",
      cardBg: "rgba(10, 26, 20, 0.86)",
      primary: "#10b981",
      secondary: "#059669",
      pyramidColor: "#d1fae5",
      gridColor: "#0f2e24",
      glowRgb: "16, 185, 129",
    },
    royalPurple: {
      name: "Violet Nebula Pro",
      swatch: "#a855f7",
      bg: "#080512",
      cardBg: "rgba(20, 14, 36, 0.86)",
      primary: "#a855f7",
      secondary: "#7e22ce",
      pyramidColor: "#f3e8ff",
      gridColor: "#24143d",
      glowRgb: "168, 85, 247",
    },
    crimsonSolar: {
      name: "Solar Orange",
      swatch: "#f97316",
      bg: "#0c0705",
      cardBg: "rgba(28, 16, 12, 0.86)",
      primary: "#f97316",
      secondary: "#ea580c",
      pyramidColor: "#ffedd5",
      gridColor: "#331a10",
      glowRgb: "249, 115, 22",
    },
    arcticSilver: {
      name: "Platinum Silver",
      swatch: "#e2e8f0",
      bg: "#090a0d",
      cardBg: "rgba(22, 24, 30, 0.86)",
      primary: "#e2e8f0",
      secondary: "#94a3b8",
      pyramidColor: "#ffffff",
      gridColor: "#1e222b",
      glowRgb: "226, 232, 240",
    },
  },

  profile: {
    brandName: "GyanDev",
    initials: "Gy",
    roleBadge: "FULL-STACK • ANDROID • AI AUTOMATION",
    headline: "Building High-Impact Web, Mobile & AI Products",
    subHeadline:
      "CS Engineer specializing in Next.js full-stack architectures, native Android security apps, and intelligent AI workflow automation.",
    availability: "Available for Software Roles & Custom Builds",
    whatsappNumber: "+919217201959",
    email: "aajtech21@gmail.com",
    githubUrl: "https://github.com/Gyandev99",
    linkedinUrl: "https://www.linkedin.com/in/gyandev99",
  },

  // Strictly 4 Unified Camera Zones (Matches Top Bar & Bottom Dock)
  stations: [
    {
      id: "home",
      label: "01. Home",
      camPos: [-1.4, 1.45, 7.6],
      target: [0.85, 0.75, 0],
    },
    {
      id: "skills",
      label: "02. Skills & Milestones",
      camPos: [-15.2, 2.0, 4.6],
      target: [-14.8, 1.05, -3],
    },
    {
      id: "projects",
      label: "03. 3D Projects",
      camPos: [0, 1.85, -14.2],
      target: [0, 1.1, -21],
    },
    {
      id: "contact",
      label: "04. Hire / Contact",
      camPos: [12.6, 1.65, 3.8],
      target: [13.8, 0.9, -4],
    },
  ],

  // Price-Free Services & Scope Options
  services: [
    {
      id: "web",
      title: "Full-Stack Web App",
      subtitle: "Next.js, Node.js & Cloud DB",
      icon: "box",
    },
    {
      id: "app",
      title: "Android Mobile App",
      subtitle: "Native Kotlin/Java & Security",
      icon: "android",
    },
    {
      id: "ai",
      title: "AI Automation Agent",
      subtitle: "Gemini API, Vision & Bots",
      icon: "bot",
    },
    {
      id: "role",
      title: "Full-Time / Freelance Role",
      subtitle: "SDE, Full-Stack or Android",
      icon: "screen",
    },
  ],

  skillsList: [
    "Next.js / React",
    "Node.js & Express",
    "MongoDB & Mongoose",
    "Android Studio (Kotlin)",
    "Three.js / WebGL",
    "Gemini API & OpenCV",
    "Git & GitHub CI/CD",
    "REST APIs & Auth",
    "Ai AutoMation"
  ],

  achievements: [
    {
      title: "StrictLock App",
      metric: "Android Security",
      desc: "Biometric + Dialpad Secret Unlock, App Disguise & Focus Mode",
    },
    {
      title: "VisionTrack AI",
      metric: "Face Attendance",
      desc: "Real-Time Camera Detection to Automated Excel Logging",
    },
    {
      title: "Wanderlust Cloud",
      metric: "Full-Stack Platform",
      desc: "Express.js, MongoDB Atlas & MVC Architecture",
    },
    {
      title: "3D Spatial Portfolio",
      metric: "Interactive WebGL",
      desc: "GPU-Accelerated Three.js & Next.js Showcase",
    },
  ],
};