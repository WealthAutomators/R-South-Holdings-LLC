"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroSlides } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  const slide = heroSlides[0];

  return (
    <section className="relative h-[calc(100svh-7rem)] min-h-[32rem] w-full overflow-hidden">
      <Image
        src={slide.image}
        alt={slide.headline}
        fill
        className="object-cover object-[center_70%]"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2c2925]/90 via-[#2c2925]/55 to-[#2c2925]/25" />
      <div className="relative flex h-full items-end">
        <div className="mx-auto w-full max-w-[1400px] px-4 pb-10 sm:px-6 md:pb-14 lg:px-8">
          <motion.div
            className="max-w-2xl text-primary-foreground [text-shadow:0_1px_18px_rgba(44,41,37,0.35)]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-primary-foreground/80">
              Contemporary living
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl">
              {slide.headline}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-primary-foreground/85 md:text-lg">
              {slide.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href={slide.ctaLink}>{slide.ctaText}</Link>
              </Button>
              {slide.secondaryCtaText && slide.secondaryCtaLink && (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-foreground"
                >
                  <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
