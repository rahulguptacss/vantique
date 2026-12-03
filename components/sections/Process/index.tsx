"use client";

import { motion } from "framer-motion";
import {
  Compass,
  Gem,
  ShieldCheck,
  Sparkles,
  Watch,
} from "lucide-react";
import type { ProcessSectionData } from "../../types";

function getStepIcon(icon: string) {
  switch (icon.toLowerCase()) {
    case "compass":
      return <Compass className="w-5 h-5" />;
    case "watch":
      return <Watch className="w-5 h-5" />;
    case "gem":
      return <Gem className="w-5 h-5" />;
    case "sparkles":
    default:
      return <Sparkles className="w-5 h-5" />;
  }
}

export default function Process({ data }: { data: ProcessSectionData }) {
  return (
    <section
      id={data.id}
      className="relative py-12 sm:py-14 lg:py-16 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header (Dot Pill Motif Only) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#faf8f3] border border-[#c89b3c]/35 mb-3">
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

        {/* 4 Bespoke Acquisition Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.steps.map((item, idx) => (
            <motion.article
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-25px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative bg-[#faf8f3] rounded-2xl p-6 border border-[#061433]/10 hover:border-[#c89b3c] hover:bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Large Serif Watermark Step Number */}
              <span
                aria-hidden="true"
                className="font-serif text-6xl font-bold text-[#c89b3c]/18 group-hover:text-[#c89b3c]/32 transition-colors absolute top-3 right-4 select-none pointer-events-none leading-none"
              >
                {item.step}
              </span>

              <div>
                <div className="w-12 h-12 rounded-xl bg-[#061433] text-[#e2bd6b] group-hover:bg-[#c89b3c] group-hover:text-[#061433] flex items-center justify-center shadow-sm transition-colors mb-5">
                  {getStepIcon(item.icon)}
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#061433] group-hover:text-[#9f7522] transition-colors">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs sm:text-[13.5px] leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#061433]/10">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#061433]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#c89b3c] shrink-0" />
                  <span>{item.tag}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
