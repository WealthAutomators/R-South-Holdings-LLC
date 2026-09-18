"use client";

import Image from "next/image";
import Link from "next/link";
import { featuredCollection, homepageFeaturedSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export function FeaturedCollection() {
  const products = getProductsBySlugs(homepageFeaturedSlugs);

  return (
    <section className="bg-card py-16 md:py-24">
      <Container>
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
              <Image
                src={featuredCollection.bannerImage}
                alt={featuredCollection.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <SectionHeading
              className="mb-0 mt-8"
              eyebrow="This season"
              title={featuredCollection.title}
              subtitle={featuredCollection.description}
            />
            <Button asChild className="mt-6" size="lg">
              <Link href={`/categories/${featuredCollection.categorySlug}`}>Shop Home</Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {products.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
