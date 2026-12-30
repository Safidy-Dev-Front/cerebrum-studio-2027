"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Réglages de l'animation d'entrée, en secondes
const SLIDE = { duration: 1.1, stagger: 0.4 };
const LETTER = { duration: 1.1, stagger: 0.06 };
const NAV = { duration: 0.9, stagger: 0.05 };
const MAX_IMAGE_WAIT = 2500; // ms

type HeroIntroProps = { className?: string; children: React.ReactNode };

export default function HeroIntro({ className, children }: HeroIntroProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const slides = q('[data-hero="slide"]');
        const images = q<HTMLImageElement>('[data-hero="slide"] img');
        const letters = q('[data-hero="letter"]');
        const lines = q('[data-hero="line"]');

        const tl = gsap.timeline({ paused: true });

        tl.set([slides, letters, lines], { visibility: "visible" }, 0)
          // 1. Les images grandissent l'une sur l'autre, au même endroit
          .fromTo(slides, { scale: 0 }, { scale: 1, ease: "expo.inOut", ...SLIDE }, 0)
          .fromTo(images, { scale: 1.5 }, { scale: 1, ease: "expo.inOut", ...SLIDE }, 0)
          // 2. Le logo se révèle lettre par lettre, à l'horizontale
          .fromTo(letters, { xPercent: -105 }, { xPercent: 0, ease: "expo.out", ...LETTER }, "-=0.6")
          // 3. La navigation monte, ligne par ligne
          .fromTo(lines, { yPercent: 110 }, { yPercent: 0, ease: "expo.out", ...NAV }, "-=0.8");

        // On attend les images, sans bloquer l'entrée si le réseau est lent
        let cancelled = false;
        Promise.race([
          Promise.allSettled(images.map((image) => image.decode())),
          new Promise((resolve) => setTimeout(resolve, MAX_IMAGE_WAIT)),
        ]).then(() => {
          if (!cancelled) tl.play();
        });

        return () => {
          cancelled = true;
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
