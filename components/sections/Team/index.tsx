"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, type PanInfo } from "framer-motion";
import { Award, Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
import type { TeamSectionData } from "../../types";

const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;

export default function Team({ data }: { data: TeamSectionData }) {
  const members = data.members;
  const total = members.length;

  const [cardsPerView, setCardsPerView] = useState(4);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateViewport = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(4);
      }
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const shouldSlide = total > cardsPerView;
  const maxIndex = shouldSlide ? Math.max(0, total - cardsPerView) : 0;
  const clampedIndex = Math.min(currentIndex, maxIndex);

  const nextSlide = useCallback(() => {
    if (!shouldSlide) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [shouldSlide, maxIndex]);

  const prevSlide = useCallback(() => {
    if (!shouldSlide) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [shouldSlide, maxIndex]);

  useEffect(() => {
    if (!shouldSlide || isPaused || data.autoplay_ms <= 0) return;
    const timer = window.setInterval(() => {
      nextSlide();
    }, data.autoplay_ms);
    return () => window.clearInterval(timer);
  }, [shouldSlide, isPaused, data.autoplay_ms, nextSlide]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (!shouldSlide) return;
    if (info.offset.x < -40 || info.velocity.x < -250) {
      nextSlide();
    } else if (info.offset.x > 40 || info.velocity.x > 250) {
      prevSlide();
    }
  };

  return (
    <section
      id={data.id}
      className="relative py-12 sm:py-14 lg:py-16 bg-[#faf8f3] border-y border-[#061433]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.55, ease: SLIDE_EASE }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#c89b3c]/35 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#c89b3c]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#9f7522]">
              {data.eyebrow}
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#061433] leading-tight">
            {data.title}{" "}
            <span className="text-[#a87c24]">{data.title_highlight}</span>
          </h2>

          <p className="mt-2.5 text-slate-600 text-sm sm:text-base leading-relaxed">
            {data.subtitle}
          </p>
        </motion.div>

        {/* Silky Continuous Horizontal Track Slider */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div className="overflow-hidden -mx-3 py-2">
            <motion.div
              animate={{
                x: shouldSlide
                  ? `-${clampedIndex * (100 / cardsPerView)}%`
                  : "0%",
              }}
              transition={{ duration: 0.72, ease: SLIDE_EASE }}
              drag={shouldSlide ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.08}
              onDragEnd={handleDragEnd}
              className={`flex ${
                shouldSlide ? "touch-pan-y cursor-grab active:cursor-grabbing" : ""
              }`}
            >
              {members.map((member, idx) => (
                <div
                  key={member.name}
                  className="shrink-0 w-full sm:w-1/2 lg:w-1/4 px-3"
                >
                  <motion.article
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.06,
                      ease: SLIDE_EASE,
                    }}
                    whileHover={{ y: -5 }}
                    className="h-full group bg-white rounded-2xl overflow-hidden border border-[#061433]/10 hover:border-[#c89b3c] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col select-none"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#061433]">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        draggable={false}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#040d24]/75 via-transparent to-transparent" />

                      <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#061433]/85 border border-[#c89b3c]/50 text-[11px] font-semibold text-[#e2bd6b]">
                        <Award className="w-3 h-3" />
                        <span>{member.experience}</span>
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-[#061433] group-hover:text-[#9f7522] transition-colors">
                          {member.name}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-[#a87c24] uppercase tracking-wider">
                          {member.role}
                        </p>
                        <p className="mt-2.5 text-xs text-slate-600 flex items-center gap-1.5">
                          <Briefcase className="w-3.5 h-3.5 text-[#c89b3c] shrink-0" />
                          <span>{member.specialty}</span>
                        </p>
                      </div>
                    </div>
                  </motion.article>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Stationary Controls Shown When Items Exceed Viewport Capacity */}
          {shouldSlide && (
            <div className="mt-6 flex items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={prevSlide}
                aria-label={data.prev_aria}
                className="w-9 h-9 rounded-full bg-white border border-[#061433]/15 text-[#061433] hover:bg-[#061433] hover:border-[#061433] hover:text-[#e2bd6b] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => {
                  const isActive = dotIdx === clampedIndex;
                  return (
                    <button
                      key={dotIdx}
                      type="button"
                      onClick={() => setCurrentIndex(dotIdx)}
                      aria-label={members[dotIdx]?.name}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "w-6 bg-[#c89b3c]"
                          : "w-2 bg-[#061433]/20 hover:bg-[#c89b3c]/60"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label={data.next_aria}
                className="w-9 h-9 rounded-full bg-white border border-[#061433]/15 text-[#061433] hover:bg-[#061433] hover:border-[#061433] hover:text-[#e2bd6b] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
