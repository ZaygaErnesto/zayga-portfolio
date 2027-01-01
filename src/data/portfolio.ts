/**
 * ALL SITE CONTENT LIVES HERE.
 *
 * To update the site: edit this file, commit, push. No admin page needed.
 * Copy your real CV PDF to public/resume.pdf.
 * Project images live in public/projects/.
 */

export type Domain = 'backend' | 'mobile' | 'ai';

export interface Profile {
  name: string;
  role: string;
  pitch: string;
  email: string;
  github: string;
  linkedin: string;
  portfolioUrl?: string;
  avatar?: string;
  available: boolean;
  timezoneLabel: string;
  timezone: string;
}

export interface WorkItem {
  company: string;
  role: string;
  period: string;
  impact: string;
  stack: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  gpa: string;
  coursework: string[];
}

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  organizer: string;
  period: string;
  badge: string;
  summary: string;
  projectId?: string;
  linkUrl?: string;
  linkLabel?: string;
  images?: ProjectImageEntry[];
  article: ArticleSection[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  maxWidth?: string;
}

export type ProjectImageEntry = ProjectImage | ProjectImage[];

export interface ArticleSection {
  heading: string;
  body: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  role?: string;
  year?: string;
  metric: string;
  domains: Domain[];
  summary: string;
  stack: string[];
  flow: string;
  images?: ProjectImageEntry[];
  article: ArticleSection[];
  /** Optional demo button. Output is illustrative, not live telemetry. */
  sim?: { label: string; output: string };
  repoUrl?: string;
  demoUrl?: string;
  achievementId?: string;
  featured: boolean;
}

export const profile: Profile = {
  name: 'Muhammad Zayga Ernesto',
  role: 'Software Developer',
  pitch:
    'Informatics undergraduate at Universitas Amikom Yogyakarta. I design and ship REST APIs, mobile apps, and ML-backed web tools using Express.js, Python, PHP, and Flutter.',
  email: 'zernesto04@gmail.com',
  github: 'https://github.com/ZaygaErnesto',
  linkedin: 'https://www.linkedin.com/in/muhammad-zayga-ernesto',
  portfolioUrl:
    'https://drive.google.com/file/d/11g_qwl2QylukqQRKMqr_Idq7BS5qfHLs/view?usp=sharing',
  available: true,
  avatar: '/avatar.webp',
  timezoneLabel: 'WIB',
  timezone: 'Asia/Jakarta',
};

export const work: WorkItem[] = [
  {
    company: 'Global Solusi Edukasi',
    role: 'Coding Python Teacher',
    period: 'Jan 2026 to Jun 2026',
    impact:
      'Developed and delivered a Python curriculum for high school students covering foundational logic, data types, JSON, and interactive chatbot apps using Streamlit.',
    stack: ['Python', 'Streamlit', 'JSON'],
  },
  {
    company: 'PT ICP Cipta Prima',
    role: 'Software Tester',
    period: 'Dec 2025 to Mar 2026',
    impact:
      'Conducted functional and usability testing prior to production releases, documented defects through a structured reporting process, and collaborated with developers to meet quality standards.',
    stack: ['Functional Testing', 'Usability Testing', 'Postman', 'Agile'],
  },
  {
    company: 'Asah led by Dicoding × Accenture',
    role: 'Machine Learning Cohort',
    period: 'Aug 2025 to Dec 2025',
    impact:
      'Completed industry project-based Machine Learning training using Python and statistical analysis, building PROTEK to integrate a Predictive Machine Failure model via FastAPI into a real-time web monitoring app.',
    stack: ['Python', 'FastAPI', 'Machine Learning', 'Data Analysis'],
  },
];

export const education: EducationItem[] = [
  {
    institution: 'Universitas Amikom Yogyakarta',
    degree: 'Bachelor of Computer Science (Informatics)',
    period: '2023 to Present',
    gpa: 'GPA 3.93 / 4.00',
    coursework: [
      'Software Engineering',
      'Web Programming',
      'Mobile Programming',
      'Database Systems',
      'Data Structures & Algorithms',
      'Computer Networks',
    ],
  },
];

export const achievements: AchievementItem[] = [
  {
    id: 'mage-11-its',
    index: '01',
    title: '1st Place, MAGE 11 App Competition',
    organizer: 'Institut Teknologi Sepuluh Nopember (ITS)',
    period: 'Nov 2025',
    badge: '1st Place National',
    summary:
      'Awarded 1st Place nationally at MAGE 11 ITS for building Recova, an AI-powered digital wellness mobile app with a three-person team.',
    projectId: 'recova',
    /* Replace with stage/certificate photos in public/achievements/ anytime. */
    images: [
      {
        src: '/projects/opt/achievment1.webp',
        alt: 'Recova, winning application at MAGE 11 ITS',
        caption: 'Recova, the winning Flutter application built for MAGE 11 ITS',
        maxWidth: '500px',
      },
      {
        src: '',
        alt: '',
        caption: '',
        maxWidth: '',
      },
      {
        src: '/projects/opt/achievement-bts.webp',
        alt: 'Recova, winning application at MAGE 11 ITS',
        caption: 'Recova, the winning Flutter application built for MAGE 11 ITS',
        maxWidth: '500px',
      },
      {
        src: '/projects/opt/achievement-win.webp',
        alt: 'Recova, winning application at MAGE 11 ITS',
        caption: 'Recova, the winning Flutter application built for MAGE 11 ITS',
        maxWidth: '500px',
      },
    ],
    article: [
      {
        heading: 'Overview',
        body: 'In November 2025, our three-person team won 1st Place at the National App Development Competition (MAGE 11), hosted by Institut Teknologi Sepuluh Nopember (ITS). We competed with Recova, an AI-powered digital wellness companion built to help individuals overcome pornography addiction without isolation or social stigma.',
      },
      {
        heading: 'Validating the Problem',
        body: 'Before finalizing the product scope, we ran a targeted survey with 140 respondents to understand real recovery barriers. The findings showed that existing tools lacked personalized guidance and failed to help users recognize their relapse triggers, shaping our focus on low-friction Daily Check-ins, an empathetic AI Coach, and immediate crisis intervention.',
      },
      {
        heading: 'Executing Under Competition Deadlines',
        body: 'Serving as the Mobile Front-End Developer, I translated the team’s recovery framework into my first complete Flutter application while integrating with an Express.js backend. Working under strict competition deadlines forced disciplined scope prioritization and close coordination across all three team members so the core user flows stayed responsive and reassuring.',
      },
      {
        heading: 'Outcome & Reflection',
        body: 'Securing 1st Place nationally at MAGE 11 ITS validated that thoughtful research paired with empathetic, low-friction engineering makes a measurable difference. The competition also marked a milestone in my growth, proving I could learn a new mobile stack rapidly and ship a cohesive product with a team under pressure.',
      },
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['JavaScript (Node.js)', 'Python', 'PHP', 'Dart', 'SQL', 'HTML5/CSS3'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['Express.js', 'React', 'Flutter', 'FastAPI', 'Streamlit', 'RESTful APIs', 'Tailwind', 'Bootstrap'],
  },
  {
    category: 'Databases & Tools',
    items: ['PostgreSQL', 'MySQL', 'Git & GitHub', 'CI/CD', 'VPS / Linux', 'Postman', 'JSON'],
  },
  {
    category: 'Software Engineering',
    items: [
      'OOP',
      'MVC',
      'REST API Design',
      'RBAC',
      'Database Modeling',
      'Debugging & Testing',
      'Agile',
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'recova',
    index: '01',
    title: 'Recova',
    role: 'Mobile Front-End Developer',
    year: '2025',
    metric: '1st Place, MAGE 11 ITS',
    domains: ['mobile', 'ai'],
    summary:
      'AI-powered digital wellness companion built with Flutter to help individuals overcome addiction through personalized recovery pathways, trigger tracking, and low-friction crisis intervention.',
    stack: ['Flutter', 'Dart', 'Express.js', 'REST API', 'AI'],
    flow: '140-Respondent Survey → Flutter UI (Check-in & Emergency) → Express.js API → AI Coach',
    repoUrl: 'https://github.com/recova-app',
    achievementId: 'mage-11-its',
    images: [
      {
        src: '/projects/opt/Recova.webp',
        alt: 'Recova Flutter mobile interface showcase',
        caption:
          'Recova mobile screens: Daily Check-in, AI Coach Billy, Emergency Intervention, and trigger tracking',
      },
      {
        src: '/projects/opt/recova-mainpage.webp',
        alt: 'Recova Flutter mobile interface showcase',
        caption:
          'Recova mobile screens: Daily Check-in, AI Coach Billy, Emergency Intervention, and trigger tracking',
        maxWidth: '200px',
      },
      {
        src: '/projects/opt/recova-survey.webp',
        alt: 'Recova Flutter mobile interface showcase',
        caption:
          'Recova mobile screens: Daily Check-in, AI Coach Billy, Emergency Intervention, and trigger tracking',
        maxWidth: '500px',
      },
    ],
    article: [
      {
        heading: 'Overview',
        body: 'Recova is an AI-powered digital wellness companion built to support individuals seeking to overcome pornography addiction. Recova addresses the isolation and social stigma often associated with recovery by offering a personalized, non-judgmental ecosystem. The platform features an AI-powered structured recovery pathway, crisis interventions, and trigger tracking, designed to provide consistent guidance and support when willpower alone is insufficient.',
      },
      {
        heading: 'Role & Interface Design',
        body: 'Recova was developed as a competition project by a three-person team. I served as the Frontend Developer, responsible for translating the core recovery concepts into an accessible, empathetic user interface. My work focused on building the user-facing application, ensuring that vital features like the Daily Check-in and AI Coach were intuitive, responsive, and comforting for users navigating highly vulnerable moments, achieved by minimizing navigational friction.',
      },
      {
        heading: 'Research & Implementation',
        body: 'To validate our concept and deeply understand user pain points, our team conducted a targeted survey with 140 respondents. The research revealed that existing tools lacked effective, personalized guidance and failed to help users identify their specific relapse triggers. Based on these insights, my frontend implementation prioritized a low-friction tracking experience and seamless access to crisis intervention features. This approach directly bridged the gap left by conventional recovery methods, translating user data into a structured, actionable, and supportive pathway.',
      },
      {
        heading: 'Challenges & Impact',
        body: 'As my first complete Flutter application, Recova significantly expanded my technical skills. Furthermore, developing under strict deadlines emphasized the critical importance of scope prioritization and team coordination. These intensive learning experiences translated into real-world impact when we secured 1st Place at the National App Development Competition (MAGE 11) at ITS.',
      },
    ],
    featured: true,
  },
  {
    id: 'protek',
    index: '02',
    title: 'PROTEK: Predictive Maintenance Copilot',
    role: 'Machine Learning Engineer',
    year: '2025',
    metric: 'AI4I Realtime ML',
    domains: ['ai', 'backend'],
    summary:
      'Intelligent predictive maintenance copilot analyzing AI4I industrial failure patterns to deliver real-time sensor monitoring, proactive alerts, and repair recommendations.',
    stack: ['Python', 'FastAPI', 'Machine Learning', 'Express.js', 'React'],
    flow: 'AI4I Sensor Data → ML Pipeline → FastAPI → Express Backend → React Dashboard',
    repoUrl: 'https://github.com/capstone-protek/capstone-protek',
    images: [
      {
        src: '/projects/opt/protek-dashboard.webp',
        alt: 'PROTEK real-time monitoring dashboard',
        caption: 'Real-time machine monitoring overview',
      },
      [{
        src: '/projects/opt/protek-cnc-1.webp',
        alt: 'PROTEK CNC Grinder sensor telemetry and 24-hour history',
        caption: 'CNC Grinder 01 live sensor telemetry & 24h history',
      },
      {
        src: '/projects/opt/protek-cnc-2.webp',
        alt: '',
      }],
      {
        src: '/projects/opt/protek-machines.webp',
        alt: 'PROTEK all machines health status overview',
        caption: 'All Machines health status overview',
      },
      {
        src: '/projects/opt/protek-alerts.webp',
        alt: 'PROTEK active maintenance alerts panel',
        caption: 'Proactive severity alerts & maintenance triggers',
      },
    ],
    article: [
      {
        heading: 'Overview',
        body: 'PROTEK is an intelligent predictive maintenance copilot, designed to prevent industrial machine failures and minimize costly operational downtime. By researching and analyzing historical failure patterns from the AI4I industry dataset, PROTEK transforms raw machinery data into actionable insights. The platform equips factory operators with a real-time monitoring dashboard, proactive alerts, and specific repair recommendations, allowing them to intervene before a critical breakdown occurs.',
      },
      {
        heading: 'Role & Predictive Modeling',
        body: 'Developed collaboratively with team using a modern tech stack (React, Express, and FastAPI), I served as the Machine Learning Engineer taking ownership of the data pipeline and predictive modeling. My core responsibility was to research the dataset’s features and engineer models capable of answering three critical questions: is machine need maintenance, what specific error would likely occur, and how long it could safely operate before failing.',
      },
      {
        heading: 'FastAPI Integration',
        body: 'My work focused on ensuring complex machine learning outputs were effectively translated into practical, user-facing interventions. By structuring the model via FastAPI, the system fed predictive insights into the web backend. This architectural choice allowed the real-time dashboard to function not merely as a data display, but as a proactive copilot, helping maintenance managers schedule repairs efficiently.',
      },
      {
        heading: 'Milestones & Takeaways',
        body: 'This project represented a major technical milestone, as it was my first time fully integrating an ML model into a live web application ecosystem. I gained hands-on experience in architecting ML pipelines and bridging the gap between data science and software engineering. Beyond the code, navigating integration hurdles taught me the vital importance of establishing strict API contracts early in the development cycle. I learned that clear technical communication and well-defined data structures between teams are just as crucial to a product’s success as the accuracy of the predictive models themselves.',
      },
    ],
    featured: true,
  },
  {
    id: 'iftern',
    index: '03',
    title: 'IFtern: Campus Internship Platform',
    role: 'Back-End Developer',
    year: '2026',
    metric: 'RBAC / CI/CD / VPS',
    domains: ['backend'],
    summary:
      'Centralized campus internship platform connecting students, academic coordinators, and industry partners via a secure RBAC RESTful API deployed with CI/CD onto a VPS.',
    stack: ['RESTful API', 'Relational DB', 'RBAC', 'CI/CD', 'VPS / Linux'],
    flow: 'Students / Lecturers / Partners → REST API + RBAC → Relational DB → CI/CD → VPS',
    repoUrl: 'https://gitlab.com/techtona-team/techtona-internship-platform-backend',
    images: [
      {
        src: '/projects/opt/iftern-home.webp',
        alt: 'IFtern campus internship platform landing page',
        caption: 'Campus internship landing page & ecosystem overview',
      },
      {
        src: '/projects/opt/iftern-listings.webp',
        alt: 'IFtern internship listings catalog',
        caption: 'Internship listings & role filters',
      },
      {
        src: '/projects/opt/iftern-partners.webp',
        alt: 'IFtern industry partner companies directory',
        caption: 'Industry partner network directory',
      },
      {
        src: '/projects/opt/iftern-dashboard.webp',
        alt: 'IFtern admin analytics dashboard',
        caption: 'Coordinator & application tracking dashboard',
      },
    ],
    article: [
      {
        heading: 'Overview',
        body: 'IFTern is a centralized web platform designed to streamline the campus internship ecosystem, effectively bridging university students, academic coordinators, and industry partners. Traditional internship administration often relies on fragmented manual processes (such as scattered spreadsheets and physical document submissions) that create tracking bottlenecks and administrative delays for students seeking placements.',
      },
      {
        heading: 'Role & Ownership',
        body: 'Working collaboratively within a development team, I served as the Back-End Developer, taking full ownership of the server-side architecture and deployment infrastructure. My core responsibility was to build a secure, reliable RESTful API ecosystem and manage the deployment pipeline, ensuring seamless data flow and interactions across students, lecturers, and company supervisors.',
      },
      {
        heading: 'RBAC, Workflows & CI/CD',
        body: 'To address administrative bottlenecks, I engineered a robust relational database schema and implemented Role-Based Access Control (RBAC) to handle multi-stage application workflows, logbook tracking, and automated status transitions. Furthermore, to ensure smooth delivery, I configured CI/CD pipelines and deployed the application services onto a Virtual Private Server (VPS), guaranteeing continuous availability and a stable production environment for the frontend team.',
      },
      {
        heading: 'Backend & DevOps Takeaways',
        body: 'This project significantly sharpened my backend engineering and DevOps capabilities. Navigating server configuration and deployment hurdles taught me the critical importance of infrastructure reliability and automated workflows. I learned firsthand that building a scalable web application requires not only clean server-side logic but also resilient system administration to successfully sustain a live product in production.',
      },
    ],
    featured: true,
  },
  {
    id: 'stride',
    index: '04',
    title: 'Stride: Mentoring Marketplace',
    role: 'Front-End & Back-End Developer',
    year: '2026 (Ongoing)',
    metric: 'Full-Stack (Ongoing)',
    domains: ['backend'],
    summary:
      'Ongoing two-sided mentoring marketplace built solo with React and Express.js, featuring dynamic availability booking, anti double-booking state sync, and structured session reports.',
    stack: ['React', 'Express.js', 'Node.js', 'Relational DB', 'REST API'],
    flow: 'React Marketplace → Express.js API → Dynamic Availability & Booking Sync → Relational DB',
    repoUrl: 'https://github.com/Stride-In',
    images: [
      {
        src: '/projects/opt/stride-landing-1.webp',
        alt: 'Stride mentoring marketplace landing page',
        caption: 'Marketplace landing page & featured experts',
      },
      {
        src: '/projects/opt/stride-mentor-profile.webp',
        alt: 'Stride mentor profile and dynamic slot booking',
        caption: 'Mentor profile with dynamic time-slot booking',
      },
      {
        src: '/projects/opt/stride-find-mentor.webp',
        alt: 'Stride find a mentor search and filtering interface',
        caption: 'Mentor discovery search & skill filters',
      },
    ],
    article: [
      {
        heading: 'Overview',
        body: 'Stride is an ongoing online marketplace designed to empower individuals to monetize their expertise. Sparked by observing honorary teachers earning far below minimum wage despite having marketable skills, the platform expanded to serve a broader digital economy. Stride removes the friction of self-marketing and logistics, providing the missing infrastructure for independent experts to connect with learners.',
      },
      {
        heading: 'Solo Full-Stack Research',
        body: 'Operating as a Solo Full-Stack Developer, I am actively building the application using React and Express.js. My research into the independent tutoring market revealed a critical bottleneck: skilled individuals often struggle not with the act of mentoring, but with managing fragmented schedules and establishing credibility without institutional backing. This insight is directly shaping the platform’s core architecture.',
      },
      {
        heading: 'Dynamic Booking & Progress Tracking',
        body: 'To solve the scheduling friction, I am engineering a highly dynamic availability and booking mechanism. The system is designed to allow mentors to define precise, fluctuating time slots that mentees can instantly book. Furthermore, to solve the credibility challenge inherent in an open marketplace, I am integrating a progress-tracking system where mentors submit structured post-session reports. This technical choice deliberately aims to foster trust and encourage recurring sessions.',
      },
      {
        heading: 'Architectural Challenges',
        body: 'Building a two-sided marketplace independently presents continuous architectural challenges. Currently, my main hurdle is refining the complex relational database schema to handle dynamic availability and ensuring state synchronization to prevent double-booking. Navigating these ongoing backend bottlenecks forces me to dive deeply into database optimization and efficient state management. Developing Stride is an active, iterative learning process that continuously proves to me how a resilient backend architecture is the fundamental prerequisite for a scalable user experience.',
      },
    ],
    featured: false,
  },
  {
    id: 'python-teacher-highschool',
    index: '05',
    title: 'Python Teacher for Highschool',
    role: 'Python Teacher',
    year: '2026',
    metric: 'Streamlit Curriculum',
    domains: ['ai'],
    summary:
      'Solo educational initiative guiding high school beginners from basic Python logic and data types to deploying interactive Streamlit web apps and chatbots.',
    stack: ['Python', 'Streamlit', 'JSON'],
    flow: 'Python Fundamentals → Data Types & JSON → Interactive Streamlit Apps & Chatbots',
    images: [
      {
        src: '/projects/opt/python-teacher-cineai.webp',
        alt: 'CineAI Streamlit movie recommender and chatbot app',
        caption: 'Student-ready Streamlit web app & chatbot demo (CineAI)',
      },
      {
        src: '/projects/opt/python-teacher-showcase.webp',
        alt: 'High school Python classroom sessions and teaching materials collage',
        caption: 'Hands-on classroom sessions & curriculum visuals',
      },
      {
        src: '/projects/opt/python-teacher-datatypes.webp',
        alt: 'Python data types teaching diagram',
        caption: 'Visual learning material: Python Data Types',
      },
    ],
    article: [
      {
        heading: 'Overview',
        body: 'Educational initiative designed to introduce high school students to the fundamentals of programming. The curriculum guided students from understanding basic Python logic, such as data types and functions, to eventually building and deploying their own interactive web applications and chatbots using Streamlit.',
      },
      {
        heading: 'Curriculum & Solo Instruction',
        body: 'This initiative was a solo endeavor where I acted as both the curriculum designer and the sole instructor. I was responsible for planning the syllabus from scratch, creating the learning materials, and delivering the hands-on technical sessions. My primary audience was a classroom of high school students who had absolutely no prior exposure to computer science or formal IT subjects in their school curriculum.',
      },
      {
        heading: 'Bridging the Knowledge Gap',
        body: 'The biggest challenge during this project was bridging that massive knowledge gap. Because the students were not accustomed to computational thinking, they initially struggled to grasp abstract programming logic. To overcome this, I had to completely adapt my teaching approach. I moved away from heavy technical jargon and translated complex architectures into relatable, everyday analogies. This approach made the learning process accessible and engaging. As a result, I successfully guided complete beginners to a point where they could confidently write scripts and run their own functioning digital applications.',
      },
      {
        heading: 'Takeaways',
        body: 'The process of teaching complete beginners profoundly deepened my own technical foundations. Having to deconstruct Python logic and explain it from absolute scratch forced me to view code from a completely different perspective. It taught me that the best way to solidify your own technical skills is by helping others build theirs. The challenge of answering fundamental "why" and "how" questions from curious students ultimately transformed me into a much more thorough and mindful developer.',
      },
    ],
    featured: false,
  },
];
