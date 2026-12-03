"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, Coffee, Phone } from "lucide-react";
import { site } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      {/* پس‌زمینهٔ تصویر قهوه با روکش تیره */}
      <div className="absolute inset-0" aria-hidden>
        <div className="relative h-full w-full animate-kenburns">
          <Image
            src="/images/hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#13100ce6] via-[#13100cb3] to-[#13100cf2]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#13100cd9_100%)]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 pb-24 pt-28 text-center sm:px-6"
      >
        {/* لوگو */}
        <motion.div variants={item} className="mb-6">
          <div className="relative rounded-full p-1.5 ring-1 ring-gold/40 shadow-[0_0_60px_rgba(200,160,106,0.18)]">
            <Image
              src={site.logo}
              alt={site.logoAlt}
              width={148}
              height={148}
              priority
              className="h-32 w-32 rounded-full sm:h-36 sm:w-36"
            />
          </div>
        </motion.div>

        {/* نام برند */}
        <motion.h1
          variants={item}
          className="text-6xl font-bold tracking-tight text-cream drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] sm:text-7xl"
        >
          {site.shortNameFa}
        </motion.h1>

        <motion.p
          variants={item}
          className="font-brand-en mt-3 text-xs tracking-[0.42em] text-gold sm:text-sm"
          dir="ltr"
        >
          {site.nameEn}
        </motion.p>

        {/* شعار */}
        <motion.p
          variants={item}
          className="gold-divider mt-6 text-lg font-medium text-gold-soft sm:text-xl"
        >
          {site.slogan}
        </motion.p>

        {/* معرفی کوتاه */}
        <motion.p
          variants={item}
          className="mt-5 max-w-xl text-sm leading-8 text-cream/75 sm:text-base sm:leading-8"
        >
          تجربه‌ای متفاوت از قهوه؛ آمیزه‌ای از اصالت، کیفیت و فضایی بزرگ و دلنشین.
          از اسپرسوی ایتالیایی تا دمنوش‌های گیاهی، هر فنجان در گندم داستانی دارد
          برای گفتن.
        </motion.p>

        {/* دکمه‌ها */}
        <motion.div
          variants={item}
          className="mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
        >
          <button
            onClick={() => go("menu")}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gold px-8 text-base font-bold text-primary-foreground shadow-[0_8px_28px_rgba(200,160,106,0.35)] transition-all hover:-translate-y-0.5 hover:bg-gold-soft sm:w-auto"
          >
            <Coffee className="h-5 w-5" aria-hidden />
            مشاهده منو
          </button>
          <button
            onClick={() => go("contact")}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-gold/45 bg-[#13100c99] px-8 text-base font-semibold text-gold transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold/10 sm:w-auto"
          >
            <Phone className="h-5 w-5" aria-hidden />
            تماس با ما
          </button>
        </motion.div>
      </motion.div>

      {/* نشانگر اسکرول */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        onClick={() => go("about")}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 p-2 text-gold/70 transition-colors hover:text-gold"
        aria-label="رفتن به معرفی کافه"
      >
        <ChevronDown className="h-7 w-7 animate-drift-down" aria-hidden />
      </motion.button>
    </section>
  );
}
