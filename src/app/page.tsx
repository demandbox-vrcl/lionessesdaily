import { Hero } from "@/components/home/Hero";
import { CategoryBar } from "@/components/home/CategoryBar";
import { FeaturedReview } from "@/components/home/FeaturedReview";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ReviewGrid } from "@/components/home/ReviewGrid";
import { ComparisonCTA } from "@/components/home/ComparisonCTA";
import { HomeFAQ } from "@/components/home/HomeFAQ";

const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Lionesses Daily",
  url: "https://lionessesdaily.com",
  description: "Independent supplement reviews for women who give a damn.",
  publisher: {
    "@type": "Organization",
    name: "Lionesses Daily",
    url: "https://lionessesdaily.com",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
      />
      <Hero />
      <CategoryBar />
      <FeaturedReview />
      <TrustStrip />
      <ReviewGrid />
      <ComparisonCTA />
      <HomeFAQ />
    </>
  );
}
