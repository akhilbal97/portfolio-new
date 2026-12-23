// All site content lives here. Edit this file to update the page.

export const profile = {
  name: "Akhil Balachandran",
  role: "Full-Stack Software Developer",
  location: "Toronto, ON",
  tagline:
    "I build end-to-end SaaS and enterprise applications, modernizing legacy systems with Angular, C#, ASP.NET Core and SQL Server.",
  about: [
    "I'm a full-stack software developer with 5+ years of experience building end-to-end SaaS and enterprise applications across transportation and logistics, financial services and the public sector. I own features from start to finish: UI and API design, database tuning, deployment and production support.",
    "Much of my work is bringing legacy Progress OpenEdge ABL systems into the modern web and connecting them to third-party services like QuickBooks Online, Macropoint, Trimble Maps and carrier EDI. I care about accessible, reliable software, with a background in WCAG and AODA compliance.",
  ],
  // Put your resume at public/resume.pdf; the download button appears once it exists.
  resumeUrl: "/resume.pdf",
  links: {
    email: "akhilbal97@gmail.com",
    github: "https://github.com/akhilbal97",
    linkedin: "https://www.linkedin.com/in/akhilbal23",
  },
};

export type Job = {
  company: string;
  title: string;
  start: string;
  end: string;
  highlights: string[];
};

export const experience: Job[] = [
  {
    company: "Degama Systems",
    title: "Software Developer",
    start: "Jul 2023",
    end: "Present",
    highlights: [
      "Build and own end-to-end features for a multi-tenant SaaS transportation management system, modernizing legacy Progress OpenEdge ABL software with Angular, C#, ASP.NET Core and SQL Server.",
      "Implemented a QuickBooks Online integration with per-tenant OAuth 2.0 and token refresh, automated invoicing from orders, and incremental, idempotent payment and customer sync.",
      "Integrate Macropoint, Trimble Maps, Google Distance Matrix and carrier EDI, delivering real-time shipment tracking from XML carrier event notifications.",
      "Develop route optimization and rating features that account for stop sequences, distances, time windows and carrier rates.",
      "Build data-driven Angular apps with DevExtreme grids and dashboards, bilingual (English/French) PDF reporting, and electronic proof-of-delivery.",
      "Connect modern web apps to legacy ABL systems through Windows Forms and WebView2 desktop integrations, and automate IIS deployments with PowerShell.",
    ],
  },
  {
    company: "Broadridge Financial Solutions",
    title: "Associate Software Engineer",
    start: "Aug 2021",
    end: "Jun 2023",
    highlights: [
      "Cut processing time of a critical financial reporting module by about 75% by finding and refactoring bottlenecks in database operations and processing routines.",
      "Developed and optimized enterprise modules for Dataphile, a wealth-management and brokerage platform used by leading banks and investment firms.",
      "Served as dedicated developer for a major client, gathering requirements and proposing practical solutions.",
      "Led production log analysis with senior engineers to find database deadlocks, document root causes and propose fixes.",
    ],
  },
  {
    company: "Ontario Ministry of Health",
    title: "Software Developer",
    start: "Sep 2019",
    end: "May 2020",
    highlights: [
      "Co-led architecture and development of a cloud automation tool (Node.js, Python, Azure, REST APIs) for a 600+ employee Ministry cluster, making the targeted process about 100x faster.",
      "Delivered functional and UI upgrades to public health immunization applications (PHIX) and ensured they met AODA and WCAG 2.0, testing with the JAWS screen reader.",
      "Led the migration of multiple applications from Subversion to GitLab and set up their CI/CD pipelines.",
    ],
  },
];

export type Education = {
  school: string;
  degree: string;
  start: string;
  end: string;
  notes?: string[];
};

export const education: Education[] = [
  {
    school: "Seneca College, Toronto",
    degree: "Advanced Diploma, Computer Programming and Analysis",
    start: "May 2018",
    end: "Dec 2020",
    notes: ["4.0 CGPA", "President's Honour List"],
  },
];

export const skills = [
  "C#",
  "TypeScript",
  "JavaScript",
  "SQL (T-SQL)",
  "Progress OpenEdge ABL",
  "Python",
  "PowerShell",
  "Angular",
  "Angular Material",
  "RxJS",
  "DevExtreme",
  "React",
  "ASP.NET Core",
  ".NET",
  "Entity Framework Core",
  "REST APIs",
  "OAuth 2.0 / JWT",
  "SQL Server",
  "PostgreSQL",
  "IIS",
  "Azure",
  "Git & CI/CD",
  "QuickBooks Online API",
  "EDI",
  "Multi-tenant SaaS",
  "WCAG / AODA accessibility",
];
