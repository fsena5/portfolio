const portfolioData = {
  personal: {
    name: "Sena Fekadu",
    title: "Full-Stack Developer | Cybersecurity Enthusiast",
    tagline:
      "I build responsive web applications with the MERN stack and bring security-focused thinking to modern software development.",
    email: "senaffekadu@gmail.com",
    phone: "0954418828",
    github: "https://github.com/fsena5",
    location: "Ethiopia",
  },

  about: {
    summary:
      "Motivated Computer Science student graduating in 2026 with hands-on experience in full-stack web development using the MERN stack. Skilled in building scalable web applications, integrating frontend and backend systems, and applying cybersecurity fundamentals to real-world problems.",
    education: "BSc in Computer Science, Jimma University",
    graduation: "Expected Graduation: 2026",
    gpa: "GPA: 3.3",
  },

  skills: {
    frontend: ["React.js", "HTML", "CSS", "Bootstrap"],
    backend: ["Node.js", "Express.js"],
    database: ["MongoDB"],
    languages: ["JavaScript", "Java", "C++"],
    tools: ["Git", "GitHub", "VS Code", "VMware", "Burp Suite"],
    os: ["Windows", "Linux (Kali Linux)"],
  },

  projects: [
    {
      title: "Travel List Website",
      stack: ["React.js"],
      description:
        "A dynamic web app for managing travel packing lists with real-time item updates and clean state-driven interactions.",
    },
    {
      title: "Penny Juice Website",
      stack: ["HTML", "CSS", "Bootstrap"],
      description:
        "A responsive product advertisement website focused on modern UI/UX, mobile-friendly design, and clean layout structure.",
    },
    {
      title: "Restaurant Website",
      stack: ["React.js"],
      description:
        "A modern restaurant website with reusable components, interactive UI features, and strong responsiveness.",
    },
    {
      title: "E-commerce Website",
      stack: ["React.js"],
      description:
        "A frontend e-commerce interface with product listing components, responsive design, and usability-focused structure.",
    },
  ],

  experience: [
    {
      role: "Frontend Developer Intern",
      company: "EagleLion Company",
      type: "Remote",
      points: [
        "Built and improved UI components using React.js.",
        "Collaborated with backend developers for API integration.",
        "Contributed to the development of an e-commerce platform.",
      ],
    },
    {
      role: "Cybersecurity Intern",
      company: "INSA",
      type: "On-site",
      points: [
        "Performed security testing using DVWA to understand real-world attack scenarios.",
        "Conducted penetration testing on live web applications, including institutional systems.",
        "Identified vulnerabilities such as SQL Injection, XSS, and authentication weaknesses.",
        "Used Burp Suite and related tools to assess security risks.",
      ],
    },
  ],

  achievements: [
    {
      title: "3rd Place - Capture The Flag (CTF) Competition",
      description:
        "Achieved 3rd place in a national-level cybersecurity competition held at Jimma University by solving practical security challenges involving web vulnerabilities and system exploitation.",
    },
  ],
};

export default portfolioData;
