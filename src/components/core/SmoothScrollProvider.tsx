"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.08,
    });
    lenisRef.current = lenis;

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const syncScrollToLocation = () => {
      let id = window.location.hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        id = "";
      }
      const target = id ? document.getElementById(id) : null;

      if (target) {
        target.scrollIntoView({ behavior: "instant", block: "start" });
      } else if (!id) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
      lenisRef.current?.scrollTo(target ? window.scrollY : 0, {
        immediate: true,
        force: true,
      });
      ScrollTrigger.refresh();
    };

    // In-page links (e.g. the sticky "on this page" nav) glide to their section,
    // respecting the section's scroll-margin; first load still jumps instantly.
    const glideToHash = () => {
      let id = window.location.hash.slice(1);
      try { id = decodeURIComponent(id); } catch { id = ""; }
      const target = id ? document.getElementById(id) : null;
      const lenis = lenisRef.current;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!target || !lenis || reduceMotion) { syncScrollToLocation(); return; }
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      lenis.scrollTo(target, { offset: -margin, duration: 0.8, force: true });
    };

    const frameId = window.requestAnimationFrame(syncScrollToLocation);
    const settledId = window.setTimeout(() => {
      if (window.location.hash) syncScrollToLocation();
    }, 200);
    window.addEventListener("hashchange", glideToHash);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(settledId);
      window.removeEventListener("hashchange", glideToHash);
    };
  }, [pathname]);

  return <>{children}</>;
}
