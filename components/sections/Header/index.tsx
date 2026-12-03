"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import type { HeaderData } from "../../types";

export default function Header({ data }: { data: HeaderData }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(data.links[0]?.href ?? "");
  const [scrolled, setScrolled] = useState(false);
  const isClickScrolling = useRef(false);

  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    setActive(href);
    isClickScrolling.current = true;
    setOpen(false);

    const id = href.slice(1);
    const headerOffset = 80;

    if (id === data.links[0]?.href.replace("#", "")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }

    window.history.replaceState(null, "", href);

    window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 850);
  };

  useEffect(() => {
    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        setScrolled(window.scrollY > 24);
        if (isClickScrolling.current) return;

        const marker = window.scrollY + 130;
        for (let i = data.links.length - 1; i >= 0; i--) {
          const href = data.links[i].href;
          const el = document.getElementById(href.replace("#", ""));
          if (el && el.offsetTop <= marker) {
            setActive(href);
            break;
          }
        }
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [data.links]);

  return (
    <>
      {/* 1. Top Atelier Strip (Hidden on mobile; visible md+) */}
      {data.top_bar && (
        <div className="hidden md:block relative z-40 bg-[#061433] text-slate-200 text-xs py-2.5 border-b border-[#c89b3c]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              {data.top_bar.address && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#c89b3c] shrink-0" />
                  <span>{data.top_bar.address}</span>
                </div>
              )}
              {data.top_bar.hours && (
                <div className="hidden lg:flex items-center gap-2 text-slate-300">
                  <Clock className="w-3.5 h-3.5 text-[#c89b3c] shrink-0" />
                  <span>{data.top_bar.hours}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-6">
              {data.top_bar.phone && (
                <a
                  href={data.top_bar.phone_href}
                  className="inline-flex items-center gap-2 hover:text-[#e2bd6b] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#c89b3c] shrink-0" />
                  <span>{data.top_bar.phone}</span>
                </a>
              )}
              {data.top_bar.email && (
                <a
                  href={data.top_bar.email_href}
                  className="inline-flex items-center gap-2 hover:text-[#e2bd6b] transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5 text-[#c89b3c] shrink-0" />
                  <span>{data.top_bar.email}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. Sticky Main Navbar */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 h-[72px] sm:h-[78px] flex items-center ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md shadow-[#061433]/8 border-b border-[#061433]/10"
            : "bg-white border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between gap-4">
          {/* Logo using public/logo/logo.png */}
          <a
            href={data.links[0]?.href ?? ""}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(data.links[0]?.href ?? "");
            }}
            aria-label={data.logo_text}
            className="flex items-center shrink-0 py-1"
          >
            <img
              src={data.logo}
              alt={data.logo_text}
              className="h-12 sm:h-14 md:h-[60px] w-auto object-contain"
            />
          </a>

          {/* Single-line Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
            {data.links.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className={`relative py-2 text-[13px] xl:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? "text-[#9f7522]"
                      : "text-[#061433] hover:text-[#9f7522]"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="vantique-nav-line"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#c89b3c] rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Button */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={data.button_href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(data.button_href);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#061433] hover:bg-[#c89b3c] text-white hover:text-[#061433] px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-colors shadow-sm group"
            >
              <span>{data.button_text}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? data.close_menu_aria : data.menu_toggle_aria}
              aria-expanded={open}
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-[#061433]/15 bg-[#faf8f3] text-[#061433] hover:border-[#c89b3c] hover:text-[#9f7522] transition-colors cursor-pointer"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-[#040d24]/60 backdrop-blur-xs lg:hidden"
            />
            <motion.div
              initial={{ y: "-100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 260 }}
              className="fixed top-0 inset-x-0 z-50 bg-white border-b border-slate-200 shadow-2xl p-5 sm:p-6 lg:hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <img
                  src={data.logo}
                  alt={data.logo_text}
                  className="h-12 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={data.close_menu_aria}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#faf8f3] text-[#061433]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="py-4 flex flex-col gap-1">
                {data.links.map((link) => {
                  const isActive = active === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href);
                      }}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-[#061433] text-[#e2bd6b]"
                          : "text-[#061433] hover:bg-[#faf8f3]"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col gap-2 text-xs text-slate-600">
                <a
                  href={data.phone_href}
                  className="flex items-center gap-2.5 py-2 px-3 rounded-lg bg-[#faf8f3] font-semibold text-[#061433]"
                >
                  <Phone className="w-4 h-4 text-[#c89b3c]" />
                  <span>{data.phone}</span>
                </a>
                {data.top_bar?.email && (
                  <a
                    href={data.top_bar.email_href}
                    className="flex items-center gap-2.5 py-2 px-3 rounded-lg bg-[#faf8f3]"
                  >
                    <Mail className="w-4 h-4 text-[#c89b3c]" />
                    <span>{data.top_bar.email}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
