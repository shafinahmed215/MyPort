// ─── Hero ────────────────────────────────────────────────────────────────────
export const heroData = {
  name: "Shafin Ahamed",
  roles: [
    "Aspiring Data Scientist",
    "Machine Learning Engineer",
    "Full-Stack Developer",
  ],
  tagline:
    "4th Year CSE Student @ East West University — building research-grounded, deployable ML solutions.",
  location: "Narayanganj, Dhaka, Bangladesh",
};

// ─── About ───────────────────────────────────────────────────────────────────
export const aboutData = {
  bio: [
    "I'm a final-year Computer Science & Engineering student at East West University, Bangladesh, majoring in Data Science. I work at the intersection of machine learning, computer vision, and full-stack development — with a focus on building solutions that are both research-grounded and practically deployable.",
    "My current capstone research applies EfficientNet-B3 to cross-sectional leaf age classification of medicinal plants (Mint, Neem, Tulsi) — combining phytochemical analysis with deep learning to address a real gap in Bangladesh's agricultural and pharmaceutical landscape.",
    "On the engineering side, I've built full-stack web applications using the MERN stack, integrating authentication, cloud storage, and local payment gateways (bKash). I enjoy bridging the gap between data science concepts and production-ready software.",
  ],
  statusBadge:
    "Open to research collaborations, internships & entry-level ML/Data Science/SWE roles",
};

// ─── Research & Publications ─────────────────────────────────────────────────
export const researchData = [
  {
    id: 1,
    title: "Cross-Sectional Leaf Age Classification of Medicinal Plants",
    tag: "Capstone Research · In Progress",
    plants: [
      "Mint (Mentha arvensis)",
      "Neem (Azadirachta indica)",
      "Tulsi (Ocimum sanctum)",
    ],
    description:
      "A computer vision approach using EfficientNet-B3 to classify leaf age stages of medicinal plants, combined with phytochemical analysis. Establishes a field protocol for data collection (apex location, node counting, morphological trait verification) and addresses a research gap in Bangladesh's agricultural and pharmaceutical landscape.",
    techStack: [
      "EfficientNet-B3",
      "PyTorch",
      "Computer Vision",
      "Image Classification",
    ],
    status: "in-progress",
    progress: 70,
  },
];

// ─── Experience & Education Timeline ─────────────────────────────────────────
export const timelineData = [
  {
    id: 1,
    year: "2023 – 2027",
    title: "Bachelor of Engineering (BE), Computer Engineering",
    subtitle: "East West University, Bangladesh",
    description:
      "Majoring in Data Science. Studying advanced machine learning, computer vision, and software engineering.",
    type: "education",
  },
  {
    id: 2,
    year: "Present",
    title: "Capstone Research Team Lead",
    subtitle: "Medicinal Plant Leaf-Age Detection",
    description:
      "Leading a 4-person research team on medicinal plant leaf-age detection using EfficientNet-B3, combined with phytochemical analysis.",
    type: "research",
  },
  {
    id: 3,
    year: "Present",
    title: 'Building "Thread & Co."',
    subtitle: "Full-Stack MERN E-Commerce Platform",
    description:
      "Developing a full-stack e-commerce platform with authentication, cloud storage, and bKash payment integration.",
    type: "project",
  },
];

// ─── Skills & Tools ──────────────────────────────────────────────────────────
export const skillsData = [
  {
    category: "Machine Learning & Data Science",
    icon: "BrainCircuit",
    tags: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Computer Vision",
      "Data Analytics",
      "Data Mining",
    ],
  },
  {
    category: "Full-Stack Development",
    icon: "Code2",
    tags: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JavaScript",
      "Tailwind CSS",
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "Wrench",
    tags: ["SQL", "Git/GitHub", "Cloudinary", "Vercel", "Render"],
  },
];

// ─── Projects ────────────────────────────────────────────────────────────────
export const projectsData = [
  {
    id: 1,
    title: "Thread & Co.",
    description:
      "A full-stack MERN e-commerce platform with user authentication, Cloudinary image uploads, bKash payment integration, and admin dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS", "Cloudinary"],
    github: "https://github.com/shafinahmed215",
    demo: "#",
  },
  {
    id: 2,
    title: "Portfolio Website",
    description:
      "A modern, animated personal portfolio built with React, Tailwind CSS, and Framer Motion — featuring scroll-triggered animations and a data-driven architecture.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    github: "https://github.com/shafinahmed215/MyPort",
    demo: "#",
  },
  {
    id: 3,
    title: "Ustaad Application",
    description:
      "A complete MERN stack application built with MongoDB, Express, React, and Node.js. Focuses on full-stack web development and robust backend API integration.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
    github: "https://github.com/albrud199/Ustaad-Application-MERN-STACK.git",
    demo: "#",
  },
];

// ─── Contact / Social ────────────────────────────────────────────────────────
export const contactData = {
  heading: "Let's Connect",
  subtext:
    "Open to research collaborations, internships, and entry-level roles in ML, Data Science, or Software Development.",
  links: [
    {
      platform: "Email",
      url: "mailto:shafinahmed215@gmail.com",
      icon: "Mail",
      label: "shafinahmed215@gmail.com",
    },
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/in/shafin-ahamed-996873317",
      icon: "Linkedin",
      label: "Shafin Ahamed",
    },
    {
      platform: "GitHub",
      url: "https://github.com/shafinahmed215",
      icon: "Github",
      label: "shafinahmed215",
    },
    {
      platform: "Phone",
      url: "tel:+8801673429632",
      icon: "Phone",
      label: "+880 1673 429632",
    },
  ],
  footer: "© 2026 Shafin Ahamed. Built with React & Tailwind.",
};

// ─── Navigation ──────────────────────────────────────────────────────────────
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Research", href: "#research" },
  { label: "Experience", href: "#timeline" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
