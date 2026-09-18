"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { editorialShowcase } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function EditorialShowcase() {
  return (
    <section className="relative min-h-[62vh] overflow-hidden md:min-h-[70vh]">
      <Image
        src={editorialShowcase.image}
        alt={editorialShowcase.title}
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-foreground/45" />
      <div className="relative flex min-h-[62vh] items-center md:min-h-[70vh]">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-xl text-primary-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-primary-foreground/75">
              {editorialShowcase.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl">{editorialShowcase.title}</h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-primary-foreground/85">
              {editorialShowcase.description}
            </p>
            <Button asChild size="lg" className="mt-8 bg-card text-foreground hover:bg-muted">
              <Link href={editorialShowcase.ctaLink}>{editorialShowcase.ctaText}</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
