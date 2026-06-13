"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "@/components/ui/Icons";
import { GeometricPattern, OrnamentDivider } from "@/components/ui/Ornaments";

export function UrsFinalCTA() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".urs-cta-inner", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 82%" },
      });

      const frame = root.current.querySelector(".urs-cta-frame");
      if (frame) {
        const len = frame.getTotalLength();
        gsap.fromTo(
          frame,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 2.4,
            ease: "power2.inOut",
            scrollTrigger: { trigger: root.current, start: "top 80%" },
          }
        );
      }
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="final"
      ref={root}
      className="relative scroll-mt-24 overflow-hidden bg-shrine py-24 text-center sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <GeometricPattern opacity={0.06} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_50%,rgba(201,162,39,0.16),transparent)]" />

      <div className="container-shrine relative">
        <div className="relative mx-auto max-w-3xl rounded-3xl px-6 py-14 sm:px-12">
          {/* Drawn gold ornamental border */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 600 360"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <rect
              className="urs-cta-frame"
              x="8"
              y="8"
              width="584"
              height="344"
              rx="18"
              stroke="#c9a227"
              strokeWidth="1.5"
            />
          </svg>

          <div className="urs-cta-inner relative">
            <span className="featured-badge">75th Urs Shareef</span>
            <h2 className="heading-display mx-auto mt-6 max-w-2xl text-balance text-3xl text-ivory sm:text-5xl">
              Be part of the 75th Urs Shareef
            </h2>
            <OrnamentDivider className="mt-6" />
            <p className="mx-auto mt-6 max-w-xl font-serif text-lg italic leading-relaxed text-ivory/80 sm:text-xl">
              Join the gathering of remembrance, love, and spiritual connection.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a href="#schedule" className="btn-gold">
                View Full Schedule
                <Icon name="arrow-right" size={16} />
              </a>
              <Link href="/contact" className="btn-ghost">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
