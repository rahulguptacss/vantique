"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Gem,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import type { ContactSectionData } from "../../types";

export default function Contact({ data }: { data: ContactSectionData }) {
  const [selectedService, setSelectedService] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !selectedService ||
      !subject.trim() ||
      !message.trim()
    ) {
      setError(data.form.error_required);
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 350);
  };

  const handleReset = () => {
    setSelectedService("");
    setDropdownOpen(false);
    setFirstName("");
    setLastName("");
    setPhone("");
    setEmail("");
    setSubject("");
    setMessage("");
    setError("");
    setSubmitted(false);
  };

  return (
    <section
      id={data.id}
      className="relative py-12 sm:py-14 lg:py-16 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Salon Information */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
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

            <div className="space-y-3.5">
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#faf8f3] border border-[#061433]/10">
                <MapPin className="w-5 h-5 text-[#c89b3c] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#9f7522]">
                    {data.info.address_title}
                  </div>
                  <div className="text-sm font-semibold text-[#061433] mt-0.5">
                    {data.info.address}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#faf8f3] border border-[#061433]/10">
                <Clock className="w-5 h-5 text-[#c89b3c] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#9f7522]">
                    {data.info.hours_title}
                  </div>
                  <div className="text-sm font-semibold text-[#061433] mt-0.5">
                    {data.info.hours}
                  </div>
                </div>
              </div>

              <a
                href={data.info.phone_href}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-[#faf8f3] border border-[#061433]/10 hover:border-[#c89b3c] transition-colors"
              >
                <Phone className="w-5 h-5 text-[#c89b3c] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#9f7522]">
                    {data.info.phone_title}
                  </div>
                  <div className="text-sm font-semibold text-[#061433] mt-0.5">
                    {data.info.phone}
                  </div>
                </div>
              </a>

              <a
                href={data.info.email_href}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-[#faf8f3] border border-[#061433]/10 hover:border-[#c89b3c] transition-colors"
              >
                <Mail className="w-5 h-5 text-[#c89b3c] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#9f7522]">
                    {data.info.email_title}
                  </div>
                  <div className="text-sm font-semibold text-[#061433] mt-0.5">
                    {data.info.email}
                  </div>
                </div>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#061433] text-[#e2bd6b] text-xs font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>{data.info.salon_badge}</span>
              </span>
              <span className="text-xs text-slate-500 font-medium">
                {data.info.guarantee_badge}
              </span>
            </div>
          </motion.div>

          {/* Right Concierge Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-2xl bg-[#061433] text-white p-6 sm:p-8 shadow-2xl border border-[#c89b3c]/30"
          >
            <h3 className="font-serif text-2xl font-semibold text-white">
              {data.form.form_title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              {data.form.form_subtitle}
            </p>

            {submitted ? (
              <div className="mt-7 p-7 rounded-xl border border-[#c89b3c]/40 bg-[#0a1d47]/70 text-center">
                <CheckCircle2 className="w-11 h-11 text-[#e2bd6b] mx-auto mb-3" />
                <h4 className="font-serif text-xl text-white">
                  {data.form.success_title}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-slate-200 max-w-md mx-auto">
                  {data.form.success_message}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 rounded-full bg-[#c89b3c] hover:bg-[#e2bd6b] text-[#061433] px-6 py-2.5 text-xs font-bold transition-colors cursor-pointer"
                >
                  {data.form.reset_button}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder={data.form.first_name_placeholder}
                    aria-label={data.form.first_name_placeholder}
                    className="w-full px-4 py-3 rounded-lg bg-[#040d24]/80 border border-white/15 focus:border-[#c89b3c] focus:outline-none text-sm text-white placeholder:text-slate-400"
                  />
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder={data.form.last_name_placeholder}
                    aria-label={data.form.last_name_placeholder}
                    className="w-full px-4 py-3 rounded-lg bg-[#040d24]/80 border border-white/15 focus:border-[#c89b3c] focus:outline-none text-sm text-white placeholder:text-slate-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder={data.form.phone_placeholder}
                    aria-label={data.form.phone_placeholder}
                    className="w-full px-4 py-3 rounded-lg bg-[#040d24]/80 border border-white/15 focus:border-[#c89b3c] focus:outline-none text-sm text-white placeholder:text-slate-400"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={data.form.email_placeholder}
                    aria-label={data.form.email_placeholder}
                    className="w-full px-4 py-3 rounded-lg bg-[#040d24]/80 border border-white/15 focus:border-[#c89b3c] focus:outline-none text-sm text-white placeholder:text-slate-400"
                  />
                </div>

                {/* Styled Luxury Area of Interest Dropdown Right Above Subject */}
                <div ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                    aria-label={data.form.services_label}
                    className={`w-full px-4 py-3 rounded-lg bg-[#040d24]/80 border flex items-center justify-between gap-3 text-sm transition-all cursor-pointer ${
                      dropdownOpen
                        ? "border-[#c89b3c] ring-1 ring-[#c89b3c]/35"
                        : "border-white/15 hover:border-[#c89b3c]/60"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Gem className="w-4 h-4 text-[#c89b3c] shrink-0" />
                      <span
                        className={
                          selectedService ? "text-white font-medium" : "text-slate-400"
                        }
                      >
                        {selectedService || data.form.services_placeholder}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#c89b3c] shrink-0 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        role="listbox"
                        initial={{ opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 right-0 mt-2 z-30 rounded-xl bg-[#040d24] border border-[#c89b3c]/45 shadow-2xl p-1.5 backdrop-blur-md space-y-1"
                      >
                        {data.form.services_options.map((opt) => {
                          const isSelected = selectedService === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                setSelectedService(opt);
                                setDropdownOpen(false);
                              }}
                              className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-[#c89b3c] text-[#061433] font-bold"
                                  : "text-slate-200 hover:bg-[#061433] hover:text-[#e2bd6b]"
                              }`}
                            >
                              <span>{opt}</span>
                              {isSelected && (
                                <Check className="w-4 h-4 text-[#061433] shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={data.form.subject_placeholder}
                  aria-label={data.form.subject_placeholder}
                  className="w-full px-4 py-3 rounded-lg bg-[#040d24]/80 border border-white/15 focus:border-[#c89b3c] focus:outline-none text-sm text-white placeholder:text-slate-400"
                />

                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={data.form.message_placeholder}
                  aria-label={data.form.message_placeholder}
                  className="w-full px-4 py-3 rounded-lg bg-[#040d24]/80 border border-white/15 focus:border-[#c89b3c] focus:outline-none text-sm text-white placeholder:text-slate-400 resize-none"
                />

                {error && (
                  <p className="text-xs font-medium text-[#e2bd6b]">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#c89b3c] hover:bg-[#e2bd6b] disabled:opacity-60 text-[#061433] px-7 py-3.5 text-sm font-bold transition-colors shadow-lg cursor-pointer"
                >
                  <span>
                    {loading ? data.form.submit_loading : data.form.submit_button}
                  </span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
