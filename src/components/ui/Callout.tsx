import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";

type Tone = "warning" | "danger" | "info" | "success";

const TONES: Record<Tone, { box: string; title: string; icon: IconName; tile: string }> = {
  warning: {
    box: "border-gold-400/35 bg-linear-to-br from-gold-400/12 via-gold-400/4 to-transparent",
    title: "text-gold-200",
    icon: "alert",
    tile: "gold",
  },
  danger: {
    box: "border-ruby/35 bg-linear-to-br from-ruby/12 via-ruby/4 to-transparent",
    title: "text-[#ffc2cb]",
    icon: "alert",
    tile: "ruby",
  },
  info: {
    box: "border-violet/35 bg-linear-to-br from-violet/12 via-violet/4 to-transparent",
    title: "text-[#d6cbff]",
    icon: "info",
    tile: "violet",
  },
  success: {
    box: "border-emerald/35 bg-linear-to-br from-emerald/12 via-emerald/4 to-transparent",
    title: "text-[#b5f5d8]",
    icon: "shield",
    tile: "emerald",
  },
};

/** Highlighted notice (safety, risk, info). Sits inside .prose-content via .not-prose. */
export function Callout({
  tone = "info",
  title,
  icon,
  children,
  className = "",
}: {
  tone?: Tone;
  title: string;
  icon?: IconName;
  children: ReactNode;
  className?: string;
}) {
  const t = TONES[tone];
  return (
    <aside role="note" className={`not-prose reveal flex gap-4 rounded-2xl border p-4 sm:p-5 ${t.box} ${className}`}>
      <span className="icon-tile" data-size="sm" data-tone={t.tile}>
        <Icon name={icon ?? t.icon} size={18} />
      </span>
      <div className="min-w-0 text-[0.975rem] leading-relaxed text-muted">
        <p className={`font-bold ${t.title}`}>{title}</p>
        <div className="mt-1">{children}</div>
      </div>
    </aside>
  );
}
