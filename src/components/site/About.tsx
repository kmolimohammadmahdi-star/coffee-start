"use client";

import Image from "next/image";
import { Armchair, Coffee, Cog, Leaf, Users } from "lucide-react";
import Reveal from "./Reveal";
import { aboutFeatures, aboutParagraphs } from "@/lib/data";

const iconMap = {
  armchair: Armchair,
  users: Users,
  coffee: Coffee,
  leaf: Leaf,
  cog: Cog,
} as const;

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-24">
      {/* نقش پس‌زمینهٔ بسیار کم‌رنگ */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #c8a06a 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* سرتیتر */}
        <Reveal className="mb-12 text-center sm:mb-16">
          <p className="font-brand-en text-[11px] tracking-[0.35em] text-gold/80" dir="ltr">
            ABOUT US
          </p>
          <h2 className="mt-2 text-3xl font-bold text-cream sm:text-4xl">
            معرفی کافه
          </h2>
          <div className="gold-divider mt-4">
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden />
          </div>
        </Reveal>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* تصویر با قاب طلایی */}
          <Reveal className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div
              aria-hidden
              className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-2xl border border-gold/30 sm:block"
            />
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/images/about.jpg"
                alt="نوشیدنی گرم در کافی‌شاپ گندم"
                width={1600}
                height={1223}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#13100c99] via-transparent to-transparent" />
              <div className="absolute bottom-4 right-4 rounded-full border border-gold/35 bg-[#13100cd9] px-4 py-1.5 text-xs text-gold backdrop-blur-sm">
                جایی برای لحظه‌های خوب
              </div>
            </div>
          </Reveal>

          {/* متن معرفی */}
          <div>
            <Reveal>
              <h3 className="text-xl font-bold leading-9 text-cream sm:text-2xl sm:leading-10">
                گندم؛ جایی که عطر قهوه با حسِ خانه گره می‌خورد
              </h3>
            </Reveal>
            {aboutParagraphs.map((p, i) => (
              <Reveal key={i} delay={0.08 * (i + 1)}>
                <p className="mt-4 text-sm leading-8 text-cream/75 sm:text-[15px] sm:leading-9">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ویژگی‌ها */}
        <div className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {aboutFeatures.map((f, i) => {
            const Icon = iconMap[f.icon];
            return (
              <Reveal key={f.title} delay={0.06 * i}>
                <div className="group h-full rounded-2xl border border-border bg-card/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_12px_36px_rgba(0,0,0,0.35)]">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 bg-gold/10 text-gold transition-colors group-hover:bg-gold/20">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h4 className="mb-1.5 text-base font-bold text-cream">
                    {f.title}
                  </h4>
                  <p className="text-sm leading-7 text-cream/65">{f.desc}</p>
                </div>
              </Reveal>
            );
          })}

          {/* کارت شعار در سلول آخر */}
          <Reveal delay={0.3}>
            <div className="flex h-full flex-col items-start justify-center rounded-2xl border border-gold/35 bg-gradient-to-bl from-gold/15 via-card to-card p-5">
              <p className="text-lg font-bold leading-8 text-gold-soft">
                «گندم؛ جایی برای لحظه‌های خوب»
              </p>
              <p className="mt-2 text-xs leading-6 text-cream/60">
                با یک فنجان قهوهٔ عالی، هر لحظه می‌تواند خوب باشد.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
