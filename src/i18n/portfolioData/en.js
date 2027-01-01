// English portfolio content. This is the canonical structure every other
// locale file (zh-TW.js, es.js) must mirror key-for-key.

const seo = {
  title: "Sley HORTES' Portfolio",
  description:
    "Software Engineer who builds complete systems end to end, from distributed AI clusters and real-time robotics simulation to award-winning computer vision.",
  og: {
    title: "Sley HORTES Portfolio",
    type: "website",
    url: "https://hsley13.github.io/portfolio/",
  },
};

const greeting = {
  title: "Sley HORTES",
  role: "Software Engineer",
  logo_name: "SleyHortes",
  nickname: "",
  subTitle:
    "I build complete systems end to end, from a self-balancing AI cluster running live on a Raspberry Pi to a humanoid robot simulator with hand-derived physics. My gesture-recognition work, Maestro, won a Best Paper Award at ICKII 2026. I write C++, Go, TypeScript and Python, and I care about clean architecture and tests that actually catch things.",
  resumeLink: "",
  portfolio_repository: "https://github.com/HSley13/portfolio",
  githubProfile: "https://github.com/HSley13",
};

const socialMediaLinks = [
  {
    name: "Github",
    link: "https://github.com/HSley13",
    fontAwesomeIcon: "fa-github",
    backgroundColor: "#181717",
  },
  {
    name: "Gmail",
    link: "mailto:sleyhortes13@gmail.com",
    fontAwesomeIcon: "fa-google",
    backgroundColor: "#D14836",
  },
];

const skills = {
  data: [
    {
      title: "Systems & Backend",
      fileName: "DataScienceImg",
      skills: [
        "Architecting high-performance C++ backends and REST APIs with Drogon and Go",
        "Building local-first, concurrent systems: lock-free signal buses, rule engines, and POSIX-level filesystems via FUSE",
        "Designing clean, testable service architecture with an emphasis on maintainability",
      ],
      softwareSkills: [
        {
          skillName: "C++",
          fontAwesomeClassname: "simple-icons:cplusplus",
          style: { color: "#00599C" },
        },
        {
          skillName: "Go",
          fontAwesomeClassname: "simple-icons:go",
          style: { color: "#00ADD8" },
        },
        {
          skillName: "Python",
          fontAwesomeClassname: "ion-logo-python",
          style: { backgroundColor: "transparent", color: "#3776AB" },
        },
        {
          skillName: "SQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: { color: "#4169E1" },
        },
        {
          skillName: "Drogon",
          fontAwesomeClassname: "simple-icons:cplusplus",
          style: { color: "#00599C" },
        },
      ],
    },
    {
      title: "Full Stack Development",
      fileName: "FullStackImg",
      skills: [
        "Building responsive, production web front ends with React and TypeScript",
        "Developing cross-platform mobile applications with React Native (Expo)",
        "Creating application backends and APIs with Node.js and Flask",
      ],
      softwareSkills: [
        {
          skillName: "TypeScript",
          fontAwesomeClassname: "simple-icons:typescript",
          style: { color: "#3178C6" },
        },
        {
          skillName: "JavaScript",
          fontAwesomeClassname: "simple-icons:javascript",
          style: { backgroundColor: "#000000", color: "#F7DF1E" },
        },
        {
          skillName: "ReactJS",
          fontAwesomeClassname: "simple-icons:react",
          style: { color: "#61DAFB" },
        },
        {
          skillName: "React Native",
          fontAwesomeClassname: "simple-icons:react",
          style: { color: "#61DAFB" },
        },
        {
          skillName: "NodeJS",
          fontAwesomeClassname: "devicon-plain:nodejs-wordmark",
          style: { color: "#339933" },
        },
        {
          skillName: "Qt",
          fontAwesomeClassname: "simple-icons:qt",
          style: { color: "#41CD52" },
        },
        {
          skillName: "Flask",
          fontAwesomeClassname: "simple-icons:flask",
          style: { color: "#000000" },
        },
        {
          skillName: "R",
          fontAwesomeClassname: "simple-icons:r",
          style: { color: "#276DC3" },
        },
      ],
    },
    {
      title: "Cloud & Data",
      fileName: "CloudInfraImg",
      skills: [
        "Deploying and operating services across AWS, GCP, and Cloudflare",
        "Running fully automated CI/CD pipelines via GitHub Actions",
        "Working with relational and document databases at production scale",
      ],
      softwareSkills: [
        {
          skillName: "AWS",
          fontAwesomeClassname: "simple-icons:amazonaws",
          style: { color: "#FF9900" },
        },
        {
          skillName: "GCP",
          fontAwesomeClassname: "simple-icons:googlecloud",
          style: { color: "#4285F4" },
        },
        {
          skillName: "Cloudflare",
          fontAwesomeClassname: "simple-icons:cloudflare",
          style: { color: "#F38020" },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: { color: "#336791" },
        },
        {
          skillName: "MongoDB",
          fontAwesomeClassname: "simple-icons:mongodb",
          style: { color: "#47A248" },
        },
        {
          skillName: "Redis",
          fontAwesomeClassname: "simple-icons:redis",
          style: { color: "#DC382D" },
        },
        {
          skillName: "Docker",
          fontAwesomeClassname: "simple-icons:docker",
          style: { color: "#1488C6" },
        },
        {
          skillName: "Git",
          fontAwesomeClassname: "simple-icons:git",
          style: { color: "#F05032" },
        },
      ],
    },
  ],
};

const competitiveSites = {
  competitiveSites: [],
};

const degrees = {
  degrees: [
    {
      title: "National Dong Hwa University",
      subtitle: "B.S. in Computer Science and Information Engineering",
      alt_name: "National Dong Hwa University",
      duration: "Sep 2023 - Jun 2027",
      descriptions: [
        "Relevant coursework: R (Beginner & Intermediate), Big Data, C++, Data Structures, Algorithms, Image Processing, Machine Learning, Scalable Computing, Advanced Computer Vision, Introduction to Generative AI, Distributed Systems, Database Systems.",
      ],
      website_link: "https://web.ndhu.edu.tw/",
    },
    {
      title: "National Central University",
      subtitle: "Chinese Language in Chinese Language Center",
      alt_name: "National Central University",
      duration: "Sep 2022 - Aug 2023",
      descriptions: [
        "Studied Mandarin Chinese at the Chinese Language Center, Taoyuan, Taiwan.",
      ],
      website_link: "https://www.ncu.edu.tw/",
    },
  ],
};

const certifications = {
  certifications: [
    {
      title: "Best Conference Paper Award",
      subtitle: "ICKII 2026 · IEEE Tainan Section Sensors Council",
      logo_path: "ickii_best_paper_award.png",
      certificate_link: `${process.env.PUBLIC_URL}/certificates/ICKII_2026_Best_Conference_Paper_Award.pdf`,
      alt_name: "ICKII Best Paper Award",
      color_code: "#FFFFFF",
    },
    {
      title: "Undergraduate Project Excellence Award",
      subtitle: "National Dong Hwa University · CSIE",
      logo_path: "ndhu_excellence_award.png",
      certificate_link: `${process.env.PUBLIC_URL}/certificates/NDHU_CSIE_Excellence_Award.pdf`,
      alt_name: "NDHU Excellence Award",
      color_code: "#FFFFFF",
    },
  ],
};

const spokenLanguages = {
  languages: [
    { name: "French", level: "Native" },
    { name: "English", level: "Professional" },
    { name: "Spanish", level: "Intermediate" },
    { name: "Chinese", level: "Intermediate, B1" },
  ],
};

const experience = {
  title: "Experience",
  subtitle: "Awards and Competitions",
  description:
    "I build production systems spanning C++ backends, mobile apps, and deep learning pipelines. Alongside coursework, I compete in data science competitions.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Awards",
      work: true,
      experiences: [
        {
          title: "Undergraduate Project Excellent Award",
          company: "National Dong Hwa University",
          company_url: "https://web.ndhu.edu.tw/",
          duration: "May 2026",
          location: "Hualien, Taiwan",
          description:
            "Awarded for Maestro, a two-stream BiLSTM real-time gesture classification system for hands-free presentation control.",
          color: "#9b1578",
        },
      ],
    },
    {
      title: "Competitions",
      experiences: [
        {
          title: "1st Place, Big Data Competition",
          company: "National Dong Hwa University",
          company_url: "https://web.ndhu.edu.tw/",
          duration: "Dec 2025",
          location: "Hualien, Taiwan",
          description:
            "Classified Moodle engagement patterns using XGBoost. Extracted frequency-domain features via FFT and scalogram analysis. Built a Gemini-powered AI assistant for personalized student and instructor feedback.",
          color: "#0879bf",
        },
      ],
    },
  ],
};

const projectsHeader = {
  title: "Projects",
  description:
    "Production systems across C++ backends, mobile and web full-stack platforms, and deep learning pipelines, most built and shipped end to end.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "Publications",
  description: "Some of my published Articles, Blogs and Research.",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [],
};

const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "sley_hortes.png",
    description:
      "I am available by email and phone. I can help with C++, Go, TypeScript, Python, full-stack web, mobile, and machine learning projects.",
  },
  blogSection: {
    title: "",
    subtitle: "",
    link: "",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Address",
    subtitle: "Hualien, Taiwan",
    locality: "Hualien",
    country: "Taiwan",
    region: "Hualien County",
    postalCode: "",
    streetAddress: "",
    avatar_image_path: "address_image.svg",
  },
  phoneSection: {
    title: "Phone",
    subtitle: "+886 905 811 513",
  },
};

const portfolioData = {
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  spokenLanguages,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};

export default portfolioData;
