export const portfolioData = {
  personal: {
    name: "SATHWIK NARAYANAN",
    firstName: "SATHWIK",
    lastName: "NARAYANAN",
    monogram: "SN",
    domain: "AI / DATA / SYSTEMS",
    tagline: "Building intelligent systems with data, AI and engineering.",
    subTagline:
      "B.Tech Artificial Intelligence and Data Science student with hands-on experience in data analytics, machine learning and data visualization.",
    editorialQuote: "Turning data into systems, systems into insight.",
    aboutQuote: "Curious about what intelligent systems can do with the right data.",
    aboutBio:
      "Sathwik is a B.Tech Artificial Intelligence and Data Science student with hands-on experience in data analytics, machine learning, and data visualization. Driven by disciplined problem-solving, his background spans analytical internships, applied academic research, and deep-dive predictive systems.",
    location: "Coimbatore, Tamil Nadu, India",
    email: "sathwikn1922@gmail.com",
    phone: "+91 9344585897",
    resumePath: "/resume.pdf",
    copyrightYear: 2026,
  },

  social: {
    linkedin: "https://linkedin.com/in/sathwik-narayanan-9bb878326",
    github: "https://github.com/Sathwik1922",
    emailMailto: "mailto:sathwikn1922@gmail.com",
    phoneTel: "tel:+919344585897",
  },

  stats: [
    { value: "7.50", label: "CGPA", context: "Academic Performance" },
    { value: "2027", label: "GRADUATION", context: "Expected Year" },
    { value: "3", label: "FEATURED PROJECTS", context: "Systems & AI" },
    { value: "2", label: "INTERNSHIPS", context: "Data & Systems" },
  ],

  skillsByCategory: [
    {
      category: "PROGRAMMING",
      items: ["Python", "Java"],
      description: "Core languages for algorithmic foundations & backend logic",
    },
    {
      category: "DATA SCIENCE",
      items: ["Machine Learning", "Pandas", "NumPy", "Scikit-learn"],
      description: "Data manipulation, statistical modeling, and ML pipelines",
    },
    {
      category: "ANALYTICS",
      items: ["Power BI", "MySQL"],
      description: "Relational database querying and enterprise BI reporting",
    },
    {
      category: "TOOLS",
      items: ["Git", "GitHub"],
      description: "Version control, collaborative workflows, and code hosting",
    },
  ],

  allSkills: [
    "Python",
    "Java",
    "Machine Learning",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Power BI",
    "MySQL",
    "Git",
    "GitHub",
  ],

  projects: [
    {
      id: "01",
      title: "DENOISE",
      subtitle: "AIOps Alert Deduplication Service",
      highlight: "FLAGSHIP AI SYSTEM",
      description:
        "An AI-powered real-time alert deduplication system designed to reduce on-call alert noise by grouping semantically related incidents.",
      concepts: [
        "Vector Embedding Cosine Similarity",
        "Dynamic Regex Scrubbing",
        "LLM-driven Root Cause Labeling Agent",
      ],
      pipeline: [
        { label: "RAW ALERTS", desc: "Ingesting heterogeneous telemetry & error streams" },
        { label: "REGEX SCRUBBING", desc: "Dynamic stripping of timestamps, GUIDs & variable IDs" },
        { label: "VECTOR EMBEDDINGS", desc: "High-dimensional contextual vector transformation" },
        { label: "COSINE SIMILARITY", desc: "High-speed angular distance calculation" },
        { label: "RELATED INCIDENT GROUPING", desc: "Clustering co-occurring anomalous events" },
        { label: "ROOT CAUSE LABELING", desc: "Automated synthesis of underlying incident root cause" },
      ],
    },
    {
      id: "02",
      title: "INTELLIGENCE BASED POLLUTION FREE MISSION",
      shortName: "IBPFM",
      subtitle: "Environmental Chatbot & Public Civic Reporting System",
      highlight: "SECOND PRIZE — SPARK-ATHON",
      awardContext: "Intra-College Hackathon Competition",
      description:
        "An AI-powered environmental chatbot and reporting system designed to collect public data about garbage clearance needs and orchestrate civic resolution workflows.",
      features: [
        "AI Chatbot Interface for Citizen Reports",
        "Civic Incident Location Triangulation",
        "Public Environmental Telemetry Aggregation",
        "Intelligent Dispatch & Clearance Workflow",
      ],
    },
    {
      id: "03",
      title: "DATA VISUALIZATION",
      shortName: "POWER BI ANALYTICS",
      subtitle: "Marketing & Sales Intelligence Suite",
      highlight: "ENTERPRISE BI",
      description:
        "Processed and visualized marketing and sales data using Power BI to derive actionable business insights and strategic commercial recommendations.",
      features: [
        "End-to-End Exploratory Data Analysis (EDA)",
        "Interactive Power BI Executive Dashboards",
        "Multi-channel Marketing Funnel Attribution",
        "Sales Velocity & Regional Trend Breakdown",
        "Data-driven Actionable Business Insights",
      ],
    },
  ],

  experience: [
    {
      id: "01",
      period: "Jun 2025 – Jul 2025",
      year: "2025",
      company: "NANDHA INFOTECH",
      role: "Data Analytics Intern",
      location: "Coimbatore, Tamil Nadu",
      domain: "Data Analytics & Machine Learning",
      highlights: [
        "Conducted thorough Exploratory Data Analysis (EDA) on structured enterprise datasets.",
        "Identified underlying trends, seasonal patterns, and actionable business intelligence.",
        "Formulated predictive analytics workflows leveraging regression models, decision trees, and clustering techniques.",
        "Engineered predictive models for price forecasting and market estimations.",
        "Implemented YOLOv5-based computer vision architecture for target image recognition.",
      ],
      skillsUsed: ["Python", "Machine Learning", "EDA", "Regression", "Clustering", "YOLOv5"],
    },
    {
      id: "02",
      period: "Jun 2023 – Sep 2023",
      year: "2023",
      company: "SPIRE COMPUTERS",
      role: "Computer and Laptop Service Assistant",
      location: "Coimbatore, Tamil Nadu",
      domain: "Hardware Diagnostics & Operating Systems",
      highlights: [
        "Diagnosed and resolved critical hardware failures across desktop workstations and laptops.",
        "Identified software incompatibilities, registry faults, and driver anomalies.",
        "Executed systematic laptop and desktop troubleshooting, component upgrades, and preventive maintenance.",
        "Performed operating system installations, system recovery, and secure environment setup.",
        "Interacted directly with clients to translate technical issues into clear diagnostic steps.",
      ],
      skillsUsed: ["Hardware Diagnostics", "OS Configuration", "System Troubleshooting", "Client Support"],
    },
  ],

  careerProgression: [
    {
      year: "2023",
      milestone: "SPIRE COMPUTERS",
      subtitle: "Systems & Support",
      desc: "Foundational hardware architecture, diagnostic troubleshooting, OS internals",
    },
    {
      year: "2025",
      milestone: "NANDHA INFOTECH",
      subtitle: "Data Analytics",
      desc: "Exploratory analytics, ML regression, clustering, YOLOv5 vision pipeline",
    },
    {
      year: "NOW",
      milestone: "AI / DATA / ENGINEERING",
      subtitle: "Systems Architecture",
      desc: "Building real-time AIOps, predictive algorithms, and intelligent pipelines",
    },
  ],

  recognition: [
    {
      type: "PATENT",
      badge: "INTELLECTUAL PROPERTY",
      isPrimary: true,
      title: "AI-Optimized Equitable Budget Allocation (AI-EBA) for Reducing Income Inequality in India",
      summary:
        "Engineered an artificial intelligence optimization framework designed to compute equitable macroeconomic budget distribution models to target systemic income disparity.",
      tags: ["AI Optimization", "Macroeconomics", "Equitable Systems", "Algorithmic Policy"],
    },
    {
      type: "IEEE CONFERENCE",
      badge: "RESEARCH PAPER",
      isPrimary: false,
      title: "AI-Powered Predictive Model for Lung Disease Detection using Chest X-Rays",
      subtitle: "Paper Presentation — IEEE Conference",
      summary:
        "Formulated and presented research exploring predictive convolutional models applied to chest radiography for assisted diagnostic screening.",
      tags: ["Computer Vision", "Predictive Modeling", "IEEE", "Medical Imaging"],
    },
    {
      type: "HACKATHON",
      badge: "SIH 2025",
      isPrimary: false,
      title: "AI-Based Rockfall Prediction and Alert System for Open-Pit Mines",
      subtitle: "Internal Hackathon — Smart India Hackathon (SIH 2025)",
      summary:
        "Developed a predictive hazard detection and early alert telemetry system for geotechnical risk mitigation in active open-pit mining environments.",
      tags: ["Predictive Telemetry", "Hazard Prevention", "SIH 2025", "Geotechnical AI"],
    },
  ],

  certifications: [
    {
      title: "Cloud Computing",
      issuer: "NPTEL",
      badge: "ELITE",
      description: "Distributed architectures, virtualization, cloud infrastructure & resource scheduling.",
    },
    {
      title: "Explore Machine Learning Using Python",
      issuer: "Infosys Springboard",
      badge: "CERTIFIED",
      description: "Applied supervised & unsupervised learning, model evaluation, and Python data pipelines.",
    },
    {
      title: "Introduction to NLP",
      issuer: "Infosys Springboard",
      badge: "CERTIFIED",
      description: "Text processing, semantic embeddings, sequence modeling, and language representations.",
    },
  ],

  education: [
    {
      period: "2023 — 2027",
      startYear: "2023",
      endYear: "2027",
      degree: "B.Tech in Artificial Intelligence and Data Science",
      institution: "V.S.B College of Engineering",
      score: "CGPA: 7.50",
      status: "EXPECTED GRADUATION 2027",
      details: "Comprehensive coursework in Machine Learning, Deep Learning, Algorithms, Data Analytics & Database Systems.",
    },
    {
      period: "2023",
      startYear: "2021",
      endYear: "2023",
      degree: "Senior Secondary (Class XII)",
      institution: "Amrita Vidyalayam, Coimbatore",
      score: "71.2%",
      status: "COMPLETED 2023",
      details: "Rigorous focus on Mathematics, Physics, Chemistry, and Computer Science fundamentals.",
    },
  ],

  dataPhilosophy: [
    { step: "01", name: "DATA", desc: "Raw signal extraction & structured ingestion from diverse inputs" },
    { step: "02", name: "EXPLORE", desc: "Statistical distribution analysis, outlier scrubbing & correlation discovery" },
    { step: "03", name: "MODEL", desc: "Algorithmic hypothesis testing, vector representations & predictive synthesis" },
    { step: "04", name: "VISUALIZE", desc: "Interactive telemetry mapping, intuitive representations & BI interfaces" },
    { step: "05", name: "INSIGHT", desc: "Actionable decision-making intelligence and resilient operational impact" },
  ],
};
