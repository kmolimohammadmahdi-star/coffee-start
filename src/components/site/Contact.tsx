"use client";

import Image from "next/image";
import { Clock3, Instagram, MapPin, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-24">
      {/* پس‌زمینه */}
      <div className="absolute inset-0" aria-hidden>
        <Image
          src="/images/about.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.16]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#13100cf2] via-[#13100ce6] to-[#13100cf2]" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        {/* سرتیتر */}
        <Reveal className="mb-10 text-center sm:mb-12">
          <p
            className="font-brand-en text-[11px] tracking-[0.35em] text-gold/80"
            dir="ltr"
          >
            CONTACT US
          </p>
          <h2 className="mt-2 text-3xl font-bold text-cream sm:text-4xl">
            تماس با ما
          </h2>
          <div className="gold-divider mt-4">
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden />
          </div>
        </Reveal>

        {/* کارت تماس */}
        <Reveal>
          <div className="rounded-3xl border border-gold/30 bg-card/85 p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur-sm sm:p-10">
            {/* لوگو کوچک */}
            <Image
              src={site.logo}
              alt={site.logoAlt}
              width={88}
              height={88}
              className="mx-auto mb-4 h-20 w-20 rounded-full ring-1 ring-gold/50 sm:h-22 sm:w-22"
            />
            <h3 className="text-xl font-bold text-cream sm:text-2xl">
              {site.nameFa}
            </h3>
            <p
              className="font-brand-en mt-1.5 text-[10px] tracking-[0.3em] text-gold/75"
              dir="ltr"
            >
              {site.nameEn}
            </p>

            {/* شماره تماس + دکمه تماس مستقیم */}
            <div className="mt-7 rounded-2xl border border-border bg-background/60 p-5">
              <p className="text-xs text-cream/60">شماره تماس</p>
              <p className="mt-1.5 text-2xl font-bold tracking-widest text-gold" dir="ltr">
                {site.phoneDisplay}
              </p>
              <a
                href={site.phoneHref}
                className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gold px-8 text-base font-bold text-primary-foreground shadow-[0_8px_28px_rgba(200,160,106,0.35)] transition-all hover:-translate-y-0.5 hover:bg-gold-soft sm:w-auto sm:px-10"
                aria-label={`تماس مستقیم با کافی‌شاپ گندم به شماره ${site.phoneDisplay}`}
              >
                <Phone className="h-5 w-5" aria-hidden />
                تماس مستقیم
              </a>
            </div>

            {/* اینستاگرام و آدرس */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-gold/25 bg-background/40 p-4 text-right transition-colors hover:border-gold/60 hover:bg-gold/10"
                aria-label="صفحهٔ اینستاگرام کافی‌شاپ گندم"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold transition-transform group-hover:scale-105">
                  <Instagram className="h-4.5 w-4.5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-cream/80">
                    اینستاگرام گندم
                  </p>
                  <p
                    className="mt-0.5 truncate text-sm font-medium text-gold-soft"
                    dir="ltr"
                  >
                    @{site.instagramHandle}
                  </p>
                </div>
              </a>
              <div className="flex items-center gap-3 rounded-2xl border border-gold/25 bg-background/40 p-4 text-right">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                  <MapPin className="h-4.5 w-4.5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-cream/80">
                    آدرس کافه
                  </p>
                  <p className="mt-0.5 text-sm leading-7 text-gold-soft">
                    {site.address}
                  </p>
                </div>
              </div>
            </div>

            {/* ساعت کاری */}
            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-cream/70">
              <Clock3 className="h-4 w-4 shrink-0 text-gold/70" aria-hidden />
              <span>
                <span className="font-semibold text-gold-soft">{site.hours}</span>
                {" "}میزبان شما هستیم.
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
