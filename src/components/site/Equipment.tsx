"use client";

import Image from "next/image";
import Reveal from "./Reveal";
import { equipment } from "@/lib/data";

export default function Equipment() {
  return (
    <section id="equipment" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* سرتیتر */}
        <Reveal className="mb-12 text-center sm:mb-16">
          <p
            className="font-brand-en text-[11px] tracking-[0.35em] text-gold/80"
            dir="ltr"
          >
            OUR EQUIPMENT
          </p>
          <h2 className="mt-2 text-3xl font-bold text-cream sm:text-4xl">
            تجهیزات حرفه‌ای ما
          </h2>
          <div className="gold-divider mt-4">
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden />
          </div>
          <p className="mt-4 max-w-2xl mx-auto text-sm leading-7 text-cream/60">
            کیفیت هر فنجان، از تجهیزاتی می‌آید که پشت میز کار می‌کنند؛ با
            برندهایی معتبر در دنیای قهوه.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {equipment.map((eq, i) => (
            <Reveal key={eq.name} delay={0.08 * i} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card/70 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_16px_44px_rgba(0,0,0,0.45)]">
                {/* تصویر دستگاه */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={eq.image}
                    alt={`${eq.name} — برند ${eq.brand} در کافی‌شاپ گندم`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={{ objectPosition: eq.pos ?? "center" }}
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#13100cbf] via-transparent to-transparent" />
                  <span
                    className="font-brand-en absolute bottom-3 right-4 rounded-full border border-gold/45 bg-[#13100ce6] px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] text-gold backdrop-blur-sm"
                    dir="ltr"
                  >
                    {eq.brand}
                  </span>
                </div>

                {/* متن */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-cream">
                    {eq.name}
                    {eq.brandFa && (
                      <span className="mr-2 text-sm font-medium text-gold">
                        ({eq.brandFa})
                      </span>
                    )}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-8 text-cream/70">
                    {eq.desc}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
