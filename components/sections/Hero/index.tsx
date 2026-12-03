"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Award, Gem, ShieldCheck, Star, Watch } from "lucide-react";
import type { HeroSectionData } from "../../types";
import AnimatedCounter from "../../ui/AnimatedCounter";

function getHeroFeatureIcon(icon: string) {
  switch (icon.toLowerCase()) {
    case "watch":
      return <Watch className="w-4 h-4 text-[#e2bd6b] shrink-0" />;
    case "gem":
      return <Gem className="w-4 h-4 text-[#e2bd6b] shrink-0" />;
    case "shield":
    default:
      return <ShieldCheck className="w-4 h-4 text-[#e2bd6b] shrink-0" />;
  }
}

export default function Hero({ data }: { data: HeroSectionData }) {
  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    const el = document.getElementById(href.slice(1));
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      window.history.replaceState(null, "", href);
    }
  };

  return (
    <section
      id={data.id}
      className="relative bg-[#040d24] text-white flex items-center overflow-hidden py-9 sm:py-14 lg:py-20 lg:min-h-[600px]"
    >
      {/* Full-bleed Luxury Editorial Photography (Stronger Scrim on Mobile) */}
      <div className="absolute inset-0 z-0">
        <Image
          src={data.image}
          alt={data.image_alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center] lg:object-center"
        />
        <div className="absolute inset-0 bg-[#040d24]/80 lg:bg-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040d24]/95 via-[#061433]/80 to-[#061433]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040d24] via-transparent to-[#040d24]/35" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 lg:gap-8 items-end">
          {/* Left Editorial Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 text-center lg:text-left"
          >
            {/* Single Eyebrow Motif: Fine Gold Line */}
            <div className="flex items-center justify-center lg:justify-start gap-2.5 sm:gap-3 mb-3.5 sm:mb-4">
              <span className="w-7 sm:w-10 h-[2px] bg-[#c89b3c] rounded-full shrink-0" />
              <span className="text-[11px] sm:text-sm font-semibold uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#e2bd6b]">
                {data.eyebrow}
              </span>
              <span className="lg:hidden w-7 h-[2px] bg-[#c89b3c] rounded-full shrink-0" />
            </div>

            <h1 className="font-serif text-[30px] min-[400px]:text-[34px] sm:text-5xl lg:text-[60px] font-semibold leading-[1.12] lg:leading-[1.08] tracking-tight text-white mb-4 sm:mb-5">
              <span className="block">{data.title_start}</span>
              <span className="text-[#e2bd6b]">{data.title_highlight}</span>{" "}
              <span>{data.title_end}</span>
            </h1>

            <p className="text-[13.5px] sm:text-base lg:text-lg text-slate-200/90 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-6 sm:mb-7">
              {data.description}
            </p>

            {/* Mobile Featured Showcase Frame (Uncropped Watch & Solitaire Photo on < lg) */}
            <div className="lg:hidden relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#c89b3c]/40 shadow-2xl mb-6 bg-[#061433]">
              <Image
                src={data.image}
                alt={data.image_alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040d24]/60 via-transparent to-transparent" />
            </div>

            {/* Primary & Secondary CTAs (Full-width Balanced Stack on Mobile) */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-6 sm:mb-8">
              <a
                href={data.primary_button_href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(data.primary_button_href);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#c89b3c] hover:bg-[#e2bd6b] text-[#061433] px-7 py-3.5 text-sm font-bold shadow-lg shadow-[#c89b3c]/25 transition-all group"
              >
                <span>{data.primary_button_text}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={data.secondary_button_href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(data.secondary_button_href);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#c89b3c]/55 bg-[#061433]/75 backdrop-blur-sm hover:border-[#e2bd6b] hover:bg-[#061433] text-white px-7 py-3.5 text-sm font-semibold transition-all"
              >
                <span>{data.secondary_button_text}</span>
              </a>
            </div>

            {/* Luxury Guarantees Strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-x-6 sm:gap-y-2.5 text-[11.5px] sm:text-sm text-slate-200">
              {data.features_strip.map((feat) => (
                <div
                  key={feat.text}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-[#c89b3c]/25 sm:bg-transparent sm:border-0 sm:p-0"
                >
                  {getHeroFeatureIcon(feat.icon)}
                  <span>{feat.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Provenance Card (Split 2-Col Compact Card on Mobile, Vertical Card on sm+) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-4 lg:justify-self-end w-full max-w-md lg:max-w-sm mx-auto lg:mx-0"
          >
            <div className="rounded-2xl bg-[#061433]/88 backdrop-blur-md border border-[#c89b3c]/35 p-4 sm:p-6 shadow-2xl grid grid-cols-2 sm:block gap-4 items-center">
              <div className="sm:pb-4 sm:border-b border-white/10 pr-3 sm:pr-0 border-r sm:border-r-0">
                <div className="flex items-center justify-between mb-2 sm:mb-4">
                  <div className="flex items-center gap-0.5 sm:gap-1 text-[#e2bd6b]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
                    ))}
                  </div>
                  <Award className="hidden sm:block w-5 h-5 text-[#c89b3c]" />
                </div>

                <div className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                  {data.trust_badge.rating}
                </div>
                <p className="text-[11px] sm:text-xs text-slate-300 mt-1 leading-snug">
                  {data.trust_badge.rating_text}
                </p>
              </div>

              <div className="sm:pt-4">
                <div className="text-xl sm:text-2xl font-bold text-[#e2bd6b]">
                  <AnimatedCounter value={data.trust_badge.stat_value} />
                </div>
                <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5 leading-snug">
                  {data.trust_badge.stat_text}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
