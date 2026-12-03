"use client";

import { useRef, ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  start?: string;
  yOffset?: number;
  staggerChildren?: boolean;
  staggerAmount?: number;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
  start = "top 88%",
  yOffset = 32,
  staggerChildren = false,
  staggerAmount = 0.12,
}: ScrollRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = wrapperRef.current;
      if (!el) return;
      const targets = staggerChildren ? el.children : el;
      const show = () => gsap.set(targets, { opacity: 1, y: 0, clearProps: "transform" });

      // Content stays in the accessibility tree the whole time: only opacity and
      // transform animate (never visibility), so screen readers, keyboard focus
      // and find-in-page always reach it.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        show();
        return;
      }

      // Skip the reveal for content that is already on screen at load, and for
      // the section an anchor link points at, so nothing arrives blank.
      const hashId = decodeURIComponent(window.location.hash.slice(1));
      const hashTarget = hashId ? document.getElementById(hashId) : null;
      const inView = el.getBoundingClientRect().top < window.innerHeight;
      if (inView || (hashTarget && (hashTarget.contains(el) || el.contains(hashTarget)))) {
        show();
        return;
      }

      gsap.fromTo(
        targets,
        { opacity: 0, y: yOffset },
        {
          opacity: 1,
          y: 0,
          duration,
          ease: "expo.out",
          delay,
          stagger: staggerChildren ? staggerAmount : 0,
          clearProps: "transform",
          scrollTrigger: { trigger: el, start, once: true },
        }
      );

      // Tabbing into hidden content reveals it immediately.
      el.addEventListener("focusin", show, { once: true });
      return () => el.removeEventListener("focusin", show);
    },
    { scope: wrapperRef }
  );

  return (
    <div ref={wrapperRef} className={className}>
      {children}
    </div>
  );
}
