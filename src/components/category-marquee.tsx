"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { CATEGORY_ICONS } from "@/lib/category-icons";
import type { MenuCategory } from "@/lib/menu-data";

export default function CategoryMarquee({ categories }: { categories: MenuCategory[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Reset transform before measuring
    gsap.set(track, { x: 0 });

    const distance = track.scrollWidth / 2;
    const tween = gsap.to(track, {
      x: -distance,
      duration: 32,
      ease: "none",
      repeat: -1,
    });

    tweenRef.current = tween;

    return () => {
      tween.kill();
    };
  }, [categories]);

  // Repeat multiple times so one half is much wider than 4K displays with zero gap
  const singleSet = categories.length > 0 ? categories : [];
  const loop = [...singleSet, ...singleSet, ...singleSet, ...singleSet, ...singleSet, ...singleSet];

  return (
    <div
      className="relative overflow-hidden border-y border-line bg-surface py-5"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
      }}
      onMouseEnter={() => tweenRef.current?.timeScale(0.35)}
      onMouseLeave={() => tweenRef.current?.timeScale(1)}
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-3 will-change-transform"
      >
        {loop.map((category, i) => (
          <Link
            key={`${category.slug}-${i}`}
            href={`/menu?cat=${category.slug}`}
            className="group flex shrink-0 items-center gap-3 border border-line bg-surface-2 px-5 py-3 transition-all duration-200 hover:border-tomato hover:bg-[#281f18]"
          >
            <span className="text-xl transition-transform duration-200 group-hover:scale-110" aria-hidden>
              {CATEGORY_ICONS[category.slug] ?? "🍕"}
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-cream group-hover:text-tomato-2">
              {category.name}
            </span>
            <span className="ml-1 text-[0.65rem] text-gold/40 group-hover:text-gold" aria-hidden>
              ✦
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
