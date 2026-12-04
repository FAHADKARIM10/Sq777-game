import { evaluate } from "@mdx-js/mdx";
import Link from "next/link";
import { Children, isValidElement, type ComponentProps, type ReactNode } from "react";
import * as runtime from "react/jsx-runtime";
import { Todo } from "@/components/Todo";
import { plainHeading, slugify } from "@/lib/content";

/** Flatten React children to plain text (for heading ids). */
function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map((c) => {
      if (typeof c === "string" || typeof c === "number") return String(c);
      if (isValidElement<{ children?: ReactNode }>(c)) return textOf(c.props.children);
      return "";
    })
    .join("");
}

const components = {
  h2: ({ children }: { children?: ReactNode }) => <h2 id={slugify(plainHeading(textOf(children)))}>{children}</h2>,
  h3: ({ children }: { children?: ReactNode }) => <h3 id={slugify(plainHeading(textOf(children)))}>{children}</h3>,
  a: ({ href = "", children, ...rest }: ComponentProps<"a">) =>
    href.startsWith("/") || href.startsWith("#") ? (
      <Link href={href}>{children}</Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    ),
  table: (props: ComponentProps<"table">) => (
    <div className="table-shell not-prose" tabIndex={0} role="region" aria-label="Table">
      <table {...props} className="data-table min-w-[520px]" />
    </div>
  ),
  Todo,
};

/**
 * Compiles and renders MDX on the server at build time. Ships zero client JS.
 * Content comes from our own repo files only (never user input).
 */
export async function Mdx({ source }: { source: string }) {
  const { default: Content } = await evaluate(source, { ...runtime, development: false });
  return <Content components={components} />;
}
