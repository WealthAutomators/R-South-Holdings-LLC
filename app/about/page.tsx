import { company } from "@/data/company";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "About",
  description: company.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${company.name}`}
        description={company.description}
        breadcrumbs={[{ label: "About" }]}
      />

      <Container className="pb-20">
        <div className="grid items-center gap-12 py-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden bg-muted">
            <Image src="/banners/about.jpg" alt={`About ${company.name}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="A curated contemporary shop">
            <p>
              R South Holdings LLC is a lifestyle retailer for the home, the table, and the everyday.
              We look for objects that earn their keep: a mug used every morning, a bag that takes
              the weekend, a lamp that makes a room feel finished.
            </p>
            <p className="mt-4">
              The catalog is small on purpose. Nothing here is meant to shout. The point is a quieter
              kind of store — practical, considered, and comfortable to live with.
            </p>
            <p className="mt-4">
              {company.address.street}
              <br />
              {company.address.city}, {company.address.state} {company.address.zip}
            </p>
          </PageSection>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { title: "Edited, not endless", desc: "Fewer products, chosen with more attention to material, scale, and daily use." },
            { title: "Home first", desc: "Rooms, tables, and the smaller objects that hold a week together." },
            { title: "Straightforward service", desc: "Clear shipping, a 30-day return window, and a direct email when you need help." },
          ].map(({ title, desc }) => (
            <div key={title} className="border border-border bg-card p-6">
              <h3 className="font-display text-xl">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Button asChild size="lg">
            <Link href="/shop">Shop the Collection</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
