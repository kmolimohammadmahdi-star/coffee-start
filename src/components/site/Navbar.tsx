"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { site, navItems } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  // پس‌زمینهٔ ناوبری پس از اسکرول
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // هایلایت لینک فعال بر اساس بخش قابل‌مشاهده
  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0.01, 0.25, 0.5] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // قفل اسکرول بدنه هنگام باز بودن منوی موبایل
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#13100cf2] backdrop-blur-md border-b border-border shadow-[0_6px_24px_rgba(0,0,0,0.35)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="ناوبری اصلی"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        {/* برند */}
        <button
          onClick={() => go("home")}
          className="flex items-center gap-2.5 rounded-lg py-1 pl-2 focus-visible:outline-2 focus-visible:outline-ring"
          aria-label="رفتن به ابتدای صفحه"
        >
          <Image
            src={site.logo}
            alt={site.logoAlt}
            width={40}
            height={40}
            className="h-10 w-10 rounded-full ring-1 ring-gold/50"
            priority
          />
          <span className="flex flex-col items-start leading-none">
            <span className="text-base font-bold text-cream">{site.shortNameFa}</span>
            <span className="font-brand-en mt-0.5 text-[9px] tracking-[0.18em] text-gold/80">
              GANDAM COFFEE SHOP
            </span>
          </span>
        </button>

        {/* لینک‌ها — دسکتاپ */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => go(item.id)}
                aria-current={active === item.id ? "true" : undefined}
                className={`relative whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-ring ${
                  active === item.id
                    ? "text-gold"
                    : "text-cream/80 hover:text-cream"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-px bg-gold transition-opacity duration-300 ${
                    active === item.id ? "opacity-100" : "opacity-0"
                  }`}
                />
              </button>
            </li>
          ))}
        </ul>

        {/* دکمهٔ تماس — دسکتاپ */}
        <a
          href={site.phoneHref}
          className="hidden items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-sm text-gold transition-colors hover:bg-gold/20 lg:inline-flex"
        >
          <Phone className="h-4 w-4" aria-hidden />
          <span dir="ltr" className="whitespace-nowrap">{site.phoneDisplay}</span>
        </a>

        {/* همبرگر — موبایل */}
        <button
          onClick={() => setOpen(true)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-cream transition-colors hover:bg-white/10 lg:hidden"
          aria-label="باز کردن منو"
          aria-expanded={open}
        >
          <Menu className="h-6 w-6" aria-hidden />
        </button>
      </nav>

      {/* منوی موبایل — تمام‌صفحه */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${
          open ? "" : "pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="منوی موبایل"
          className={`absolute inset-y-0 right-0 flex w-[82%] max-w-xs flex-col bg-[#1a130d] shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-border p-4">
            <span className="flex items-center gap-2">
              <Image
                src={site.logo}
                alt={site.logoAlt}
                width={36}
                height={36}
                className="h-9 w-9 rounded-full ring-1 ring-gold/50"
              />
              <span className="font-bold text-cream">{site.nameFa}</span>
            </span>
            <button
              onClick={() => setOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-cream hover:bg-white/10"
              aria-label="بستن منو"
            >
              <X className="h-6 w-6" aria-hidden />
            </button>
          </div>

          <ul className="flex-1 space-y-1 overflow-y-auto p-4">
            {navItems.map((item, i) => (
              <li key={item.id}>
                <button
                  onClick={() => go(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-right text-base transition-colors ${
                    active === item.id
                      ? "bg-gold/15 text-gold"
                      : "text-cream/85 hover:bg-white/5"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-gold/50">۰{i + 1}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="border-t border-border p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <a
              href={site.phoneHref}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gold px-4 py-3.5 font-semibold text-primary-foreground"
            >
              <Phone className="h-4 w-4" aria-hidden />
              تماس مستقیم: <span dir="ltr">{site.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
