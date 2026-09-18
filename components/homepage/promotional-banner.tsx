import Image from "next/image";
import Link from "next/link";
import { promotionalBanner } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function PromotionalBanner() {
  return (
    <section className="relative min-h-[48vh] overflow-hidden md:min-h-[56vh]">
      <Image
        src={promotionalBanner.image}
        alt={promotionalBanner.title}
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-foreground/50" />
      <div className="relative flex min-h-[48vh] items-center md:min-h-[56vh]">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl text-primary-foreground">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-primary-foreground/75">
              Thoughtful Essentials
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">{promotionalBanner.title}</h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-primary-foreground/85">
              {promotionalBanner.description}
            </p>
            <Button asChild size="lg" className="mt-8 bg-card text-foreground hover:bg-muted">
              <Link href={promotionalBanner.buttonLink}>{promotionalBanner.buttonText}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
