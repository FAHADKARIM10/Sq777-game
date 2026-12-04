import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema, type QA } from "@/lib/schema";

type Props = {
  items: readonly QA[];
  title?: string;
  /** Emit FAQPage JSON-LD from the same data. Only one FAQ block per page should. */
  schema?: boolean;
  headingId?: string;
  /** Small label above the title. */
  eyebrow?: string;
  /** Intro under the title. When given (or `aside`), the block uses a two-column layout on large screens. */
  description?: ReactNode;
  /** Extra content under the intro column (links, help card). */
  aside?: ReactNode;
};

/**
 * Accordion on native <details>: answers are always in the server HTML,
 * and it is keyboard operable without JS. Height animates where the
 * browser supports ::details-content; elsewhere it opens instantly.
 */
export function Faq({
  items,
  title = "Frequently asked questions",
  schema = true,
  headingId = "faq",
  eyebrow,
  description,
  aside,
}: Props) {
  const split = Boolean(description || aside);
  return (
    <section
      aria-labelledby={headingId}
      className={split ? "grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-14" : undefined}
    >
      {schema ? <JsonLd data={faqSchema(items)} /> : null}
      <div className={split ? "lg:sticky lg:top-28 lg:self-start" : undefined}>
        {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
        <h2 id={headingId} className="font-display text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
          {title}
        </h2>
        {description ? <p className="mt-4 leading-relaxed text-muted">{description}</p> : null}
        {aside}
      </div>
      <div className={`${split ? "" : "mt-6"} space-y-3`}>
        {items.map((qa, i) => (
          <details key={qa.question} className="faq-item reveal">
            <summary>
              <span aria-hidden="true" className="faq-index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[0.98rem] font-bold leading-snug text-foreground sm:text-base">{qa.question}</h3>
              <span aria-hidden="true" className="faq-icon" />
            </summary>
            <div className="faq-answer px-4 pb-5 sm:px-6 sm:pl-[3.4rem]">
              <p className="border-t border-white/6 pt-4 leading-relaxed text-muted">{qa.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
