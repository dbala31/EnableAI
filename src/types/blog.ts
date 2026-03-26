import type { TeamMember } from "./team";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  author: TeamMember;
  publishedAt: string;
  readingTime: string;
  tags: string[];
  content: string;
}
