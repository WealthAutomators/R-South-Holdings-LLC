"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Product } from "@/types";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EditorialBandProps {
  eyebrow: string;
  title: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  image: string;
  products: Product[];
  reverse?: boolean;
  tone?: "cream" | "stone" | "sage";
}

const toneClasses = {
  cream: "bg-background",
  stone: "bg-card",
  sage: "bg-[#e4e6df]",
};

export function EditorialBand({
  eyebrow,
  title,
  description,
  ctaText,
  ctaLink,
  image,
  products,
  reverse = false,
  tone = "cream",
}: EditorialBandProps) {
  return (
    <section className={cn("py-16 md:py-24", toneClasses[tone])}>
      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-0 lg:px-0">
        <motion.div
          className={cn("relative aspect-[5/4] overflow-hidden bg-muted lg:aspect-[4/5]", reverse && "lg:order-2")}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Image src={image} alt={title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
        </motion.div>
        <div className={cn("lg:px-12 xl:px-16", reverse && "lg:order-1")}>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground">{eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl tracking-tight md:text-5xl">{title}</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">{description}</p>
          <Button asChild size="lg" className="mt-8">
            <Link href={ctaLink}>{ctaText}</Link>
          </Button>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {products.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
