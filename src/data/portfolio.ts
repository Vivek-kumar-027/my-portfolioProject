export interface Project {
  title: string
  summary: string
  problem: string
  techStack: string[]
  repoUrl: string | null
  liveUrl: string | null
  demoUrl: string | null
}

export const profile = {
  name: 'Vivek Kumar',
  initials: 'VK',
  role: 'Data Analyst / Business Analyst / MIS Executive',
  headline: 'Data Analyst | SQL • Python • Power BI • Business Insights • EDA • ETL',
  introduction:
    "I have hands-on knowledge of SQL, Python, Advanced Excel, and Power BI, along with Generative AI. I have worked on practical data analytics projects involving data cleaning, EDA, and dashboard development. I'm a quick learner looking for an opportunity to apply my skills, gain industry experience, and grow professionally.",
  email: 'vivekkumar62041812@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vivek-kumar-263636235/',
  github: 'https://github.com/Vivek-kumar-027',
  resumeUrl: '/assets/resume.pdf',
}

export const skillGroups = [
  {
    title: 'Analytics',
    items: ['Data cleaning', 'Exploratory analysis', 'Business analysis', 'Data storytelling'],
  },
  {
    title: 'Programming',
    items: ['Python', 'SQL'],
  },
  {
    title: 'BI & Reporting',
    items: ['Power BI', 'Excel', 'Dashboard design', 'KPI reporting'],
  },
  {
    title: 'Databases',
    items: ['Relational databases', 'SQL queries', 'Data modelling'],
  },
  {
    title: 'AI / Tools',
    items: ['AI-assisted analysis', 'Prompt-driven workflows', 'Git', 'GitHub'],
  },
]

export const projects: Project[] = [
  {
    title: 'Olist E-commerce Analytics',
    summary:
      'Exploring order, customer, product, seller, payment and review data to understand e-commerce performance.',
    problem:
      'Understand how orders, delivery activity, customer behaviour and product categories contribute to e-commerce performance.',
    techStack: ['SQL', 'Python', 'Power BI'],
    repoUrl: null,
    liveUrl: null,
    demoUrl: null,
  },
  {
    title: 'Customer Shopping Behaviour',
    summary:
      'Analyzed 3,900 customer transactions to identify loyalty, purchase patterns, revenue contribution, and category-level business insights.',
    problem:
      'Identify factors that influence repeat purchases, customer loyalty, and buying decisions across customer segments and product categories.',
    techStack: ['Python', 'Pandas', 'SQL', 'MySQL', 'Power BI'],
    repoUrl: 'https://github.com/Vivek-kumar-027/customer-trends-data-analysis-SQL-Python-PowerBI',
    liveUrl: null,
    demoUrl: null,
  },
  {
    title: 'Blinkit Enterprise Analytics',
    summary:
      'A simulated enterprise analytics case for defining requirements, KPIs and reporting views.',
    problem:
      'Define a reporting model for operational and sales performance using clearly labelled simulated assumptions.',
    techStack: ['Excel', 'SQL', 'Power BI'],
    repoUrl: null,
    liveUrl: null,
    demoUrl: null,
  },
  {
    title: 'CampusResolve – Full-Stack Grievance Redressal Platform',
    summary:
      'A web-based grievance management platform with department routing, ticket tracking, dashboards, and feedback.',
    problem:
      'Manual grievance handling lacks transparency and makes ticket tracking, department coordination, and resolution monitoring difficult.',
    techStack: ['MongoDB', 'Express', 'React', 'Node.js'],
    repoUrl: null,
    liveUrl: 'https://campus-resolve-krt0.onrender.com/',
    demoUrl: null,
  },
]

export const education = [
  {
    period: '2023 – 2026',
    title: 'Bachelor of Computer Applications (BCA)',
    place: 'completed in 2026 with CGPA of 7.48',
  },
]
