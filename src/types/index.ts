export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "instagram" | "dribbble" | "x" | "mail";
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  heroHeadline: string;
  heroDescription: string;
  /** Short intro shown on the desktop sidebar card, so it doesn't repeat the hero. */
  sidebarNote: string;
  /** Dedicated <title> copy — kept separate from heroHeadline so each can be tuned for its own audience (search snippet vs. on-page reading). */
  seoTitle: string;
  /** Dedicated meta description copy, ~150-160 characters. */
  seoDescription: string;
  /** Target keywords for the <meta name="keywords"> tag and general on-page content strategy. */
  keywords: string[];
  bio: string[];
  location: string;
  email: string;
  socials: SocialLink[];
  resumeUrl?: string;
}

export type NavIcon =
  | "home"
  | "clients"
  | "about"
  | "experience"
  | "projects"
  | "services"
  | "process"
  | "technologies"
  | "testimonials"
  | "contact"
  | "tips"
  | "diary";

export interface NavItem {
  id: string;
  label: string;
  /** Visible label on the mobile dock; without it the item only shows on desktop. */
  icon: NavIcon;
  /** Set when the item opens a page instead of a home section. */
  href?: string;
}

export interface Metric {
  id: string;
  value: string;
  label: string;
}

export interface Client {
  id: string;
  name: string;
  projectsCount?: number;
}

export interface ExperienceItem {
  id: string;
  year: string;
  type: "work" | "education" | "certification";
  title: string;
  org: string;
  description: string;
  tech?: string[];
}

export interface Project {
  id: string;
  name: string;
  category: string;
  /** Kept for reference, not shown on the site. */
  year: string;
  description: string;
  tech?: string[];
  image: string;
  imageAlt: string;
  href?: string;
  featured?: boolean;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  /** Who the service is for, shown under the description. */
  idealFor?: string;
  icon: "code" | "globe" | "layout" | "wordpress" | "wrench" | "check" | "refresh";
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface TechnologyGroup {
  id: string;
  title: string;
  items: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
}

export interface ServicePage {
  /** `id` of the matching entry in services.ts. */
  serviceId: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  intro: string[];
  includedTitle: string;
  included: { title: string; text: string }[];
  forWhom: string[];
  /** Ids from projects.ts shown as examples; empty hides the section. */
  projectIds: string[];
  /** Shows the common objections and the site-building steps; only for site projects. */
  showProblems?: boolean;
  showProcess?: boolean;
  faq: { question: string; answer: string }[];
}

export interface Article {
  slug: string;
  category: string;
  /** Who the article is for, shown before the text. */
  audience: string;
  /** Alt text of the cover, public/images/dicas/<slug>.svg (640×400). */
  coverAlt: string;
  title: string;
  /** Up to 40 characters: " | Fernanda Tollotti" is appended. */
  seoTitle: string;
  /** Meta description and card summary, up to 155 characters. */
  description: string;
  /** ISO dates (YYYY-MM-DD). */
  publishedAt: string;
  updatedAt?: string;
  intro: string[];
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
  /** Slug of the service page suggested at the end. */
  serviceSlug: string;
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  /** Page that goes deeper into the answer. */
  link?: { href: string; label: string };
}

/** Text still to be written: shown only in draft previews, and it blocks publishing. */
export interface DiaryGap {
  gap: string;
}

export interface DiaryPhoto {
  /** public/images/diario/<file>-800.webp, <file>-1200.webp and <file>-1600.webp */
  file: string;
  width: number;
  height: number;
  alt: string;
  credit: { name: string; href: string };
}

/** `text` and `items` accept links, [text](https://...) or [text](/path), and gold highlights, **text**. */
export type DiaryBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; label: string; code: string }
  | { type: "image"; photo: DiaryPhoto; caption?: string }
  | ({ type: "gap" } & DiaryGap);

export type DiarySectionId = "problemas" | "termos" | "ia" | "profissoes";

/** One side of the "Antes / Agora" box: an optional short number, shown large, and what it means. */
export interface DiaryResult {
  figure?: string;
  text: string;
}

export interface DiaryEntry {
  /** Order written, used to sort the entries. Not shown on the site. */
  number: number;
  slug: string;
  section: DiarySectionId;
  /** Drafts show in `npm run dev` only. See README, "Diário Dev". */
  draft: boolean;
  title: string;
  /** Up to 40 characters: " | Fernanda Tollotti" is appended. */
  seoTitle: string;
  /** Meta description and card summary, up to 155 characters. */
  description: string;
  /** ISO dates (YYYY-MM-DD). */
  publishedAt: string;
  updatedAt?: string;
  cover: DiaryPhoto;
  /** Sentence shown on the card in place of the photo. */
  phrase?: string;
  /** Direct answer to the title, shown first. */
  summary: string;
  before: DiaryResult | DiaryGap;
  now: DiaryResult | DiaryGap;
  sections: { heading: string; blocks: DiaryBlock[] }[];
  sources?: { label: string; href: string }[];
}
