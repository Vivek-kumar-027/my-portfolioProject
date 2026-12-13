export type ProjectStatus = 'Completed' | 'In Progress'

export interface Project {
  title: string
  status: ProjectStatus
  summary: string
  problem: string
  work: string[]
  tools: string[]
  outcome: string
  repoUrl: string | null
  demoUrl: string | null
  dashboardImage?: string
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
    status: 'In Progress',
    summary:
      'Exploring order, customer, product, seller, payment and review data to understand e-commerce performance.',
    problem:
      'Understand how orders, delivery activity, customer behaviour and product categories contribute to e-commerce performance.',
    work: [
      'Working with multiple related e-commerce datasets',
      'Preparing a data model and analysing order activity',
      'Identifying candidate metrics for an interactive dashboard',
    ],
    tools: ['SQL', 'Python', 'Power BI'],
    outcome: 'Verified findings and dashboard evidence will be added after the analysis is complete.',
    repoUrl: null,
    demoUrl: null,
  },
  {
    title: 'Customer Shopping Behaviour',
    status: 'Completed',
   summary: `• Cleaned, validated, and transformed 3,900 transaction records (18 fields) using Pandas, fixing missing and inconsistent values to create a reporting-ready dataset.
• Segmented customers into New, Returning, and Loyal tiers using SQL; 80% (3,116 of 3,900) were Loyal.
• Analyzed revenue by category, age group, and subscription status; discovered that non-subscribers generated 73% ($170K of $233K) of total revenue, highlighting an important business insight.
• Developed an interactive Power BI dashboard to monitor key performance indicators (KPIs).
• Prepared a structured report presenting five data-driven recommendations in clear, concise language for non-technical stakeholders.`,
    problem:
  'Analyze customer purchasing behavior to identify patterns and factors influencing repeat purchases, customer loyalty, and buying decisions across different customer segments, product categories, and shopping preferences.',
    work: [
      'Data cleaning and validation',
      'Exploratory analysis',
      'Customer segmentation questions',
      'Business interpretation of analytical findings',
    ],
    tools: ['Python(pandas)', 'SQL', 'PowerBI','MYSQL'],
    outcome: 'No verified metrics are published until the source analysis is reviewed.',
    repoUrl: 'https://github.com/Vivek-kumar-027/customer-trends-data-analysis-SQL-Python-PowerBI',
    demoUrl: null,
    dashboardImage: '/assets/customer-dashboard.png',
  },
  {
    title: 'Blinkit Enterprise Analytics',
    status: 'In Progress',
    summary:
      'A simulated enterprise analytics case for defining requirements, KPIs and reporting views.',
    problem:
      'Define a reporting model for operational and sales performance using clearly labelled simulated assumptions.',
    work: [
      'Stakeholder requirements and KPI definitions',
      'Conceptual data model',
      'Simulation setup and reporting analysis',
    ],
    tools: ['Excel', 'SQL', 'Power BI'],
    outcome: 'Proxy metrics are clearly identified as simulated and are not presented as real business results.',
    repoUrl: null,
    demoUrl: null,
  },
  {
    title: 'CampusResolve – Full-Stack Grievance Redressal Platform',
    status: 'In Progress',
    summary: 'Built and deployed a web-based grievance management platform at Techno India University. Designed MongoDB data models supporting a 6-stage ticket lifecycle, routing across 6 departments, progress dashboards, and 1–5 star feedback. Created requirement documentation and spec.md to guide development and KPI tracking.',
    problem:
      'Traditional college grievance management often involves manual processes, making complaint submission, tracking, and department coordination difficult. Students lack transparency into complaint status, while administrators face challenges monitoring resolution progress and measuring service quality.',
    
    work: [
      'Stakeholder requirement analysis and documentation',
      'MongoDB data modeling and ticket lifecycle design',
      'Department-wise ticket tracking and KPI dashboard development',
    ],

    tools: ['MERN Stack'],
    outcome: 'Digitized grievance management, improved complaint tracking and transparency, and enabled KPI-based monitoring of resolution performance across 6 departments.',
    repoUrl: null,
    demoUrl: 'https://campus-resolve-krt0.onrender.com/',
  },
]

export const education = [
  {
    period: '2023 – 2026',
    title: 'Bachelor of Computer Applications (BCA)',
    place: 'completed in 2026',
  },
]
