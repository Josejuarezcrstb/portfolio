import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";

const person: Person = {
  firstName: "Jose Maria",
  lastName: "Juarez",
  name: "Jose Maria Juarez",
  role: "Data Engineering · Data Architecture · Data Quality · Process Automation",
  avatar: "/images/avatar-profile.jpg",
  email: "j0s3.juarez@gmail.com",
  location: "America/Monterrey",
  languages: ["Spanish (Native)", "English (Professional)"],
};

const newsletter: Newsletter = {
  display: false,
  title: <>Stay in the loop with {person.firstName}</>,
  description: <>Brief notes on data, ML/MLOps, fraud prevention, and forecasting.</>,
};

const social: Social = [
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/j0s3-juarez/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
  {
    name: "WhatsApp",
    icon: "whatsapp",
    link: "https://wa.me/528112379437",
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name} | Data Engineering & Analytics Portfolio`,
  description: `Explore how ${person.name} uses data engineering, relational modeling, and automated quality checks to turn raw data into reliable datasets for analysis.`,
  headline: <>Bridging Data Analytics and Data Engineering</>,
  featured: {
    display: false,
    title: <></>,
    href: "/",
  },
  subline: (
    <>
      I&apos;m Jose Juarez. My background in operational analytics, data quality, and information
      management shapes how I build data pipelines. I automate repetitive tasks and check data
      quality along the way so analysts can trust the numbers behind their decisions.
    </>
  ),
  primaryCTA: {
    label: "Download CV",
    href: "/cv.pdf",
  },
  secondaryCTA: undefined,
  softSkills: {
    title: "My Approach to Work",
    cards: [
      {
        title: "Traceable Decisions",
        description: (
          <>
            I document how data changes from source to report so that others can trace a result
            back to the records and rules behind it.
          </>
        ),
      },
      {
        title: "Collaboration",
        description: (
          <>
            I work independently and collaborate in English and Spanish to clarify requirements
            and explain how data quality affects analysis.
          </>
        ),
      },
      {
        title: "Continuous Improvement",
        description: (
          <>
            When a manual check keeps coming up, I look for a rule I can automate and test as
            the data changes.
          </>
        ),
      },
    ],
  },
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Learn how ${person.name} builds on experience in operational analytics and data quality to develop data engineering and architecture skills.`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I build local tools that connect data processing applications to relational databases.
        Through these interfaces, I can select relevant records from files and databases, apply
        consistent transformations, and review validation results before preparing datasets for
        analysis.
        <br />
        <br />
        As I expand my skills in data engineering and architecture, I’m exploring how to keep
        pipelines reliable and easy to maintain as data volumes grow. I’m especially interested
        in how layered architectures preserve raw inputs while making trusted data available for
        reporting.
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "Epicor Software Corporation",
        timeframe: "Apr 2026 – Present",
        role: "Data Content Coordinator",
        achievements: [
          <>
            <strong>Data Transformation & Integration:</strong>{" "}
            Process, normalize and integrate complex datasets from structured files and relational
            data sources, preparing consistent information for downstream consumption.
          </>,
          <>
            <strong>Data Engineering & Automation:</strong>{" "}
            Design and implement local ETL workflows using Python, Power Query and JavaScript to
            streamline data extraction, transformation and validation.
          </>,
          <>
            <strong>Data Quality & Governance:</strong>{" "}
            Develop automated validation mechanisms, consistency checks and rule-based processing
            workflows to strengthen data integrity and traceability.
          </>,
          <>
            <strong>Data Modeling & Database Integration:</strong>{" "}
            Develop data processing solutions that connect application interfaces with relational
            databases, enabling selective extraction, structured transformations and controlled
            data outputs.
          </>,
          <>
            <strong>Process Optimization & Technical Initiatives:</strong>{" "}
            Identify opportunities to reduce repetitive manual processing through independently
            initiated automation tools and integrated data workflows.
          </>,
          <>
            <strong>Engineering Practices:</strong>{" "}
            Apply version control, regression testing, technical documentation and controlled
            release practices to individually developed data processing solutions.
          </>,
        ],
      },
      {
        company: "Centris",
        timeframe: "Feb 2019 – Nov 2022",
        role: "Workforce Management Analyst",
        achievements: [
          <>
            Data Stewardship & Quality: Executed data stewardship across operational datasets,
            ensuring cleansing and accuracy to provide highly reliable data for senior management.
          </>,
          <>
            Data Gathering & Transformation: Assembled, reviewed, and validated large datasets to
            identify traffic patterns and trends, directly supporting resource forecasting.
          </>,
          <>
            Analytics & Reporting: Analyzed complex operational data to optimize processes, ensuring
            data accuracy met functional business requirements.
          </>,
        ],
      },
      {
        company: "MDY Contact Center",
        timeframe: "Jan 2017 – Feb 2019",
        role: "Information & Forecasting Analyst",
        achievements: [
          <>
            Data Cleaning & Automation: Executed data cleaning tasks to ensure data quality and
            leveraged the Office 365 suite, specifically Power Automate, to streamline forecasting
            workflows and operational reporting.
          </>,
          <>
            DataViz & Modeling: Designed and maintained data dashboards to communicate key
            operational metrics, enabling strategic data-driven decisions across the floor.
          </>,
          <>
            Data Requirements & Analysis: Collected and analyzed relevant operational data,
            distinguishing between workflow inefficiencies, technical challenges, and external
            factors.
          </>,
        ],
      },
    ],
  },
  studies: {
    display: true,
    title: "Studies",
    institutions: [
      {
        name: "Universidad Autónoma de Nuevo León (UANL)",
        description: (
          <>
            Bachelor of Information Technology (Licenciatura en TI). Expected graduation: Dec 2026.
            Coursework: Data Structures, Database Management, Probability & Statistics.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical skills",
    skills: [
      {
        title: "Data Architecture",
        description: (
          <>
            I’m studying how a data lake stores multiple formats across the data lifecycle and
            how Medallion Architecture organizes raw (Bronze), refined (Silver), and curated,
            business-ready (Gold) datasets for analysis.
          </>
        ),
        tags: [{ name: "Data Lakes" }, { name: "Medallion Architecture" }],
      },
      {
        title: "Data Engineering & ETL",
        description: (
          <>
            I use Python, Pandas, and Power Query to extract selected records from structured
            files and relational sources, automate transformations, and load integrated datasets.
          </>
        ),
        tags: [{ name: "Python" }, { name: "Pandas" }, { name: "Power Query" }],
      },
      {
        title: "Data Quality & Governance",
        description: (
          <>
            I clean and normalize data, flag duplicates, and automate consistency and integrity
            checks. I’m also studying how master data management consolidates records into a
            single trusted view of an entity, known as a Golden Record.
          </>
        ),
        tags: [{ name: "Rule-based validation" }, { name: "Data traceability" }],
      },
      {
        title: "Data Modeling & Storage",
        description: (
          <>
            I design relational models, query data with SQL, and define table relationships
            in Power Pivot to support analysis across datasets.
          </>
        ),
        tags: [
          { name: "SQL" },
          { name: "Microsoft Access" },
          { name: "Azure SQL Database" },
          { name: "Power Pivot" },
        ],
      },
      {
        title: "Analytics & Business Intelligence",
        description: (
          <>
            I draw on my operational analytics experience to build reports, identify trends,
            and prepare forecasts that inform planning decisions.
          </>
        ),
        tags: [{ name: "Microsoft Excel" }, { name: "Power BI" }, { name: "Power Pivot" }],
      },
      {
        title: "Software Engineering & Automation",
        description: (
          <>
            In independent development, I use version control, regression tests, and technical
            documentation to manage changes and control software distribution. I review and
            test AI-assisted code before using it.
          </>
        ),
        tags: [
          { name: "JavaScript" },
          { name: "PowerShell" },
          { name: "Git" },
          { name: "GitHub" },
        ],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Dev Blog – ML & MLOps Journey",
  description:
    "Notes on machine learning and MLOps from my perspective as a data professional with a background in operational analytics.",
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `${person.name}’s projects in machine learning, MLOps, and data operations on Azure.`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Certificates – ${person.name}`,
  description: `Certificates showcasing AI, Machine Learning, Python, Docker, databases, and Linux fundamentals by ${person.name}`,
  images: [
    {
      src: "/images/gallery/cert-foundations-ai-ml-microsoft.jpg",
      alt: "Foundations of AI and Machine Learning – Microsoft (Mar 2026)",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/cert-machine-learning-with-python-ibm.jpg",
      alt: "Machine Learning with Python – IBM (Feb 2026)",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/cert-terminal-linux-platzi.jpg",
      alt: "Introduction to Terminal and Command Line (Linux/Bash) – Platzi (Sep 2022)",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/cert-intro-deep-learning-ibm.jpg",
      alt: "Introduction to Deep Learning & Neural Networks with Keras – IBM",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/cert-docker-fundamentals-platzi.jpg",
      alt: "Docker Fundamentals – Platzi (Dec 2025)",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/cert-bases-de-datos-platzi.jpg",
      alt: "Curso de Fundamentos de Bases de Datos – Platzi (Sep 2022)",
      orientation: "horizontal",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
