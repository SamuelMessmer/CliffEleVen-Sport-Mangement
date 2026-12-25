"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Time-based reveals for everything marked with [data-reveal]. Elements that
 * start below the fold are hidden and shown once they scroll into view. With
 * reduced motion (or without JavaScript) nothing is ever hidden.
 */
export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pending = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("is-pending");
          pending.delete(entry.target);
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );

    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.9) {
        el.classList.add("is-pending");
        pending.add(el);
        io.observe(el);
      }
    });

    return () => {
      io.disconnect();
      pending.forEach((el) => el.classList.remove("is-pending"));
    };
  }, [pathname]);

  return null;
}
