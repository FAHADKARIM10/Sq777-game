"use client";

import { useEffect } from "react";

/**
 * Highlights the TOC link for the section currently being read by setting
 * data-active on it. Progressive enhancement: the TOC works without it.
 */
export function ScrollSpy({ navId }: { navId: string }) {
  useEffect(() => {
    const nav = document.getElementById(navId);
    if (!nav) return;
    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    const targets = links
      .map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    let current = "";
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.28;
      let active = targets[0].id;
      for (const t of targets) {
        if (t.getBoundingClientRect().top - line <= 0) active = t.id;
        else break;
      }
      // At the very bottom, a short final section can never cross the line: select it.
      const last = targets[targets.length - 1];
      if (
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 &&
        last.getBoundingClientRect().top < window.innerHeight
      ) {
        active = last.id;
      }
      if (active === current) return;
      current = active;
      for (const a of links) {
        if (decodeURIComponent(a.hash.slice(1)) === active) {
          a.setAttribute("data-active", "");
          keepVisible(a);
        } else a.removeAttribute("data-active");
      }
    };
    // When the TOC itself scrolls (long lists), keep the active link in view.
    // Scrolls only the nav box, never the page.
    const keepVisible = (a: HTMLElement) => {
      if (nav.scrollHeight <= nav.clientHeight) return;
      const top = a.offsetTop;
      const bottom = top + a.offsetHeight;
      if (top < nav.scrollTop + 48 || bottom > nav.scrollTop + nav.clientHeight - 48) {
        nav.scrollTo({ top: top - nav.clientHeight / 3, behavior: "smooth" });
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [navId]);

  return null;
}
