import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema, type QA } from "@/lib/schema";

type Props = {
  items: readonly QA[];
  title?: string;
  /** Emit FAQPage JSON-LD from the same data. Only one FAQ block per page should. */
  schema?: boolean;
  headingId?: string;
};

/**
 * Accordion on native <details>: answers are always in the server HTML,
 * and it is keyboard operable without JS.
 */
export function Faq({ items, title = "Frequently asked questions", schema = true, headingId = "faq" }: Props) {
  return (
    <section aria-labelledby={headingId}>
      {schema ? <JsonLd data={faqSchema(items)} /> : null}
      <h2 id={headingId} className="text-2xl font-bold">
        {title}
      </h2>
      <div className="mt-4 divide-y divide-border rounded-xl border border-border bg-surface">
        {items.map((qa) => (
          <details key={qa.question} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-semibold [&::-webkit-details-marker]:hidden">
              <h3 className="text-base">{qa.question}</h3>
              <span aria-hidden="true" className="text-xl text-accent transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="px-4 pb-4 leading-relaxed text-muted">{qa.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
