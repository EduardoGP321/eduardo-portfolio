import type { Dictionary } from "./types";

export const es: Dictionary = {
  meta: {
    title: "Eduardo Gómez Palacios — Ingeniero en Sistemas Computacionales & Full Stack Developer",
    description:
      "Portafolio profesional de Eduardo Gómez Palacios. Desarrollo de plataformas empresariales con Laravel, PHP, React y MySQL, e infraestructura tecnológica.",
  },
  nav: {
    home: "Inicio",
    about: "Sobre mí",
    experience: "Experiencia",
    projects: "Proyectos",
    contact: "Contacto",
    toggleThemeLight: "Cambiar a modo claro",
    toggleThemeDark: "Cambiar a modo oscuro",
    toggleLanguage: "Switch language to English",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  hero: {
    badge: "Disponible para proyectos y consultoría",
    name: "Eduardo Gómez Palacios",
    role: "Ingeniero en Sistemas Computacionales · Full Stack Developer",
    description:
      "Ingeniero en Sistemas Computacionales especializado en ingeniería de software, desarrollo de plataformas empresariales y administración de infraestructura tecnológica. Trabajo con Laravel, PHP, React y MySQL para construir soluciones que automatizan procesos, optimizan operaciones y resuelven problemas reales de negocio.",
    primaryCta: "Ver proyectos",
    secondaryCta: "Contactarme",
    scrollHint: "Desplázate para explorar",
  },
  about: {
    eyebrow: "Perfil profesional",
    title: "Sobre mí",
    paragraphs: [
      "Soy Ingeniero en Sistemas Computacionales con especialidad en Ingeniería de Software y más de dos años de experiencia liderando de extremo a extremo el desarrollo de software crítico para negocio y la infraestructura tecnológica.",
      "Me especializo en aplicaciones web con Laravel y PHP, arquitecturas modulares, automatización de procesos, integración de APIs y diseño de bases de datos relacionales en MySQL, complementado con interfaces modernas en React.",
      "Además, cuento con sólida experiencia en administración de servidores Linux y Windows Server (Active Directory, IIS), seguridad perimetral con Fortinet, despliegue de redes y soporte técnico multinivel.",
    ],
    highlights: [
      { label: "Experiencia", value: "+2 años en desarrollo e infraestructura" },
      { label: "Stack principal", value: "Laravel · PHP · React · MySQL" },
      { label: "Infraestructura", value: "Linux · Windows Server · Fortinet" },
      { label: "Ubicación", value: "Puebla, México" },
    ],
  },
  experience: {
    eyebrow: "Trayectoria",
    title: "Experiencia profesional",
    items: [
      {
        company: "SCALA",
        companyFull: "Supervisión, Consultoría, Asesoría y Laboratorio S.A. de C.V.",
        role: "Auxiliar de Desarrollo y Soporte de Sistemas",
        period: "Abril 2024 – Actualidad",
        location: "Puebla, México",
        highlights: [
          "Migración integral de intranet corporativa de Yii2 a Laravel 12, Livewire 3 y Flux UI, unificando más de seis módulos (inventario, resguardos, solicitudes, LDAP, mantenimiento y CMS).",
          "Desarrollo de Scaleitor, sistema de control de contratos y obra con cálculo automático de estimaciones, seguimiento físico-financiero en tiempo real y generación automatizada de reportes técnicos.",
          "Desarrollo de Inventario Carretero con Laravel 12, Filament v5, MySQL, Google Maps API y Chart.js, con roles granulares y exportación de reportes ejecutivos en Excel y PDF.",
          "Construcción del sitio corporativo SCALA en Laravel 12 con validador de certificaciones por QR, blog administrable y Google Analytics.",
          "Desarrollo del frontend del sitio web Tenek con React, Vite, GSAP y Lenis integrado a un CMS privado en Laravel, geolocalización de puntos de venta y analítica de conversiones.",
          "Desarrollo de plataforma ERP para gestión integral de proveedores con Laravel 12, Filament v5 y MySQL, coordinando flujos de aprobación entre 5 áreas y evaluación de desempeño.",
          "Administración de servidores Linux y Windows Server (Active Directory, IIS), seguridad con Fortinet, mantenimiento del sitio AMIVTAC Puebla y soporte técnico multinivel.",
        ],
      },
      {
        company: "JMC",
        companyFull: "JMC Soluciones Geotécnicas S.A. de C.V.",
        role: "Desarrollador Full Stack / Líder Técnico / Consultor",
        period: "Proyecto Freelance",
        location: "Remoto / Freelance",
        highlights: [
          "Implementación de backend y panel administrativo con Laravel 11+ y Filament v5, reduciendo en más de 50% los tiempos de captura y procesamiento de datos de laboratorio mediante Livewire 3.",
          "Programación de algoritmos en PHP para el cálculo automático de propiedades físicas del suelo e integración de gráficos analíticos en tiempo real con Chart.js.",
          "Integración de un lienzo digital interactivo (Canvas / TLDraw) en el flujo de campo para diseñar croquis de sondeos directamente desde dispositivos móviles.",
          "Diseño y optimización de modelos relacionales en MySQL con observadores globales para resguardar la integridad de la información.",
        ],
      },
      {
        company: "Proyectos Freelance Independientes",
        role: "Soporte y Mantenimiento Web (WordPress)",
        period: "Continuo",
        location: "Remoto",
        highlights: [
          "Soporte y mantenimiento integral de sitios WordPress para empresas: respaldos periódicos, optimización SEO, mejora de Core Web Vitals y aplicación de parches de seguridad.",
        ],
      },
    ],
  },
  projects: {
    eyebrow: "Trabajo seleccionado",
    title: "Proyectos destacados",
    subtitle:
      "Plataformas empresariales, sistemas de gestión y sitios web desarrollados con foco en estabilidad, automatización y experiencia de usuario.",
    viewProject: "Visitar sitio",
    items: [
      {
        id: "intranet-empresarial",
        title: "Intranet Empresarial",
        subtitle: "SCALA · Plataforma Interna",
        description:
          "Migración integral de Yii2 a Laravel 12, Livewire 3 y Flux UI, unificando más de seis módulos operativos (inventario, resguardos, solicitudes, LDAP, mantenimiento y CMS) en una sola arquitectura modular.",
        tags: ["Laravel 12", "Livewire 3", "Flux UI", "MySQL"],
      },
      {
        id: "scaleitor",
        title: "Scaleitor",
        subtitle: "SCALA · Control de Obra",
        description:
          "Sistema de control de contratos y obra con cálculo automático de estimaciones, seguimiento físico-financiero en tiempo real y generación automatizada de reportes técnicos.",
        tags: ["Laravel", "PHP", "MySQL"],
      },
      {
        id: "inventario-carretero",
        title: "Inventario Carretero",
        subtitle: "SCALA · Geolocalización & Analítica",
        description:
          "Plataforma de geolocalización con visualización de proyectos en tiempo real mediante Google Maps API, tableros con Chart.js, permisos granulares y exportación a Excel y PDF.",
        tags: ["Laravel 12", "Filament v5", "Google Maps API", "MySQL"],
      },
      {
        id: "sitio-tenek",
        title: "Sitio Web Tenek",
        subtitle: "Cervecería Tenek · Frontend & CMS",
        description:
          "Frontend animado con React, Vite, GSAP y Lenis conectado a un CMS privado en Laravel con catálogo técnico y geolocalización automatizada de puntos de venta.",
        tags: ["React", "Vite", "GSAP", "Lenis", "Laravel"],
        url: "https://cerveceriatenek.com/",
      },
      {
        id: "lims-geotecnico",
        title: "LIMS Geotécnico",
        subtitle: "JMC Soluciones Geotécnicas",
        description:
          "Sistema de gestión de información de laboratorio con automatización de cálculos de propiedades del suelo, gráficos en tiempo real y lienzo digital de campo.",
        tags: ["Laravel", "Filament", "Livewire", "PHP", "MySQL"],
      },
      {
        id: "mia-theme-v2",
        title: "Mia Theme V2",
        subtitle: "Plugin Oficial para Filament",
        description:
          "Plugin de tema publicado en el ecosistema oficial de Filament para personalizar la apariencia visual, paleta de colores y experiencia de paneles administrativos.",
        tags: ["Filament", "Laravel", "PHP", "Tailwind CSS"],
        url: "https://filamentphp.com/plugins/eduardo-gomez-palacios-mia-theme-v2",
      },
      {
        id: "sitio-scala",
        title: "Sitio Web SCALA",
        subtitle: "Sitio Corporativo & Validador QR",
        description:
          "Sitio corporativo desarrollado en Laravel 12 con animaciones, validador de certificaciones por código QR, blog administrable y seguimiento en Google Analytics.",
        tags: ["Laravel 12", "PHP", "MySQL", "Google Analytics"],
        url: "https://scalapc.com/",
      },
    ],
  },
  stack: {
    eyebrow: "Capacidades técnicas",
    title: "Stack tecnológico",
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
        title: "Bases de datos",
        items: ["MySQL"],
      },
      {
        id: "infrastructure",
        title: "Infraestructura",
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
        title: "Herramientas y servicios",
        items: ["REST APIs", "Google Maps API", "WordPress", "Git"],
      },
    ],
  },
  education: {
    eyebrow: "Formación",
    title: "Educación y certificaciones",
    degree: "Ingeniería en Sistemas Computacionales",
    specialty: "Especialidad en Ingeniería de Software",
    institution: "Instituto Tecnológico Superior de Atlixco",
    location: "Atlixco, Puebla, México",
    certificationsTitle: "Certificaciones y formación complementaria",
    certifications: [
      {
        title: "Scrum Fundamentals Certified",
        issuer: "SCRUMstudy",
      },
      {
        title: "Metodologías Ágiles para la Gestión de Proyectos",
        issuer: "Secretaría de Economía de Puebla",
      },
      {
        title: "Hacking Ético y Ciberseguridad",
        issuer: "Udemy",
      },
      {
        title: "La Inteligencia Artificial y el Sector de la Construcción",
        issuer: "AECP",
      },
    ],
    languagesTitle: "Idiomas",
    languages: ["Español — Nativo", "Inglés — B1"],
  },
  contact: {
    eyebrow: "Contacto",
    title: "Hablemos de tu proyecto",
    subtitle:
      "Si buscas desarrollar una plataforma empresarial, modernizar un sistema existente o necesitas apoyo en arquitectura e infraestructura, descarga mi CV o escríbeme directamente.",
    directEmailLabel: "Correo directo",
    locationLabel: "Ubicación",
    downloadCv: "Descargar CV",
    sendEmail: "Enviar correo",
  },
  footer: {
    rights: "Todos los derechos reservados.",
    builtWith: "Diseñado y desarrollado con enfoque en rendimiento y claridad.",
  },
};
