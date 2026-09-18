import { HeroBanner } from "@/components/homepage/hero-banner";
import { BrandIntro } from "@/components/homepage/brand-intro";
import { CategoryCarousel } from "@/components/homepage/category-carousel";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { EditorialShowcase } from "@/components/homepage/editorial-showcase";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { SouthEdit } from "@/components/homepage/south-edit";
import { EditorialBand } from "@/components/homepage/editorial-band";
import { BestSellers } from "@/components/homepage/best-sellers";
import { LifestyleCampaign } from "@/components/homepage/lifestyle-campaign";
import { PromotionalBanner } from "@/components/homepage/promotional-banner";
import { AboutSection } from "@/components/homepage/about-section";
import { Newsletter } from "@/components/homepage/newsletter";
import { FeaturesRow } from "@/components/homepage/features-row";
import {
  everydayAway,
  everydayAwaySlugs,
  homeEntertaining,
  homeEntertainingSlugs,
} from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";

export default function HomePage() {
  const homeProducts = getProductsBySlugs(homeEntertainingSlugs);
  const awayProducts = getProductsBySlugs(everydayAwaySlugs);

  return (
    <>
      <HeroBanner />
      <BrandIntro />
      <CategoryCarousel />
      <FeaturedCollection />
      <EditorialShowcase />
      <NewArrivals />
      <SouthEdit />
      <EditorialBand
        eyebrow={homeEntertaining.eyebrow}
        title={homeEntertaining.title}
        description={homeEntertaining.description}
        ctaText={homeEntertaining.ctaText}
        ctaLink={homeEntertaining.ctaLink}
        image={homeEntertaining.image}
        products={homeProducts}
        tone="stone"
      />
      <EditorialBand
        eyebrow={everydayAway.eyebrow}
        title={everydayAway.title}
        description={everydayAway.description}
        ctaText={everydayAway.ctaText}
        ctaLink={everydayAway.ctaLink}
        image={everydayAway.image}
        products={awayProducts}
        reverse
        tone="sage"
      />
      <BestSellers />
      <LifestyleCampaign />
      <PromotionalBanner />
      <AboutSection />
      <Newsletter />
      <FeaturesRow />
    </>
  );
}
