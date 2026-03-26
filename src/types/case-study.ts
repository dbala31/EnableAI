export interface CaseStudy {
  slug: string;
  title: string;
  vertical: string;
  summary: string;
  challenge: string;
  solution: string;
  results: Stat[];
  testimonial?: Testimonial;
  duration: string;
  dataSources: string[];
  publishedAt: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}
