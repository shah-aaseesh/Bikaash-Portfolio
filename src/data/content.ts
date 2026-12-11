// All site copy lives here. Edit this file to update the website text.

export const site = {
  name: "Bikash Sah",
  role: "Youth leader & community development practitioner",
  location: "Janakpur, Nepal",
  url: "https://sah-bikash.com.np",
  description:
    "Bikash Sah is a youth leader and community development practitioner from Janakpur, Nepal, working on climate action, education and meaningful youth participation.",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "impact", label: "Impact" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

// The five chapters of the sideways journey (and the phone cards). `left` is the text position on the 1440-wide stage.
export const chapters = [
  {
    left: 200,
    kicker: "Where it began",
    title: "The passion was there. The pathways weren't.",
    text: "Growing up in Janakpur, I watched young people care deeply about their communities with no way to turn ideas into action. Closing that gap became my work.",
  },
  {
    left: 2240,
    kicker: "Education",
    title: "A library on wheels, a classroom anywhere",
    text: "With the U.S. Embassy Book Bus I brought reading circles, STEM and design thinking to 1,000+ students across Madhesh and Bagmati.",
  },
  {
    left: 3080,
    kicker: "Climate",
    title: "From Madhesh to the world's climate table",
    text: "I coordinate NYCA's youth network in Madhesh and represented Nepali youth at COY-19 and COP-29 in Baku.",
  },
  {
    left: 5120,
    kicker: "Community",
    title: "A plastic-free tomorrow, one ward at a time",
    text: "With a British Council and AYON grant, our team ran 9+ community activities and got neighbours in Janakpurdham choosing cloth over plastic.",
  },
  {
    left: 5960,
    kicker: "Today",
    title: "Girls who code, lead and build",
    text: "As Project Officer for Naveenta at Karkhana Samuha, I help adolescent girls in Kalaiya learn to code and meet women leading in tech.",
  },
];

export const hero = {
  eyebrow: ["Youth", "Education", "Climate", "Community"],
  title: "Empowering young people to lead change.",
  closing:
    "Together, let's build communities where young people are not just participants in change, but leaders of it.",
  intro:
    "I'm Bikash Sah — a youth leader and community development practitioner from Janakpur, Nepal, working on climate action, education and meaningful youth participation.",
  portrait: "/photos/leo/nepweds-com-np-155.webp",
};

export const statement =
  "I believe young people don't lack passion or potential. They lack access. My work is about closing that gap — from classrooms in Madhesh to climate negotiations in Baku — so every young person can learn, lead and create change.";

export const now = [
  { label: "Based in", value: "Janakpur, Nepal" },
  { label: "Currently", value: "Project Officer, Karkhana Samuha" },
  { label: "Focus", value: "Youth · Education · Climate" },
];

export const about = {
  photo: "/photos/leo/9.webp",
  lead: "Young people in Madhesh don't lack passion or potential. They lack access.",
  paragraphs: [
    "Growing up in Janakpur, I kept seeing the same thing: young people who cared deeply about their communities, but had few pathways to turn ideas into action. That gap between youth potential and youth opportunity is what I work to close.",
    "Today I'm a Project Officer for the Naveenta Project at Karkhana Samuha, building a more inclusive STEM future for girls in Madhesh. Before that I worked with thousands of students through the U.S. Embassy Book Bus, led the Plastic Free Tomorrow campaign, and represented Nepali youth at COY-19 and COP-29 in Baku.",
  ],
  focus: [
    "Youth leadership",
    "Education & innovative learning",
    "Climate action",
    "Community development",
    "Civic engagement",
  ],
};

export const impact = {
  metrics: [
    { value: "5,000+", label: "Young people reached", note: "Through classrooms, clubs, campaigns and conferences." },
    { value: "50+", label: "Schools & communities", note: "Across Madhesh and Bagmati provinces." },
    { value: "100+", label: "Volunteers mobilized", note: "For clean-ups, blood drives and youth events." },
    { value: "20+", label: "Youth-led campaigns", note: "On climate, plastic and civic action with NYCA." },
  ],
  pillars: [
    { title: "Education", body: "Literacy, STEM and human-centered design programs with the Book Bus and Naveenta projects." },
    { title: "Climate", body: "Nepali youth delegate to COY-19 and COP-29; network coordinator for NYCA in Madhesh." },
    { title: "Community", body: "Plastic Free Tomorrow, blood donation drives, youth conferences and volunteer leadership." },
    { title: "Opportunity", body: "Mentorship and training that turn young people into changemakers in their own right." },
  ],
};

export type Role = { title: string; org: string; period: string; note?: string };

export const experience: Role[] = [
  { title: "Project Officer, Naveenta Project", org: "Karkhana Samuha", period: "2025 — Now", note: "A gender-transformative STEM initiative in Kalaiya, Madhesh: coding and design classes, STEM clubs, and connecting adolescent girls with women role models in tech." },
  { title: "Charter President", org: "Leo Club of Janakpurdham Capital", period: "2025 — Now", note: "Founding president of a new Leo club for young volunteers in Janakpurdham." },
  { title: "Network Coordinator", org: "Nepalese Youth for Climate Action", period: "2024 — Now", note: "Led 20+ youth-led environmental campaigns and a network of 50+ youths across Madhesh; helped organize the 9th National Youth Conference on Climate Change." },
  { title: "Positive Masculinity Champion", org: "Restless Development · British Council", period: "2026", note: "A youth-led England–Nepal project redefining what it means to be a young man today, reaching 150 young people through storytelling and community action." },
  { title: "Project Lead, Plastic Free Tomorrow", org: "British Council · AYON (YCSA)", period: "2025", note: "Won a YCSA grant and led 9+ community activities across two wards of Janakpurdham, then mentored a 20-person team through Phase II." },
  { title: "Project Consultant & Fellow", org: "U.S. Embassy Book Bus", period: "2024 — 2025", note: "Reading circles, gamified learning and creative workshops for 1,000+ students across Madhesh and Bagmati." },
  { title: "Delegate", org: "COY-19 & COP-29, Baku", period: "2024", note: "Represented Nepali youth at the UN climate conference and its youth conference in Azerbaijan." },
  { title: "Youth Educator", org: "We for Change", period: "2024", note: "SRHR and HIV/AIDS workshops for 250+ grade 9 and 10 students across Madhesh." },
  { title: "Vice President, Secretary, Treasurer", org: "Leo Club of Janakpurdham", period: "2022 — 2025" },
  { title: "IT Committee Chief", org: "Leo District Council 325 F", period: "2023 — 2025" },
];

export type Project = { title: string; partners: string; image?: string };

export const projects: Project[] = [
  { title: "What It Means to Be a Young Man Today", partners: "Restless Development", image: "/photos/nyca/img-0158.webp" },
  { title: "Book Bus", partners: "Karkhana Samuha & U.S. Embassy", image: "/photos/book-bus/dsc09486.webp" },
  { title: "Plastic Free Tomorrow", partners: "AYON & British Council", image: "/photos/plastic-free/img-20251202-090245.webp" },
  { title: "Sukha Sanga Sangharsha", partners: "International Youth Day · British Council", image: "/photos/misc/dsc2802.webp" },
  { title: "9th National Youth Conference on Climate Change", partners: "NYCA", image: "/photos/nyca/dsc-0182.webp" },
  { title: "Naveenta", partners: "Karkhana Samuha & Street Child", image: "/photos/naveenta/dsc06844.webp" },
  { title: "Farmers Training at Siraha", partners: "NFGF", image: "/photos/misc/dsc4255.webp" },
  { title: "Janakpur Literature Festival", partners: "Janakpurdham", image: "/photos/leo/an7a0609.webp" },
  { title: "Manak Rang", partners: "World Mental Health Day", image: "/photos/misc/dsc-9831.webp" },
];

// Gallery filter labels (keys match the folders made by scripts/import-photos.mjs)
export const galleryCategories: Record<string, string> = {
  "book-bus": "Book Bus",
  cop29: "COY-19 & COP-29",
  "plastic-free": "Plastic Free",
  nyca: "NYCA",
  naveenta: "Naveenta",
  leo: "Leo Club",
  masculinity: "Young Men Today",
  "we-for-change": "We for Change",
  misc: "Events",
};

// A real photo pinned beside each journey chapter's drawing. x/y are on the 7200 × 900 stage.
export const chapterPhotos = [
  { src: "/photos/misc/1000069884.webp", caption: "youth conference", x: 690, y: 130, rot: -4 },
  { src: "/photos/book-bus/4y9a2917.webp", caption: "the book bus", x: 1450, y: 150, rot: 3 },
  { src: "/photos/cop29/img-20241118-wa0131.webp", caption: "COP-29, Baku", x: 3950, y: 120, rot: 4 },
  { src: "/photos/plastic-free/img-1776.webp", caption: "ward clean-up", x: 4775, y: 130, rot: -3 },
  { src: "/photos/naveenta/dsc06836.webp", caption: "Kalaiya, 2025", x: 6460, y: 120, rot: -3 },
];

// Shown first in the gallery, in this order
export const featuredPhotos = [
  "/photos/cop29/img-4617.webp",
  "/photos/book-bus/dsc09616.webp",
  "/photos/plastic-free/img-1776.webp",
  "/photos/misc/1000069884.webp",
  "/photos/naveenta/dsc06836.webp",
  "/photos/cop29/img-4354.webp",
  "/photos/nyca/dsc-3931.webp",
  "/photos/book-bus/4y9a2917.webp",
  "/photos/misc/dsc2802.webp",
  "/photos/leo/img-20250630-wa0023.webp",
  "/photos/we-for-change/img-20240922-143039.webp",
  "/photos/plastic-free/img-20251202-090245.webp",
];



export const contact = {
  emails: ["bikash4change@gmail.com", "contact@sah-bikash.com.np"],
  phone: "+977 981-5835343",
  phoneHref: "tel:+9779815835343",
  location: "Janakpurdham, Madhesh, Nepal",
  // TODO: replace with Bikash's real profile URLs
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
  ],
};
