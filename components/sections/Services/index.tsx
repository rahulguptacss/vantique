"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Crown,
  Gem,
  History,
  Settings,
  Sparkles,
  Watch,
} from "lucide-react";
import type { ServicesSectionData } from "../../types";

function getCollectionIcon(icon: string) {
  switch (icon.toLowerCase()) {
    case "watch":
      return <Watch className="w-4 h-4" />;
    case "gem":
      return <Gem className="w-4 h-4" />;
    case "sparkles":
      return <Sparkles className="w-4 h-4" />;
    case "settings":
      return <Settings className="w-4 h-4" />;
    case "history":
      return <History className="w-4 h-4" />;
    case "crown":
    default:
      return <Crown className="w-4 h-4" />;
  }
}

export default function Services({ data }: { data: ServicesSectionData }) {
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
      className="relative py-12 sm:py-14 lg:py-16 bg-[#faf8f3] border-y border-[#061433]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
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
        </div>

        {/* 6 Curated Watches & Jewellery Collections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.items.map((item, idx) => (
            <motion.a
              key={item.id}
              href={item.link_href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(item.link_href);
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-25px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className="group bg-white rounded-2xl border border-[#061433]/10 hover:border-[#c89b3c] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#061433]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040d24]/80 via-transparent to-transparent" />

                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#061433]/85 border border-[#c89b3c]/45 text-[11px] font-bold text-[#e2bd6b]">
                  {item.number}
                </span>

                <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[11px] font-bold text-[#061433]">
                  {item.tag}
                </span>

                <div className="absolute bottom-3 left-3 w-9 h-9 rounded-lg bg-[#061433] border border-[#c89b3c]/50 text-[#e2bd6b] flex items-center justify-center group-hover:bg-[#c89b3c] group-hover:text-[#061433] transition-colors">
                  {getCollectionIcon(item.icon)}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#061433] group-hover:text-[#9f7522] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-[13.5px] leading-relaxed text-slate-600 flex-1">
                  {item.description}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#061433] group-hover:text-[#9f7522] transition-colors">
                    {item.link_text}
                  </span>
                  <span className="w-7 h-7 rounded-full border border-[#061433]/20 bg-white text-[#061433] group-hover:bg-[#061433] group-hover:border-[#061433] group-hover:text-[#e2bd6b] flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Centered CTA Button */}
        <div className="mt-10 text-center">
          <a
            href={data.cta_href}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(data.cta_href);
            }}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#061433] hover:bg-[#c89b3c] text-white hover:text-[#061433] px-7 py-3.5 text-sm font-semibold shadow-md transition-colors group"
          >
            <span>{data.cta_text}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
