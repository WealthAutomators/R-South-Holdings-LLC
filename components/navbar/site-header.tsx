"use client";

import { company } from "@/data/company";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { Container } from "@/components/ui/container";
import { Navbar } from "@/components/navbar/navbar";

export function SiteHeader() {
  return (
    <div className="sticky top-0 z-50">
      <div className="bg-primary text-primary-foreground">
        <Container className="flex h-8 items-center justify-between gap-4 text-[11px] uppercase tracking-[0.16em]">
          <p className="hidden truncate sm:block">{company.tagline}</p>
          <p className="mx-auto sm:mx-0">Free shipping over ${FREE_SHIPPING_THRESHOLD}</p>
          <a href={`mailto:${company.email}`} className="hidden truncate hover:underline md:block">
            {company.email}
          </a>
        </Container>
      </div>
      <Navbar />
    </div>
  );
}
