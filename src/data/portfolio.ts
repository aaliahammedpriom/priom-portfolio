export const profile = {
  name: "A Ali Ahammed Priom",
  handle: "aaliahammedpriom",
  title: "Full-Stack Developer",
  subtitle: "Backend, DevSecOps & Security Focused",
  location: "Adabor, Mohammadpur, Dhaka, Bangladesh",
  email: "aaliahammedpriom66@gmail.com",
  phone: "+8801722395159",
  whatsapp: "https://wa.me/8801722395159",
  linkedin: "https://www.linkedin.com/in/a-ali-ahammed-priom/",
  github: "https://github.com/aaliahammedpriom",
  website: "https://dev.priom.me/",
  summary:
    "Backend-focused Full-Stack Developer (1.5+ years experience) and M.Sc. in Cyber Security candidate. Specialized in MERN, PERN, and Laravel, building scalable APIs, real-time systems, third-party integrations, and Dockerized Linux deployments with a strong focus on API security and DevSecOps.",
  currentlyLearning: [
    "Kubernetes",
    "GraphQL",
    "RabbitMQ",
    "Microservices",
    "System Design",
    "Ethical Hacking",
    "Blockchain",
    "AI Integration",
    "Advanced Cybersecurity",
  ],
};

export const skillGroups = [
  {
    key: "frontend",
    label: "Frontend",
    command: "ls ./frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "TanStack Query",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
      "Chakra UI",
      "Shadcn/UI",
      "Framer Motion",
    ],
  },
  {
    key: "backend",
    label: "Backend & APIs",
    command: "ls ./backend",
    items: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "Webhooks",
      "OAuth 2.0",
      "Swagger / OpenAPI",
      "Jest",
      "Laravel (PHP)",
    ],
  },
  {
    key: "databases",
    label: "Databases & Caching",
    command: "ls ./data",
    items: ["PostgreSQL", "MongoDB", "Mongoose", "Prisma ORM", "MySQL", "Redis", "RabbitMQ"],
  },
  {
    key: "security",
    label: "Auth & Security",
    command: "ls ./security",
    items: [
      "JWT",
      "Firebase Auth",
      "Kinde",
      "RBAC",
      "PBAC",
      "Bcrypt",
      "SHA256",
      "Rate Limiting",
      "Zod",
      "OWASP Fundamentals",
    ],
  },
  {
    key: "devops",
    label: "DevOps & Infrastructure",
    command: "ls ./devops",
    items: [
      "Docker",
      "Docker Compose",
      "Docker Swarm",
      "Nginx",
      "PM2",
      "Ubuntu Linux",
      "Hostinger VPS",
      "Git & GitHub",
      "CI/CD Fundamentals",
      "Domain & DNS Management",
      "Load Balancer Basics",
    ],
  },
  {
    key: "integrations",
    label: "Integrations & Payments",
    command: "ls ./integrations",
    items: [
      "Stripe",
      "Xero Accounting API",
      "Meta WhatsApp Cloud API",
      "Meta Graph API",
      "Freshdesk Ticketing & Chat API",
      "Cloudinary",
      "Multer",
    ],
  },
];

export const experience = [
  {
    role: "Executive MERN Full Stack Developer",
    company: "Softvence Alpha (a concern of Betopia Group)",
    location: "Dhaka, Bangladesh",
    period: "Nov 2025 — Aug 2026",
    points: [
      "Built and scaled PERN/MERN production applications using Next.js, Node.js, Express.js, PostgreSQL (Prisma), and MongoDB (Mongoose).",
      "Architected RESTful APIs, OAuth 2.0, Webhooks, and Socket.IO real-time systems with JWT/RBAC security.",
      "Integrated payment and messaging workflows including Stripe, Xero, Meta WhatsApp Cloud API (OTP/notifications), and Freshdesk.",
      "Containerized and deployed production services on Ubuntu VPS with Docker, Nginx, PM2, and SSL, while collaborating with international clients on requirements and production support.",
    ],
  },
  {
    role: "Junior Full Stack Developer",
    company: "Innovative IT Solutions Limited",
    location: "Dhaka, Bangladesh",
    period: "May 2025 — Oct 2025",
    points: [
      "Developed and maintained React (MERN), Laravel/PHP applications, shipping features and fixing production bugs.",
      "Implemented secure authentication, authorization, and role-based access control (RBAC).",
      "Optimized SQL/ORM database queries and implemented technical SEO best practices to boost performance.",
      "Managed cPanel hosting, domains, DNS, databases, and live server troubleshooting.",
    ],
  },
];

export const education = [
  {
    degree: "M.Sc. in Cyber Security",
    school: "Daffodil International University, Bangladesh",
    period: "Ongoing",
  },
  {
    degree: "B.Sc. in Software Engineering (Major: Cyber Security)",
    school: "Daffodil International University, Bangladesh",
    period: "Completed 2024 • CGPA: 3.03/4.00",
  },
  {
    degree: "Higher Secondary Certificate (HSC) — Science",
    school: "Holy Land College, Dinajpur, Bangladesh",
    period: "2018",
  },
  {
    degree: "Secondary School Certificate (SSC) — Science",
    school: "Boda Pilot Model School, Bangladesh",
    period: "2016",
  },
];

export const training = [
  {
    title: "System Design — Master on System Design",
    provider: "Systemflow",
    period: "Ongoing",
    topics: "Scalability, Load Balancing, Caching, Database Sharding, Message Queues, Microservices, Distributed Systems",
  },
  {
    title: "Full Stack Development (MERN) — Level 1",
    provider: "Programming Hero",
    period: "Jun 2024 — Jan 2025",
    topics: "JavaScript, React, Firebase, Node.js, Express.js, MongoDB",
  },
  {
    title: "Next Level Web Development — Level 2",
    provider: "Programming Hero",
    period: "Apr 2025 — Present",
    topics: "TypeScript, Express.js, Mongoose, PostgreSQL, Prisma, Redux, Next.js, Docker, AWS, Vitest, Jest, GraphQL",
  },
  {
    title: "Complete Linux Training Course to Get Your Dream IT Job",
    provider: "Udemy — Imran Afzal",
    period: "",
    topics: "Linux Administration, Shell Scripting, Networking, System Administration, File Permissions & Server Management",
  },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: "client" | "personal";
  role: string;
  private: boolean;
  stack: string[];
  highlights: string[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "poli-mira",
    name: "MIRA / POLI Server",
    tagline: "Headless travel CMS & booking-engine API",
    category: "client",
    role: "Backend Developer",
    private: true,
    stack: ["TypeScript", "Express 5", "Prisma", "PostgreSQL", "Redis", "Socket.IO", "Cloudinary", "Swagger", "Docker"],
    highlights: [
      "Multi-device JWT auth with hashed refresh-token session families, device fingerprinting, and brute-force lockout",
      "Headless CMS for destinations, journeys, itineraries, inclusions, pricing, and page sections",
      "Redis cache-aside layer with tag-based invalidation, cutting catalog read latency to under 20ms",
      "Dynamic OpenAPI/Swagger docs auto-generated at runtime from Zod schemas and route metadata",
      "Granular Action × Resource × Scope (OWN / ANY / OTHER) RBAC and PM2 cluster + Docker deployment",
    ],
    links: [{ label: "Live Site", href: "https://miratravel.nl" }],
  },
  {
    slug: "getsurf",
    name: "GetSurf",
    tagline: "Surf instructor & tourist marketplace backend",
    category: "client",
    role: "Backend Developer",
    private: true,
    stack: ["Node.js", "TypeScript", "Express", "Prisma", "PostgreSQL", "Redis", "Stripe", "WhatsApp Cloud API", "Socket.IO", "RabbitMQ"],
    highlights: [
      "Instructor/tourist management with lead booking and a credit-based payment system",
      "End-to-end Xero Accounting API integration — OAuth 2.0, contact sync, automated invoicing",
      "Stripe checkout through Xero invoices with webhook-driven credit balance updates",
      "Meta WhatsApp Cloud API notification workflows for OTP and transactional messaging",
      "JWT/RBAC authentication and API security hardening",
    ],
    links: [{ label: "Live Site", href: "https://get-surf.com" }],
  },
  {
    slug: "rmsym",
    name: "RMSYM",
    tagline: "Restaurant management & partner support portal",
    category: "client",
    role: "Backend Developer",
    private: true,
    stack: ["React", "Node.js", "Express", "Prisma", "PostgreSQL", "Socket.IO", "Freshdesk", "Cloudinary"],
    highlights: [
      "Role-based dashboards for partner, account-manager, and admin users with invite-based onboarding",
      "Versioned REST API (/api/v1) for restaurants, outlets, menus, and categories",
      "Freshdesk Ticketing & Chat API integration for customer support workflows",
      "Real-time support chat via Socket.IO",
      "OTP verification, password recovery, and JWT + refresh-token auth with RBAC",
    ],
    links: [{ label: "Live Site", href: "https://rmsym.com" }],
  },
  {
    slug: "direct-bazar",
    name: "Direct Bazar",
    tagline: "Multi-role e-commerce & delivery platform backend",
    category: "client",
    role: "Backend Developer",
    private: true,
    stack: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Stripe", "Socket.IO", "Cloudinary", "Firebase", "Vercel"],
    highlights: [
      "Multi-role architecture (customer / admin / driver) with JWT auth and role-based middleware",
      "Product catalog, cart, wishlist, promo codes, and full order lifecycle management",
      "Stripe checkout sessions, payment intents, and driver payout transfers",
      "Real-time chat and live delivery tracking via Socket.IO",
      "Hardened with Helmet, HPP, XSS sanitization, and rate limiting",
    ],
    links: [{ label: "Live Site", href: "https://directbazar.co.uk" }],
  },
  {
    slug: "khadija",
    name: "Khadija",
    tagline: "Fashion & lifestyle e-commerce platform",
    category: "client",
    role: "Full Stack Developer",
    private: true,
    stack: ["Laravel", "PHP", "MySQL", "Blade", "JavaScript", "Bootstrap", "cPanel"],
    highlights: [
      "Developed and maintained a production Laravel/PHP fashion e-commerce platform with RBAC/authentication, product & category management, flash sales, cart, and order/COD checkout workflows",
      "Optimized MySQL database queries, implemented technical SEO for product/collection pages, and managed live cPanel deployment, domains, and server troubleshooting",
    ],
    links: [{ label: "Live Site", href: "https://khadijabd.com" }],
  },
  {
    slug: "sydney-server",
    name: "Sydney Server",
    tagline: "Contractor & payroll management API",
    category: "client",
    role: "Backend Developer",
    private: true,
    stack: ["Node.js", "Express", "Prisma", "PostgreSQL", "Redis", "Socket.IO", "JWT", "Jest"],
    highlights: [
      "JWT access/refresh-token auth with rotation, email verification, and password reset",
      "Fine-grained role- and permission-based access control across API modules",
      "CSV-driven payroll processing: ingestion, aggregation, and pay calculation",
      "Redis-backed caching and rate limiting for performance and API resilience",
    ],
  },
  {
    slug: "evolume",
    name: "Evolume",
    tagline: "Wellness & ritual content platform",
    category: "client",
    role: "Backend Developer",
    private: true,
    stack: ["Next.js", "React", "Node.js", "Express", "Prisma", "PostgreSQL", "Docker", "Socket.IO", "Cloudinary"],
    highlights: [
      "Personalized onboarding flow, guided rituals, and journaling features for end users",
      "Admin CMS for managing rituals, subscriptions, notifications, and onboarding content",
      "JWT access/refresh-token authentication with role-based access for admins/content managers",
      "Dockerized backend with Docker Compose for consistent local & deployment environments",
    ],
  },
  {
    slug: "korie-thomas",
    name: "Korie Thomas",
    tagline: "Property CMS & marketing platform",
    category: "client",
    role: "Backend Developer",
    private: true,
    stack: ["React", "Node.js", "Express", "Prisma", "PostgreSQL", "Cloudinary", "Vercel", "Netlify"],
    highlights: [
      "Admin dashboard for editing hero banners, galleries, and content sections without touching code",
      "Cloudinary-based media upload and deletion pipeline for images and videos",
      "JWT + cookie-based auth with password reset, email verification, and role checks",
    ],
  },
  {
    slug: "think-loop",
    name: "Think Loop",
    tagline: "MERN discussion forum",
    category: "personal",
    role: "Full Stack Developer",
    private: false,
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    highlights: [
      "Full-stack MERN forum with authentication, post interactions, and admin controls",
      "Role-based access across user and admin flows",
    ],
    links: [
      { label: "Client Repo", href: "https://github.com/aaliahammedpriom/think-loop-client" },
      { label: "Server Repo", href: "https://github.com/aaliahammedpriom/think-loop-server" },
      { label: "Live Demo", href: "https://mellow-mandazi-3e1f97.netlify.app/" },
    ],
  },
  {
    slug: "handson",
    name: "HandsOn",
    tagline: "Volunteering platform",
    category: "personal",
    role: "Full Stack Developer",
    private: false,
    stack: ["React", "Node.js", "Express", "MongoDB"],
    highlights: [
      "Connects volunteers with events via event registration and contribution tracking",
      "In-app messaging between volunteers and organizers",
    ],
    links: [
      { label: "Client Repo", href: "https://github.com/aaliahammedpriom/hands-on-volunteering-platform-client" },
      { label: "Server Repo", href: "https://github.com/aaliahammedpriom/hands-on-volunteering-platform-server" },
    ],
  },
  {
    slug: "iron-wheel",
    name: "Iron Wheel",
    tagline: "Service booking website",
    category: "personal",
    role: "Full Stack Developer",
    private: false,
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    highlights: ["MERN service-booking website with JWT authentication and a full booking workflow"],
    links: [
      { label: "Client Repo", href: "https://github.com/aaliahammedpriom/iron-wheel-client" },
      { label: "Server Repo", href: "https://github.com/aaliahammedpriom/iron-wheel-server" },
      { label: "Live Demo", href: "https://elegant-fox-192e45.netlify.app/" },
    ],
  },
  {
    slug: "orchid",
    name: "Orchid",
    tagline: "Role-based dashboard website",
    category: "personal",
    role: "Full Stack Developer",
    private: false,
    stack: ["React", "Node.js", "Express", "MongoDB"],
    highlights: ["Role-based dashboards, dynamic search, and a mobile-first responsive design"],
    links: [
      { label: "Client Repo", href: "https://github.com/aaliahammedpriom/orchid-client" },
      { label: "Server Repo", href: "https://github.com/aaliahammedpriom/orchid-server" },
      { label: "Live Demo", href: "https://stirring-salamander-eeaf34.netlify.app/" },
    ],
  },
  {
    slug: "taskly",
    name: "Taskly",
    tagline: "Drag-and-drop task manager",
    category: "personal",
    role: "Full Stack Developer",
    private: false,
    stack: ["React", "Node.js", "Express", "Firebase"],
    highlights: ["Drag-and-drop task boards with Firebase authentication"],
    links: [
      { label: "Client Repo", href: "https://github.com/aaliahammedpriom/taskly-client" },
      { label: "Server Repo", href: "https://github.com/aaliahammedpriom/taskly-server" },
      { label: "Live Demo", href: "https://taskly-66.web.app/" },
    ],
  },
];

export const navSections = [
  { id: "home", label: "whoami", path: "~/home" },
  { id: "about", label: "about", path: "~/about" },
  { id: "skills", label: "skills", path: "~/skills" },
  { id: "experience", label: "experience", path: "~/career" },
  { id: "projects", label: "projects", path: "~/projects" },
  { id: "education", label: "education", path: "~/education" },
  { id: "contact", label: "contact", path: "~/contact" },
];
