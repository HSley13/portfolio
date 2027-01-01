// Static UI chrome strings (nav labels, headings, button text, messages) for
// every locale. Content that comes from portfolio.js / projects.json lives in
// ./portfolioData and ./projectsData instead — this file is only for text
// that isn't part of that data.

const en = {
  nav: {
    about: "About",
    projects: "Projects",
    achievements: "Achievements",
    education: "Education",
    contact: "Contact",
    resume: "Résumé",
  },
  home: {
    viewProjects: "View my projects",
    viewResume: "View résumé",
    statProjects: "Projects shipped",
    statHonors: "Awards & competition wins",
    statLanguages: "Spoken languages",
    featuredEyebrow: "Selected work",
    featuredTitle: "Featured projects",
    allProjects: "All projects",
    skillsEyebrow: "Expertise",
    skillsTitle: "What I work with",
    ctaTitle: "Let's build something together",
    ctaText:
      "Open to software engineering roles, internships and collaborations.",
    ctaButton: "Get in touch",
  },
  education: {
    eyebrow: "Background",
    heading: "Education",
    subheading:
      "Academic background in computer science, plus the languages I work and study in.",
    degrees: "Degrees",
    languages: "Languages",
    visitWebsite: "Visit Website",
  },
  achievements: {
    viewCertificate: "View certificate",
  },
  contact: {
    eyebrow: "Get in touch",
    email: "Email",
    location: "Location",
    resumeTitle: "Résumé",
    resumeText: "A one-page summary of my education, projects and skills.",
    seeMyResume: "View résumé",
  },
  projects: {
    eyebrow: "Portfolio",
    moreProjects: "More on GitHub",
    createdOn: "Created on {date}",
  },
  projectDetail: {
    backToProjects: "← Back to Projects",
    whyItMatters: "Why It Matters",
    keyFeatures: "Key Features & Contributions",
    howItWorks: "How It Works",
    gallery: "Screenshots & Diagrams",
    closeImage: "Close image",
    previousImage: "Previous image",
    nextImage: "Next image",
    viewOnGithub: "View on GitHub",
    notFound: "Project not found",
    backToProjectsButton: "Back to Projects",
  },
  resume: {
    downloadResume: "📄 Download Resume",
    version: "Résumé language",
    loading: "Loading resume...",
    failedToLoad: "Failed to load resume. Please try again later.",
    tryAgain: "Try Again",
    previous: "← Previous",
    next: "Next →",
    pageOf: "Page {current} of {total}",
  },
  error404: {
    woops: "Woops",
    code: "404",
    message: "The requested page is unavailable at the moment!",
    goHome: "Go Home",
  },
  footer: {
    copyright: "© {year} {name}. All rights reserved.",
  },
};

const zhTW = {
  nav: {
    about: "關於我",
    projects: "專案",
    achievements: "成就",
    education: "學歷",
    contact: "聯絡",
    resume: "履歷",
  },
  home: {
    viewProjects: "查看我的專案",
    viewResume: "查看履歷",
    statProjects: "已完成專案",
    statHonors: "獎項與競賽獲獎",
    statLanguages: "使用語言",
    featuredEyebrow: "精選作品",
    featuredTitle: "精選專案",
    allProjects: "所有專案",
    skillsEyebrow: "專長",
    skillsTitle: "技術領域",
    ctaTitle: "一起打造些什麼吧",
    ctaText: "歡迎軟體工程職缺、實習與合作機會。",
    ctaButton: "與我聯絡",
  },
  education: {
    eyebrow: "背景",
    heading: "學歷",
    subheading: "資訊工程的學術背景，以及我工作與學習所使用的語言。",
    degrees: "學位",
    languages: "語言能力",
    visitWebsite: "造訪網站",
  },
  achievements: {
    viewCertificate: "查看證書",
  },
  contact: {
    eyebrow: "保持聯繫",
    email: "電子郵件",
    location: "所在地",
    resumeTitle: "履歷",
    resumeText: "一頁式整理我的學歷、專案與技能。",
    seeMyResume: "查看履歷",
  },
  projects: {
    eyebrow: "作品集",
    moreProjects: "更多專案",
    createdOn: "建立於 {date}",
  },
  projectDetail: {
    backToProjects: "← 返回專案列表",
    whyItMatters: "為何重要",
    keyFeatures: "重點功能與貢獻",
    howItWorks: "運作原理",
    gallery: "畫面與圖解",
    closeImage: "關閉圖片",
    previousImage: "上一張",
    nextImage: "下一張",
    viewOnGithub: "在 GitHub 上查看",
    notFound: "找不到此專案",
    backToProjectsButton: "返回專案列表",
  },
  resume: {
    downloadResume: "📄 下載履歷",
    version: "履歷語言",
    loading: "履歷載入中...",
    failedToLoad: "履歷載入失敗，請稍後再試。",
    tryAgain: "重試",
    previous: "← 上一頁",
    next: "下一頁 →",
    pageOf: "第 {current} 頁，共 {total} 頁",
  },
  error404: {
    woops: "糟糕",
    code: "404",
    message: "您要查看的頁面目前無法使用！",
    goHome: "回首頁",
  },
  footer: {
    copyright: "© {year} {name}。保留所有權利。",
  },
};

const es = {
  nav: {
    about: "Sobre mí",
    projects: "Proyectos",
    achievements: "Logros",
    education: "Educación",
    contact: "Contacto",
    resume: "Currículum",
  },
  home: {
    viewProjects: "Ver mis proyectos",
    viewResume: "Ver currículum",
    statProjects: "Proyectos entregados",
    statHonors: "Premios y competencias ganadas",
    statLanguages: "Idiomas",
    featuredEyebrow: "Trabajo seleccionado",
    featuredTitle: "Proyectos destacados",
    allProjects: "Todos los proyectos",
    skillsEyebrow: "Especialidades",
    skillsTitle: "Con qué trabajo",
    ctaTitle: "Construyamos algo juntos",
    ctaText:
      "Abierto a puestos de ingeniería de software, prácticas y colaboraciones.",
    ctaButton: "Contáctame",
  },
  education: {
    eyebrow: "Trayectoria",
    heading: "Educación",
    subheading:
      "Formación académica en ciencias de la computación y los idiomas en los que trabajo y estudio.",
    degrees: "Títulos",
    languages: "Idiomas",
    visitWebsite: "Visitar Sitio Web",
  },
  achievements: {
    viewCertificate: "Ver certificado",
  },
  contact: {
    eyebrow: "Hablemos",
    email: "Correo",
    location: "Ubicación",
    resumeTitle: "Currículum",
    resumeText:
      "Un resumen de una página de mi formación, proyectos y habilidades.",
    seeMyResume: "Ver currículum",
  },
  projects: {
    eyebrow: "Portafolio",
    moreProjects: "Más Proyectos",
    createdOn: "Creado el {date}",
  },
  projectDetail: {
    backToProjects: "← Volver a Proyectos",
    whyItMatters: "Por Qué Importa",
    keyFeatures: "Funciones Clave y Contribuciones",
    howItWorks: "Cómo Funciona",
    gallery: "Capturas y Diagramas",
    closeImage: "Cerrar imagen",
    previousImage: "Imagen anterior",
    nextImage: "Imagen siguiente",
    viewOnGithub: "Ver en GitHub",
    notFound: "Proyecto no encontrado",
    backToProjectsButton: "Volver a Proyectos",
  },
  resume: {
    downloadResume: "📄 Descargar Currículum",
    version: "Idioma del currículum",
    loading: "Cargando currículum...",
    failedToLoad:
      "No se pudo cargar el currículum. Inténtalo de nuevo más tarde.",
    tryAgain: "Reintentar",
    previous: "← Anterior",
    next: "Siguiente →",
    pageOf: "Página {current} de {total}",
  },
  error404: {
    woops: "Ups",
    code: "404",
    message: "¡La página solicitada no está disponible en este momento!",
    goHome: "Ir al Inicio",
  },
  footer: {
    copyright: "© {year} {name}. Todos los derechos reservados.",
  },
};

export const uiStrings = { en, "zh-TW": zhTW, es };
