"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import type { FooterData, LinkType } from "../../types";
import { renderSocialIcon } from "../../ui/SocialIcons";

interface FooterProps {
  data: FooterData;
  menuLinks: LinkType[];
}

export default function Footer({ data, menuLinks }: FooterProps) {
  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    const id = href.slice(1);
    if (id === menuLinks[0]?.href.replace("#", "")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }
    window.history.replaceState(null, "", href);
  };

  return (
    <footer className="relative bg-[#040d24] text-white pt-6 sm:pt-7 pb-5 border-t border-[#c89b3c]/25 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Top Row: Vantique Logo + Header Menu Links */}
        <div className="pb-4 flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-6">
          <a
            href={menuLinks[0]?.href ?? ""}
            onClick={(e) => {
              if (menuLinks[0]?.href?.startsWith("#")) {
                e.preventDefault();
                scrollTo(menuLinks[0].href);
              }
            }}
            aria-label={data.logo_text}
            className="inline-block shrink-0"
          >
            <div className="bg-[#faf8f3] rounded-lg px-3.5 py-1 border border-[#c89b3c]/35 inline-block shadow-sm">
              <img
                src={data.logo}
                alt={data.logo_text}
                className="h-9 sm:h-10 md:h-[42px] w-auto object-contain"
              />
            </div>
          </a>

          <ul className="flex flex-wrap items-center justify-center lg:justify-end gap-x-4 lg:gap-x-5 xl:gap-x-6 gap-y-2 text-[13px] font-medium text-slate-200">
            {menuLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    if (link.href.startsWith("#")) {
                      e.preventDefault();
                      scrollTo(link.href);
                    }
                  }}
                  className="group relative inline-block py-1 hover:text-[#e2bd6b] transition-colors whitespace-nowrap"
                >
                  <span>{link.name}</span>
                  <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#c89b3c] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Animated Horizontal Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="h-px w-full bg-[#c89b3c]/30 origin-center"
        />

        {/* Bottom 3-Column Row (Desktop) / Ordered Stack (Mobile with Copyright Last) */}
        <div className="pt-4 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-x-8 md:gap-y-2.5 items-center text-[13px] text-slate-300">
          {/* Left: Address */}
          <div className="order-1 md:order-none md:col-start-1 md:row-start-1 md:row-span-2 md:self-center flex items-start justify-center md:justify-start gap-3 text-center md:text-left">
            <MapPin className="w-4 h-4 text-[#c89b3c] shrink-0 mt-0.5" />
            <span className="max-w-[235px] leading-relaxed">{data.address}</span>
          </div>

          {/* Center Top: Circular Champagne-Gold Medallion Socials */}
          <div className="order-3 md:order-none md:col-start-2 md:row-start-1 md:self-end md:justify-self-center flex items-center justify-center gap-3 pt-1 md:pt-0">
            {data.socials.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.08 }}
                transition={{ type: "spring", stiffness: 360, damping: 20 }}
                aria-label={social.name}
                className="w-9 h-9 rounded-full border-[1.5px] border-[#c89b3c]/75 bg-[#061433] text-[#e2bd6b] hover:bg-[#c89b3c] hover:border-[#e2bd6b] hover:text-[#040d24] transition-colors flex items-center justify-center shadow-sm"
              >
                {renderSocialIcon(social.name, "w-4 h-4")}
              </motion.a>
            ))}
          </div>

          {/* Right: Email & Phone */}
          <div className="order-2 md:order-none md:col-start-3 md:row-start-1 md:row-span-2 md:self-center md:justify-self-end flex justify-center md:justify-end">
            <div className="flex flex-col items-center md:items-start gap-2">
              <a
                href={data.email_href}
                className="inline-flex items-center gap-3 hover:text-[#e2bd6b] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#c89b3c] shrink-0" />
                <span>{data.email}</span>
              </a>
              <a
                href={data.phone_href}
                className="inline-flex items-center gap-3 hover:text-[#e2bd6b] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#c89b3c] fill-[#c89b3c] shrink-0" />
                <span>{data.phone}</span>
              </a>
            </div>
          </div>

          {/* Center Bottom (Desktop) / Strictly Last (Mobile): Copyright with Lestow URL */}
          <p className="order-4 md:order-none md:col-start-1 md:col-span-3 md:row-start-2 md:self-start md:justify-self-center text-center text-[12.5px] text-slate-300 tracking-wide pt-2 md:pt-0">
            {data.copyright}{" "}
            <a
              href={data.powered_by.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#e2bd6b] hover:underline font-medium transition-colors"
            >
              {data.powered_by.name}
            </a>
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
