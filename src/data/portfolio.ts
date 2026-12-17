export interface Project {
  title: string
  summary: string[]
  problem: string
  techStack: string[]
  imageUrl?: string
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
    title: 'Swiggy Sales Analysis Dashboard',
    summary: [
      'Analyzed 197,430 Swiggy order records across 28 states and 28 cities to create a reporting-ready Excel dataset.',
      'Built KPI cards and interactive charts for sales, orders, average order value, ratings, monthly trends, regional performance, and restaurant rankings.',
      'Compared Veg and Non-Veg demand and identified weekday, city, quarter, and restaurant patterns for practical business decisions.',
      'Cleaned and validated the source data, added time fields, and documented data quality limitations and key recommendations.',
    ],
    problem:
      'Business stakeholders needed a consolidated, interactive view of Swiggy sales performance instead of reviewing separate worksheets manually.',
    techStack: ['Microsoft Excel', 'Pivot Tables', 'Pivot Charts', 'Slicers', 'Data Analysis'],
    imageUrl: '/assets/swiggy-sales-dashboard.png',
    repoUrl: 'https://github.com/Vivek-kumar-027/Sales-sweegy-excel-project',
    liveUrl: null,
    demoUrl: null,
  },

  {
    title: 'Customer Shopping Behaviour Analysis',
    summary: [
      'Cleaned, validated and transformed 3,900 transaction records with 18 fields in Pandas, fixing missing and inconsistent values to build a reporting-ready dataset.',
      'Segmented customers into New, Returning and Loyal tiers with SQL; 80% (3,116 of 3,900) were Loyal.',
      'Performed revenue analysis by category, age group and subscription status; found non-subscribers drove 73% ($170K of $233K) of revenue.',
      'Built an interactive Power BI dashboard to track key KPIs.',
      'Prepared a report with five data-driven recommendations in plain language for non-technical stakeholders.',
    ],
    problem:
      'Identify factors that influence repeat purchases, customer loyalty, and buying decisions across customer segments and product categories.',
    techStack: ['Python', 'Pandas', 'SQL', 'MySQL', 'Power BI'],
    repoUrl: 'https://github.com/Vivek-kumar-027/customer-trends-data-analysis-SQL-Python-PowerBI',
    liveUrl: null,
    demoUrl: null,
  },

  {
    title: 'Hospital Emergency Room Analytics Dashboard',
    summary: [
      'Developed an interactive dashboard analyzing 952 ER records and 479 filtered patient records across admissions, referrals, demographics, wait times, and satisfaction.',
      'Identified operational bottlenecks affecting 57% of patients and presented data-driven process and staffing recommendations through an executive dashboard and analytical report.',
    ],
    problem:
      'The hospital management lacked clear insights into patient waiting times, admission patterns, and operational bottlenecks in the emergency room This made it difficult to identify delays, monitor patient satisfaction, and allocate resources effectively.',
    techStack: ["Microsoft Excel","Power Pivot","Pivot Tables","Pivot Charts","Microsoft PowerPoint"],
    repoUrl: 'https://github.com/Vivek-kumar-027/Hospital_Data_Management_Dashboard_using_Excel',
    liveUrl: null,
    demoUrl: null,
  },


  {
    title: 'CampusResolve – Full-Stack Grievance Redressal Platform(Final year project)',
    summary: [
      'Built and deployed a web platform at Techno India University that moved college grievance handling online for students and administrators.',
      'Designed the MongoDB data model for tickets, comments, audit logs and uploads with a six-stage ticket lifecycle and routing across six departments.',
      'Added ticket progress dashboards and a 1–5 star rating after resolution to track resolution progress and service quality KPIs.',
      'Wrote the requirement document and spec.md.',
    ],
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

  {
  period: '2020 – 2022',
  title: 'Higher Secondary (12th) – PCM State Board (JAC)',
  place: 'Completed in 2022 with 80% overall and 96/100 in Mathematics',
  },

  {
  period: '2019 – 2020',
  title: 'Secondary Education (10th) CBSE',
  place: 'Completed in 2020 with 70% overall and 77/100 in Mathematics',
},
]
