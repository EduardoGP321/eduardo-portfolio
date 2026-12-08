import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Eduardo Gómez Palacios — Computer Systems Engineer & Full Stack Developer",
    description:
      "Professional portfolio of Eduardo Gómez Palacios. Enterprise web platforms with Laravel, PHP, React, and MySQL, plus IT infrastructure management.",
  },
  nav: {
    home: "Home",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
    toggleThemeLight: "Switch to light mode",
    toggleThemeDark: "Switch to dark mode",
    toggleLanguage: "Cambiar idioma a Español",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    badge: "Available for projects & consulting",
    name: "Eduardo Gómez Palacios",
    role: "Computer Systems Engineer · Full Stack Developer",
    description:
      "Computer Systems Engineer specialized in software engineering, enterprise platform development, and IT infrastructure administration. I work with Laravel, PHP, React, and MySQL to build solutions that automate processes, optimize operations, and solve real business challenges.",
    primaryCta: "View projects",
    secondaryCta: "Contact me",
    scrollHint: "Scroll to explore",
  },
  about: {
    eyebrow: "Professional Profile",
    title: "About me",
    paragraphs: [
      "I am a Computer Systems Engineer specializing in Software Engineering with over two years of experience leading end-to-end development of business-critical software and technology infrastructure.",
      "I specialize in building web applications with Laravel and PHP, modular architectures, process automation, API integrations, and relational database design in MySQL, paired with modern React interfaces.",
      "I also have hands-on experience administering Linux and Windows Server environments (Active Directory, IIS), Fortinet perimeter security, network deployments, and multi-level technical support.",
    ],
    highlights: [
      { label: "Experience", value: "2+ years in software & infrastructure" },
      { label: "Core Stack", value: "Laravel · PHP · React · MySQL" },
      { label: "Infrastructure", value: "Linux · Windows Server · Fortinet" },
      { label: "Location", value: "Puebla, Mexico" },
    ],
  },
  experience: {
    eyebrow: "Career",
    title: "Professional Experience",
    items: [
      {
        company: "SCALA",
        companyFull: "Supervisión, Consultoría, Asesoría y Laboratorio S.A. de C.V.",
        role: "Systems Development & Support Specialist",
        period: "April 2024 – Present",
        location: "Puebla, Mexico",
        highlights: [
          "Led the end-to-end migration of the corporate intranet from Yii2 to Laravel 12, Livewire 3, and Flux UI, unifying 6+ operational modules (inventory, asset assignments, requests, LDAP, maintenance, and CMS).",
          "Built Scaleitor, a contract and construction control system with automated estimate calculations, real-time physical-financial tracking, and automated technical reporting.",
          "Developed Road Inventory (Inventario Carretero) using Laravel 12, Filament v5, MySQL, Google Maps API, and Chart.js with granular permissions and Excel/PDF executive exports.",
          "Built the SCALA corporate website in Laravel 12 featuring a QR certification validator, manageable blog, and Google Analytics tracking.",
          "Developed the Tenek brand frontend with React, Vite, GSAP, and Lenis integrated with a private Laravel CMS, point-of-sale geolocation, and conversion analytics.",
          "Created an ERP platform for supplier lifecycle management using Laravel 12, Filament v5, and MySQL, orchestrating approval workflows across 5 departments.",
          "Administered Linux and Windows Server (Active Directory, IIS) with Fortinet security, maintained AMIVTAC Puebla web platform, and delivered multi-level technical support.",
        ],
      },
      {
        company: "JMC",
        companyFull: "JMC Soluciones Geotécnicas S.A. de C.V.",
        role: "Full Stack Developer / Tech Lead / Consultant",
        period: "Freelance Engagement",
        location: "Remote / Freelance",
        highlights: [
          "Implemented the backend and admin panel with Laravel 11+ and Filament v5, reducing laboratory data entry and processing time by over 50% using reactive Livewire 3 workflows.",
          "Developed PHP algorithms for automated calculation of physical soil properties and integrated real-time analytical charts with Chart.js.",
          "Integrated an interactive digital canvas (Canvas / TLDraw) into field workflows, enabling technicians to sketch borehole diagrams directly from mobile devices.",
          "Designed and optimized relational MySQL schemas with global model observers to safeguard backend data integrity.",
        ],
      },
      {
        company: "Independent Freelance Projects",
        role: "Web Support & Maintenance (WordPress)",
        period: "Ongoing",
        location: "Remote",
        highlights: [
          "Comprehensive maintenance for business WordPress sites, including scheduled backups, SEO and Core Web Vitals optimization, and security patching.",
        ],
      },
    ],
  },
  projects: {
    eyebrow: "Selected Work",
    title: "Featured Projects",
    subtitle:
      "Enterprise platforms, management systems, and web applications built with a focus on reliability, automation, and user experience.",
    viewProject: "Visit site",
    items: [
      {
        id: "intranet-empresarial",
        title: "Enterprise Intranet",
        subtitle: "SCALA · Internal Platform",
        description:
          "Full migration from Yii2 to Laravel 12, Livewire 3, and Flux UI, unifying more than six internal modules (inventory, asset tracking, requests, LDAP, maintenance, and CMS).",
        tags: ["Laravel 12", "Livewire 3", "Flux UI", "MySQL"],
      },
      {
        id: "scaleitor",
        title: "Scaleitor",
        subtitle: "SCALA · Contract & Construction Control",
        description:
          "Contract and construction management platform featuring automated estimate calculations, physical-financial tracking, and automated technical reporting.",
        tags: ["Laravel", "PHP", "MySQL"],
      },
      {
        id: "inventario-carretero",
        title: "Road Inventory System",
        subtitle: "SCALA · Geolocation & Analytics",
        description:
          "Geolocation platform with real-time project mapping via Google Maps API, interactive Chart.js dashboards, role-based access control, and Excel/PDF exports.",
        tags: ["Laravel 12", "Filament v5", "Google Maps API", "MySQL"],
      },
      {
        id: "sitio-tenek",
        title: "Tenek Website",
        subtitle: "Cervecería Tenek · Frontend & CMS",
        description:
          "Animated frontend built with React, Vite, GSAP, and Lenis connected to a private Laravel CMS with technical catalog and automated store geolocation.",
        tags: ["React", "Vite", "GSAP", "Lenis", "Laravel"],
        url: "https://cerveceriatenek.com/",
      },
      {
        id: "lims-geotecnico",
        title: "Geotechnical LIMS",
        subtitle: "JMC Soluciones Geotécnicas",
        description:
          "Laboratory information management system automating soil property calculations, real-time analytical charts, and mobile field sketching.",
        tags: ["Laravel", "Filament", "Livewire", "PHP", "MySQL"],
      },
      {
        id: "mia-theme-v2",
        title: "Mia Theme V2",
        subtitle: "Official Filament Theme Plugin",
        description:
          "Published Filament theme plugin designed to customize the visual appearance, color palette, and user experience of Filament admin panels.",
        tags: ["Filament", "Laravel", "PHP", "Tailwind CSS"],
        url: "https://filamentphp.com/plugins/eduardo-gomez-palacios-mia-theme-v2",
      },
      {
        id: "sitio-scala",
        title: "SCALA Corporate Website",
        subtitle: "Corporate Site & QR Validator",
        description:
          "Corporate website built with Laravel 12 featuring a QR certification validator, manageable blog module, and Google Analytics conversion tracking.",
        tags: ["Laravel 12", "PHP", "MySQL", "Google Analytics"],
        url: "https://scalapc.com/",
      },
    ],
  },
  stack: {
    eyebrow: "Capabilities",
    title: "Tech Stack",
    groups: [
      {
        id: "backend",
        title: "Backend",
        items: ["PHP", "Laravel", "Livewire"],
      },
      {
        id: "frontend",
        title: "Frontend",
        items: ["React", "JavaScript", "Tailwind CSS", "GSAP"],
      },
      {
        id: "database",
        title: "Databases",
        items: ["MySQL"],
      },
      {
        id: "infrastructure",
        title: "Infrastructure",
        items: [
          "Linux",
          "Ubuntu",
          "Windows Server",
          "IIS",
          "Active Directory",
          "Fortinet",
        ],
      },
      {
        id: "tools",
        title: "Tools & Services",
        items: ["REST APIs", "Google Maps API", "WordPress", "Git"],
      },
    ],
  },
  education: {
    eyebrow: "Background",
    title: "Education & Certifications",
    degree: "B.S. in Computer Systems Engineering",
    specialty: "Specialization in Software Engineering",
    institution: "Instituto Tecnológico Superior de Atlixco",
    location: "Atlixco, Puebla, Mexico",
    certificationsTitle: "Certifications & Additional Training",
    certifications: [
      {
        title: "Scrum Fundamentals Certified",
        issuer: "SCRUMstudy",
      },
      {
        title: "Agile Methodologies for Project Management",
        issuer: "Secretaría de Economía de Puebla",
      },
      {
        title: "Ethical Hacking & Cybersecurity",
        issuer: "Udemy",
      },
      {
        title: "Artificial Intelligence and the Construction Sector",
        issuer: "AECP",
      },
    ],
    languagesTitle: "Languages",
    languages: ["Spanish — Native", "English — B1"],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk about your project",
    subtitle:
      "If you are looking to build an enterprise platform, modernize an existing system, or need architecture and infrastructure support, download my resume or email me directly.",
    directEmailLabel: "Direct email",
    locationLabel: "Location",
    downloadCv: "Download CV",
    sendEmail: "Send email",
  },
  footer: {
    rights: "All rights reserved.",
    builtWith: "Designed and engineered with a focus on performance and clarity.",
  },
};
