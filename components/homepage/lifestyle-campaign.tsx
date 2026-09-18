"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { lifestyleCampaign } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function LifestyleCampaign() {
  return (
    <section className="relative overflow-hidden py-0">
      <div className="relative min-h-[58vh] md:min-h-[68vh]">
        <Image
          src={lifestyleCampaign.image}
          alt={lifestyleCampaign.title}
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-foreground/40" />
        <div className="relative flex min-h-[58vh] items-center justify-center px-4 text-center md:min-h-[68vh]">
          <motion.div
            className="max-w-2xl text-primary-foreground"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-primary-foreground/75">
              {lifestyleCampaign.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl">{lifestyleCampaign.title}</h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-primary-foreground/85">
              {lifestyleCampaign.description}
            </p>
            <Button asChild size="lg" className="mt-8 bg-card text-foreground hover:bg-muted">
              <Link href={lifestyleCampaign.ctaLink}>{lifestyleCampaign.ctaText}</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
