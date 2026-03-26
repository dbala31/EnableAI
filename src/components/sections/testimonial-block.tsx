interface TestimonialBlockProps {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export function TestimonialBlock({
  quote,
  author,
  role,
  company,
}: TestimonialBlockProps) {
  return (
    <section className="py-20">
      <blockquote className="mx-auto max-w-2xl border-l-4 border-accent pl-4">
        <p className="text-body-lg text-text italic">&ldquo;{quote}&rdquo;</p>
        <footer className="mt-4 text-sm text-text-secondary">
          {author}, {role} at {company}
        </footer>
      </blockquote>
    </section>
  );
}
