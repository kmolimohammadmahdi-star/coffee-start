"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CupSoda, Flame, Leaf } from "lucide-react";
import Reveal from "./Reveal";
import { formatToman } from "@/lib/format";
import { herbalTeaImage, menuCategories } from "@/lib/data";

const categoryIcons = {
  hot: Flame,
  cold: CupSoda,
  herbal: Leaf,
} as const;

export default function MenuSection() {
  const [current, setCurrent] = useState<string>("hot");
  const category = menuCategories.find((c) => c.id === current)!;

  return (
    <section id="menu" className="relative py-20 sm:py-24">
      {/* روکش تیرهٔ تفاوت بخش */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-[#191009] via-[#151009] to-[#191009]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* سرتیتر */}
        <Reveal className="mb-10 text-center sm:mb-14">
          <p className="font-brand-en text-[11px] tracking-[0.35em] text-gold/80" dir="ltr">
            OUR MENU
          </p>
          <h2 className="mt-2 text-3xl font-bold text-cream sm:text-4xl">
            منوی نوشیدنی‌ها
          </h2>
          <div className="gold-divider mt-4">
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden />
          </div>
          <p className="mt-4 text-sm text-cream/60">
            تمام قیمت‌ها به تومان است؛ انتخاب کنید و از فنجانتان لذت ببرید.
          </p>
        </Reveal>

        {/* تب‌های دسته‌بندی */}
        <Reveal className="mb-8 sm:mb-10">
          <div
            role="tablist"
            aria-label="دسته‌بندی منو"
            className="mx-auto flex max-w-xl justify-center gap-2 rounded-full border border-border bg-card/80 p-1.5 backdrop-blur-sm"
          >
            {menuCategories.map((c) => {
              const Icon = categoryIcons[c.id];
              const selected = current === c.id;
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`panel-${c.id}`}
                  id={`tab-${c.id}`}
                  onClick={() => setCurrent(c.id)}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-[13px] font-semibold transition-all sm:px-4 sm:text-sm ${
                    selected
                      ? "bg-gold text-primary-foreground shadow-[0_4px_18px_rgba(200,160,106,0.35)]"
                      : "text-cream/70 hover:text-cream"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden />
                  <span>{c.fa}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* محتوای تب فعال */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            role="tabpanel"
            id={`panel-${category.id}`}
            aria-labelledby={`tab-${category.id}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className={
              category.id === "herbal"
                ? "grid items-start gap-6 lg:grid-cols-[1fr_320px]"
                : ""
            }
          >
            <div className="rounded-3xl border border-border bg-card/70 p-5 backdrop-blur-sm sm:p-8">
              {/* عنوان دسته */}
              <div className="mb-6 flex items-baseline justify-between gap-3 border-b border-dashed border-gold/25 pb-4 sm:mb-7">
                <div>
                  <h3 className="text-xl font-bold text-gold sm:text-2xl">
                    {category.fa}
                  </h3>
                  <p className="mt-1 text-xs text-cream/55 sm:text-sm">
                    {category.tagline}
                  </p>
                </div>
                <span
                  className="font-brand-en shrink-0 text-[11px] tracking-[0.3em] text-gold/70"
                  dir="ltr"
                >
                  {category.en}
                </span>
              </div>

              {/* فهرست محصولات */}
              <ul className="grid gap-x-10 gap-y-4 sm:gap-y-5 md:grid-cols-2">
                {category.items.map((item) => (
                  <li key={item.name} className="group">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-medium text-cream transition-colors group-hover:text-gold-soft sm:text-base">
                        {item.name}
                      </span>
                      <span
                        aria-hidden
                        className="mx-1 min-w-6 flex-1 border-b border-dotted border-cream/25 transition-colors group-hover:border-gold/45"
                      />
                      <span className="shrink-0 font-semibold text-gold sm:text-[17px]">
                        {formatToman(item.price)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* تصویر دمنوش — فقط در تب دمنوش‌ها */}
            {category.id === "herbal" && (
              <div className="flex flex-col overflow-hidden rounded-3xl border border-gold/30 bg-card/70">
                <div className="relative min-h-52 flex-1">
                  <Image
                    src={herbalTeaImage}
                    alt="دمنوش گیاهی کافی‌شاپ گندم"
                    fill
                    sizes="(max-width: 1024px) 100vw, 320px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#13100ccc] via-transparent to-transparent" />
                </div>
                <div className="p-4 text-center">
                  <p className="text-sm font-bold text-cream">
                    رایحهٔ گیاهان طبیعت
                  </p>
                  <p className="mt-1.5 text-xs leading-6 text-cream/60">
                    دمنوش‌های ما از گیاهان تازه و معطر تهیه می‌شوند؛ گزینه‌ای
                    گرم و آرام‌بخش برای هر ساعت از روز.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
