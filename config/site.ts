export const siteConfig = {
  name: "Eduardo Gómez Palacios",
  shortName: "EG",
  email: "eduardogomezpalacios467@gmail.com",
  location: "Heroica Puebla de Zaragoza, México",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://localhost:3000",
  cvUrl: process.env.NEXT_PUBLIC_CV_URL?.trim() || "/cv-EG.docx",
  social: {
    github: process.env.NEXT_PUBLIC_GITHUB_URL?.trim() || "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || "",
  },
  lenis: {
    duration: 1.15,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.8,
  },
} as const;
