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
}

export const profile = {
  name: 'Vivek Kumar',
  initials: 'VK',
  role: 'Data Analyst / Business Analyst / Mis Executive / Any Related Field',
  headline: 'Data Analyst | SQL • Python • Power BI • Business Insights • EDA • ETL',
  introduction:
    'I have hands-on knowledge of SQL, Python, Advanced Excel, and Power BI, along with Generative AI. I have worked on practical data analytics projects involving data cleaning, EDA, and dashboard development. I'm a quick learner and looking for an opportunity to apply my skills, gain industry experience, and grow professionally., Excel and Power BI, and I am building hands-on projects around customer behaviour, e-commerce analytics and business problem-solving.',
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
    status: 'In Progress',
    summary:
      'Cleaning and exploring customer purchase data to study purchase patterns and customer segments.',
    problem:
      'Identify meaningful customer behaviour patterns and the factors associated with purchases.',
    work: [
      'Data cleaning and validation',
      'Exploratory analysis',
      'Customer segmentation questions',
      'Business interpretation of analytical findings',
    ],
    tools: ['Python', 'SQL', 'Excel'],
    outcome: 'No verified metrics are published until the source analysis is reviewed.',
    repoUrl: null,
    demoUrl: null,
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
]

export const education = [
  {
    period: '2023 – 2026',
    title: 'Bachelor of Computer Applications (BCA)',
    place: 'completed in 2026',
  },
]
