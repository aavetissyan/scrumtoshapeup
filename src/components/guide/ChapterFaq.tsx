import type { FaqItem } from "@/lib/faqs";

type ChapterFaqProps = {
  items: FaqItem[];
};

const ChapterFaq = ({ items }: ChapterFaqProps) => {
  if (!items.length) return null;

  return (
    <section
      className="my-12 border-t border-border pt-10"
      aria-labelledby="chapter-faq-heading"
    >
      <h2
        id="chapter-faq-heading"
        className="font-display text-2xl font-semibold text-foreground mb-3"
      >
        Key takeaways
      </h2>
      <p className="text-foreground/75 mb-6">
        Short answers drawn from this chapter.
      </p>
      <dl className="space-y-6">
        {items.map((item) => (
          <div key={item.question}>
            <dt className="font-semibold text-foreground mb-2">
              {item.question}
            </dt>
            <dd className="text-foreground/80 leading-relaxed m-0">
              {item.answer}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default ChapterFaq;
