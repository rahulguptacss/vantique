"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Compass } from "lucide-react";
import type { AboutSectionData } from "../../types";

export default function About({ data }: { data: AboutSectionData }) {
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
      className="relative py-12 sm:py-14 lg:py-16 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Visual Atelier Composition */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="grid grid-cols-2 gap-4 items-center">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border border-[#c89b3c]/30">
                <Image
                  src={data.image_primary}
                  alt={data.image_primary_alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border border-[#061433]/15 mt-8">
                <Image
                  src={data.image_secondary}
                  alt={data.image_secondary_alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Floating Heritage Badge (Sleek Row on Mobile, Overlay Card on sm+) */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-4 sm:left-4 rounded-2xl bg-[#061433] text-white px-5 py-3.5 sm:py-4 border border-[#c89b3c]/45 shadow-2xl w-full sm:w-auto sm:max-w-[230px] flex sm:block items-center justify-between gap-4">
              <div className="font-serif text-3xl font-bold text-[#e2bd6b] leading-none shrink-0">
                {data.experience_years}
              </div>
              <p className="text-xs text-slate-200 sm:mt-1.5 leading-snug">
                {data.experience_text}
              </p>
            </div>
          </motion.div>

          {/* Right Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-5"
          >
            {/* Single Motif: Pill Dot Only */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#faf8f3] border border-[#c89b3c]/35">
              <span className="w-2 h-2 rounded-full bg-[#c89b3c]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#9f7522]">
                {data.eyebrow}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#061433] leading-tight">
              {data.title}{" "}
              <span className="text-[#a87c24]">{data.title_highlight}</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {data.description}
            </p>

            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
              {data.checklist.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 p-2.5 sm:p-0 rounded-xl bg-[#faf8f3] border border-[#c89b3c]/20 sm:bg-transparent sm:border-0"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#c89b3c] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-[#061433] leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-5">
              <a
                href={data.action_button_href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(data.action_button_href);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#061433] hover:bg-[#c89b3c] text-white hover:text-[#061433] px-6 py-3.5 sm:py-3 text-sm font-semibold transition-all group shadow-md"
              >
                <span>{data.action_button_text}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <div className="w-full sm:w-auto flex items-center justify-center sm:justify-start gap-3 px-4 py-3 sm:py-2.5 rounded-xl bg-[#faf8f3] border border-[#c89b3c]/25">
                <Compass className="w-5 h-5 text-[#c89b3c] shrink-0" />
                <div>
                  <div className="text-sm font-bold text-[#061433] leading-none">
                    {data.trust_stat_title}
                  </div>
                  <div className="text-[11px] text-slate-600 mt-0.5">
                    {data.trust_stat_subtitle}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
