import Image from "next/image";
import { Clock3, Instagram, MapPin } from "lucide-react";
import { site, navItems } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-[#100c08] pb-[max(0px,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center gap-6 text-center">
          <Image
            src={site.logo}
            alt={site.logoAlt}
            width={64}
            height={64}
            className="h-16 w-16 rounded-full ring-1 ring-gold/40"
          />
          <div>
            <p className="text-lg font-bold text-cream">{site.nameFa}</p>
            <p
              className="font-brand-en mt-1 text-[10px] tracking-[0.3em] text-gold/75"
              dir="ltr"
            >
              {site.nameEn}
            </p>
            <p className="gold-divider mt-3 text-sm text-gold-soft">
              {site.slogan}
            </p>
          </div>

          {/* ناوبری فوتر — لینک‌های واقعی به بخش‌های صفحه */}
          <nav aria-label="ناوبری فوتر">
            <ul className="flex flex-wrap items-center justify-center gap-x-1 gap-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="rounded-full px-3 py-1.5 text-sm text-cream/60 transition-colors hover:bg-white/5 hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* اطلاعات تماس: آدرس، ساعت کاری و اینستاگرام */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-sm text-cream/60">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-gold/70" aria-hidden />
              {site.address}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-4 w-4 text-gold/70" aria-hidden />
              {site.hours}
            </span>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
              aria-label="صفحهٔ اینستاگرام کافی‌شاپ گندم"
            >
              <Instagram className="h-4 w-4 text-gold/70" aria-hidden />
              <span dir="ltr">@{site.instagramHandle}</span>
            </a>
          </div>

          <p className="text-xs leading-6 text-cream/45">
            تمامی حقوق برای {site.nameFa} محفوظ است.
          </p>
        </div>
      </div>
    </footer>
  );
}
