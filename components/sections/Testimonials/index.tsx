"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import type { TestimonialsSectionData } from "../../types";

export default function Testimonials({
  data,
}: {
  data: TestimonialsSectionData;
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const items = data.items;
  const total = items.length;
  const current = items[index] ?? items[0];
  const autoplayMs = data.autoplay_ms;

  useEffect(() => {
    if (paused || total <= 1 || autoplayMs <= 0) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % total);
    }, autoplayMs);
    return () => window.clearInterval(timer);
  }, [paused, total, autoplayMs, index]);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      id={data.id}
      className="relative py-12 sm:py-14 lg:py-16 bg-[#061433] text-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Eyebrow Line Motif + Rating Summary */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#c89b3c] rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#e2bd6b]">
                {data.eyebrow}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
              {data.title}{" "}
              <span className="text-[#e2bd6b]">{data.title_highlight}</span>
            </h2>

            <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-xl">
              {data.subtitle}
            </p>
          </div>

          <div className="inline-flex items-center gap-4 px-5 py-3 rounded-2xl bg-white/5 border border-[#c89b3c]/30 shrink-0 self-start md:self-auto">
            <div>
              <div className="font-serif text-2xl font-bold text-[#e2bd6b]">
                {data.overall_rating}
              </div>
              <div className="text-[11px] text-slate-300">
                {data.reviews_count}
              </div>
            </div>
            <div className="flex items-center gap-1 text-[#c89b3c]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
          </div>
        </div>

        {/* Auto-Sliding Quote Stage (Pauses cleanly on hover) */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="rounded-2xl bg-[#0a1d47]/80 border border-[#c89b3c]/25 p-6 sm:p-10 shadow-2xl"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, x: direction * 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -30 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-8">
                <Quote className="w-8 h-8 text-[#c89b3c] mb-4 opacity-80" />
                <blockquote className="font-serif text-lg sm:text-2xl leading-relaxed text-white">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
                <div className="mt-5 flex items-center gap-2 text-[#e2bd6b]">
                  {Array.from({ length: current.rating }).map((_, sIdx) => (
                    <Star key={sIdx} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="ml-2 text-xs text-slate-300">
                    {current.acquisition}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex items-center gap-4 lg:border-l lg:border-white/10 lg:pl-8">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#c89b3c] shrink-0 bg-[#061433]">
                  <Image
                    src={current.avatar}
                    alt={current.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-serif text-lg font-semibold text-white">
                    {current.name}
                  </div>
                  <p className="text-xs text-[#e2bd6b] mt-0.5">{current.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Stationary Controls */}
          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {items.map((item, idx) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    setDirection(idx > index ? 1 : -1);
                    setIndex(idx);
                  }}
                  aria-label={item.name}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === index
                      ? "w-7 bg-[#c89b3c]"
                      : "w-2 bg-white/25 hover:bg-[#e2bd6b]/70"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={data.prev_aria}
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white hover:bg-[#c89b3c] hover:border-[#c89b3c] hover:text-[#061433] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={data.next_aria}
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white hover:bg-[#c89b3c] hover:border-[#c89b3c] hover:text-[#061433] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
