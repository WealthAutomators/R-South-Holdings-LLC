"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { southEdit, southEditSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export function SouthEdit() {
  const products = getProductsBySlugs(southEditSlugs);

  return (
    <section className="bg-[#ece6d8] py-16 md:py-24">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-32"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground">
              {southEdit.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-4xl tracking-tight md:text-5xl">{southEdit.title}</h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              {southEdit.description}
            </p>
            <div className="relative mt-8 aspect-[4/5] overflow-hidden bg-muted">
              <Image
                src={southEdit.image}
                alt={southEdit.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <Button asChild size="lg" className="mt-8">
              <Link href="/shop?collection=south-edit">Shop the Edit</Link>
            </Button>
          </motion.div>
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {products.map((product, index) => (
              <div key={product.id} className="relative">
                <span className="mb-3 block text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
