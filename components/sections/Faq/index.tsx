"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Minus, Plus } from "lucide-react";
import type { FaqSectionData } from "../../types";

export default function Faq({ data }: { data: FaqSectionData }) {
  const [selectedCategory, setSelectedCategory] = useState(
    data.categories[0] ?? ""
  );
  const [openIdx, setOpenIdx] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const filteredItems =
    selectedCategory === data.categories[0]
      ? data.items
      : data.items.filter((item) => item.category === selectedCategory);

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
      className="relative py-12 sm:py-14 lg:py-16 bg-[#faf8f3] border-t border-[#061433]/10 overflow-x-clip"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header: Line Motif Only */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center justify-center gap-3 text-[#9f7522] mb-3">
            <span className="w-7 h-[2px] bg-[#c89b3c] rounded-full" />
            <span className="text-xs font-bold uppercase tracking-[0.22em]">
              {data.eyebrow}
            </span>
            <span className="w-7 h-[2px] bg-[#c89b3c] rounded-full" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#061433] leading-tight">
            {data.title}{" "}
            <span className="text-[#a87c24]">{data.title_highlight}</span>
          </h2>

          <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            {data.subtitle}
          </p>
        </div>

        {/* Mobile Category Filter Dropdown (< sm) */}
        <div ref={dropdownRef} className="sm:hidden relative mb-6 max-w-xs mx-auto">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-haspopup="listbox"
            aria-expanded={mobileMenuOpen}
            className="w-full px-4 py-3 rounded-xl bg-white border border-[#c89b3c]/45 text-[#061433] text-sm font-semibold flex items-center justify-between gap-2 shadow-sm cursor-pointer"
          >
            <span className="truncate">{selectedCategory}</span>
            <ChevronDown
              className={`w-4 h-4 text-[#c89b3c] shrink-0 transition-transform duration-200 ${
                mobileMenuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                role="listbox"
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="absolute left-0 right-0 mt-2 z-30 rounded-xl bg-white border border-[#c89b3c]/45 shadow-xl p-1.5 space-y-1"
              >
                {data.categories.map((cat) => {
                  const isSelected = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setOpenIdx(0);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#061433] text-[#e2bd6b]"
                          : "text-[#061433] hover:bg-[#faf8f3]"
                      }`}
                    >
                      <span>{cat}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#c89b3c]" />}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop & Tablet Category Filter Tabs (sm+) */}
        <div className="hidden sm:flex flex-wrap items-center justify-center gap-2 mb-8">
          {data.categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setOpenIdx(0);
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#061433] border-[#061433] text-[#e2bd6b]"
                    : "bg-white border-[#061433]/12 text-[#061433] hover:border-[#c89b3c]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Accordion Items */}
        <div className="space-y-3">
          {filteredItems.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isOpen
                    ? "bg-white border-[#c89b3c]/70 shadow-md"
                    : "bg-white/80 border-[#061433]/10 hover:border-[#c89b3c]/40"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span
                    className={`text-sm sm:text-base font-bold transition-colors ${
                      isOpen ? "text-[#9f7522]" : "text-[#061433]"
                    }`}
                  >
                    {item.question}
                  </span>
                  <span className="text-[#c89b3c] shrink-0">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                    >
                      <div className="px-6 pb-5 pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom Concierge Callout */}
        <div className="mt-8 rounded-2xl bg-[#061433] text-white p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-[#c89b3c]/35">
          <div>
            <h3 className="font-serif text-lg sm:text-xl font-semibold text-white">
              {data.support_box.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {data.support_box.subtitle}
            </p>
          </div>
          <a
            href={data.support_box.button_href}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(data.support_box.button_href);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#c89b3c] hover:bg-[#e2bd6b] text-[#061433] px-5 py-2.5 text-xs font-bold whitespace-nowrap transition-colors shrink-0 group"
          >
            <span>{data.support_box.button_text}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
