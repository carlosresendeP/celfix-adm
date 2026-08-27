export type FirebaseWebConfig = {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
};

export type ColorToken = {
  key: string;
  label: string;
  value: string;
};

export type NavItem = { label: string; href: string };

export type HighlightItem = { icon: string; title: string; text: string };

export type StatItem = { value: number; suffix: string; label: string };

export type ServiceItem = {
  icon: string;
  title: string;
  price: string;
  text: string;
  img: string;
  tags: string[];
};

export type StepItem = { n: string; icon: string; title: string; text: string };

export type PlanItem = {
  name: string;
  price: string;
  tagline: string;
  features: string[];
  featured: boolean;
};

export type TestimonialItem = {
  name: string;
  role: string;
  text: string;
  avatar: string;
};

export type FaqItem = { q: string; a: string };

export type ContactItem = { icon: string; label: string; value: string };

export type FooterColumn = { title: string; links: string[] };

export type SiteContent = {
  updatedAt: string;
  brand: {
    name: string;
    accent: string;
    tagline: string;
    logo?: string;
  };
  colors: ColorToken[];
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    cta: string;
    rating: number;
    ratingCaption: string;
    note: string;
    experience: number;
    experienceLabel: string;
    avgTime: string;
  };
  about: {
    badge: string;
    title: string;
    missionTitle: string;
    mission: string;
    visionTitle: string;
    vision: string;
    cta: string;
    image: string;
  };
  highlights: {
    howTitle: string;
    howCta: string;
    howImage: string;
    items: HighlightItem[];
  };
  services: {
    badge: string;
    title: string;
    intro: string;
    cta: string;
    items: ServiceItem[];
  };
  brands: string[];
  process: {
    badge: string;
    title: string;
    intro: string;
    steps: StepItem[];
  };
  pricing: {
    badge: string;
    title: string;
    intro: string;
    plans: PlanItem[];
  };
  testimonials: {
    badge: string;
    title: string;
    items: TestimonialItem[];
  };
  faq: {
    badge: string;
    title: string;
    intro: string;
    items: FaqItem[];
  };
  contact: {
    badge: string;
    title: string;
    intro: string;
    items: ContactItem[];
  };
  footer: {
    blurb: string;
    columns: FooterColumn[];
  };
  nav: NavItem[];
};

export type AdminPage =
  | "dashboard"
  | "textos"
  | "cores"
  | "imagens"
  | "servicos"
  | "depoimentos"
  | "faq"
  | "planos"
  | "contato";
