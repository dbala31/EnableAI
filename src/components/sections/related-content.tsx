import Link from "next/link";
import {
  Card,
  CardHeader,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface RelatedItem {
  title: string;
  description: string;
  href: string;
  tag?: string;
}

interface RelatedContentProps {
  title: string;
  items: RelatedItem[];
}

export function RelatedContent({ title, items }: RelatedContentProps) {
  return (
    <section className="py-20">
      <h2 className="mb-8 text-h2 font-semibold text-text">{title}</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {items.map((item) => (
          <Card key={item.href}>
            <CardHeader>
              {item.tag && <Badge className="w-fit">{item.tag}</Badge>}
              <h3 className="text-lg font-semibold text-text">{item.title}</h3>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-text-secondary">{item.description}</p>
              <Link
                href={item.href}
                className="mt-4 inline-flex items-center gap-1 text-sm text-accent hover:underline"
              >
                Read more &rarr;
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
