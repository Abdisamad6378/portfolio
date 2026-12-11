// Everything a visitor reads about you lives in this file.
// Change a project, certificate or contact detail here and the page updates.

export type Project = {
  name: string;
  category: string;
  description: string;
  repo: string;
  cover: string;
};

export type Certificate = {
  name: string;
  issued: string;
  image: string;
  verifyUrl: string;
};

export type Milestone = {
  date: string;
  title: string;
  text: string;
};

export const owner = {
  name: "Abdisamad Maalim Hussein",
  shortName: "Abdisamad Hussein",
  domain: "abdisamad.dev",
  city: "Nairobi",
};

const github = "https://github.com/Abdisamad6378";

const whatsappMessage = [
  "Hello Abdisamad, I came across your portfolio and would like to discuss an opportunity with you.",
  "",
  "Name:",
  "Company:",
  "Details:",
].join("\n");

export const contact = {
  email: "abdisamadhussein77@gmail.com",
  emailSubject: "Hello Abdisamad",
  whatsappNumber: "254793580640",
  whatsappDisplay: "+254 793 580 640",
  whatsappMessage,
  linkedin: "https://www.linkedin.com/in/abdisamad-hussein-816671381",
  linkedinName: "Abdisamad Hussein",
  github,
  githubHandle: "@Abdisamad6378",
};

export const mailto = (withSubject = false) =>
  `mailto:${contact.email}` +
  (withSubject ? `?subject=${encodeURIComponent(contact.emailSubject)}` : "");

export const whatsapp = (withMessage = false) =>
  `https://wa.me/${contact.whatsappNumber}` +
  (withMessage ? `?text=${encodeURIComponent(contact.whatsappMessage)}` : "");

export const projects: Project[] = [
  {
    name: "DocuGen AI",
    category: "AI documentation tool",
    description: "Turns a codebase into clean README and API docs, written with Claude.",
    repo: `${github}/Docugen-ai`,
    cover: "/images/covers/cover-docugen.webp",
  },
  {
    name: "PayLink",
    category: "M-Pesa payments API",
    description: "TypeScript API that sends M-Pesa STK push requests through Daraja.",
    repo: `${github}/paylink`,
    cover: "/images/covers/cover-paylink.webp",
  },
  {
    name: "Live Orders",
    category: "Real-time dashboard",
    description: "Order dashboard for a kitchen that updates live as new orders arrive.",
    repo: `${github}/week-10-day-2-assignment`,
    cover: "/images/covers/cover-orders.webp",
  },
  {
    name: "Research Agent",
    category: "AI agent with tools",
    description: "Node agent that answers questions with web search, a calculator and a page reader.",
    repo: `${github}/ai-agent`,
    cover: "/images/covers/cover-agent.webp",
  },
  {
    name: "M-Pesa Checkout",
    category: "Payments UI",
    description: "React checkout that takes M-Pesa payments and shows the status live.",
    repo: `${github}/week-9-day-4-assignment`,
    cover: "/images/covers/cover-checkout.webp",
  },
];

export const certificates: Certificate[] = [
  {
    name: "Back-End Web Development",
    issued: "ALX · March 2026",
    image: "/images/cert-backend.png",
    verifyUrl: "https://savanna.alxafrica.com/certificates/fT2nzx3pyY",
  },
  {
    name: "Professional Foundations",
    issued: "ALX · August 2025",
    image: "/images/cert-foundations.png",
    verifyUrl: "https://savanna.alxafrica.com/certificates/8cPzRJXyxG",
  },
];

export const journey: Milestone[] = [
  { date: "Aug 2025", title: "Professional Foundations", text: "Completed ALX Professional Foundations." },
  { date: "Mar 2026", title: "Back-End Web Development", text: "Finished the 4-month ALX Software Engineering programme." },
  { date: "Jul 2026", title: "Full-stack & AI course", text: "A project every week, starting with HTML, CSS and responsive sites." },
  { date: "Aug 2026", title: "React & first AI apps", text: "React frontends, REST APIs and an AI research agent." },
  { date: "Nov 2026", title: "Production skills", text: "Prisma, M-Pesa, Socket.IO, email and SMS, tests, CI and monitoring." },
  { date: "Dec 2026", title: "DocuGen AI", text: "Capstone: a full-stack AI documentation tool built with Claude." },
];

export const stats = [
  { label: "Focus", value: ["Full-stack TypeScript", "& AI-powered apps"] },
  { label: "Stack", value: ["React, Node, PostgreSQL"] },
  { label: "Availability", value: ["Open to junior roles"] },
  { label: "Projects shipped on GitHub", value: ["60+"] },
];

export const credits = [
  {
    title: "M-PESA agent, Nairobi",
    url: "https://www.flickr.com/photos/134037448@N03/30302946185",
    author: "wrcomms",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  {
    title: "Magnifying the Circuit Board",
    url: "https://www.flickr.com/photos/34754790@N00/4280360776",
    author: "Andrew Mason",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
];
