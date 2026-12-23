export type CourseSlug =
  | "vfx-animation"
  | "video-editing"
  | "cinematography"
  | "film-direction";

export interface CurriculumWeek {
  week: number;
  title: string;
  summary: string;
}

export interface Course {
  slug: CourseSlug;
  title: string;
  shortTitle: string;
  category: string;
  level: "Foundation";
  duration: string;
  durationWeeks: number;
  regularPriceAED: number;
  offerPriceAED: number;
  pricingNote: string;
  summary: string;
  overview: string;
  tools: string[];
  toolsNote?: string;
  finalOutcome: string;
  image: string;
  imageAlt: string;
  accentLabel: string;
  curriculum: CurriculumWeek[];
  objectives: string[];
  audience: string[];
  prerequisites: string;
  faqs: { question: string; answer: string }[];
}

export interface WorkshopAgendaItem {
  duration: string;
  title: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  statusNote?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Filmmaking"
    | "Cinematography"
    | "Animation"
    | "Video Editing"
    | "Workshops"
    | "Behind the Scenes";
  image: string;
  alt: string;
  caption: string;
}
