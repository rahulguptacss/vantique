"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Award, CheckCircle2, Gem, ShieldCheck, Watch } from "lucide-react";
import type { WhyChooseUsSectionData } from "../../types";

function getPillarIcon(icon: string) {
  switch (icon.toLowerCase()) {
    case "watch":
      return <Watch className="w-5 h-5" />;
    case "gem":
      return <Gem className="w-5 h-5" />;
    case "award":
      return <Award className="w-5 h-5" />;
    case "shield":
    default:
      return <ShieldCheck className="w-5 h-5" />;
  }
}

export default function WhyChooseUs({ data }: { data: WhyChooseUsSectionData }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = data.items[activeIdx] ?? data.items[0];

  return (
    <section
      id={data.id}
      className="relative py-12 sm:py-14 lg:py-16 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Interactive Hallmarks List */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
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
            </div>

            <div className="space-y-3">
              {data.items.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-start gap-4 cursor-pointer ${
                      isActive
                        ? "bg-[#061433] border-[#c89b3c] text-white shadow-lg"
                        : "bg-[#faf8f3] border-[#061433]/10 text-[#061433] hover:border-[#c89b3c]/60"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#c89b3c] text-[#061433]"
                          : "bg-white border border-[#c89b3c]/30 text-[#9f7522]"
                      }`}
                    >
                      {getPillarIcon(item.icon)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm sm:text-base font-bold">
                          {item.title}
                        </h3>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 ${
                            isActive
                              ? "bg-[#c89b3c]/20 text-[#e2bd6b]"
                              : "bg-white text-[#9f7522]"
                          }`}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs sm:text-[13px] leading-relaxed ${
                          isActive ? "text-slate-200" : "text-slate-600"
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right High-Horology Showcase Image + Guarantee Caption */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#c89b3c]/35 bg-[#061433]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#061433]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.image || data.image}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={current.image || data.image}
                      alt={current.image_alt || data.image_alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040d24]/90 via-transparent to-transparent z-10" />
              </div>

              <div className="p-5 sm:p-6 bg-[#061433] text-white border-t border-[#c89b3c]/30">
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#e2bd6b]">
                  {data.showcase_badge}
                </div>
                <div className="mt-1.5 flex items-center gap-2.5 text-sm sm:text-base font-medium text-white">
                  <CheckCircle2 className="w-4 h-4 text-[#c89b3c] shrink-0" />
                  <span>{current.guarantee_text}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
