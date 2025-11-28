import Hero from "@/components/Hero";
import ProductSpinner from "@/components/ProductSpinner";
import FeaturedDrops from "@/components/FeaturedDrops";
import TechSpecs from "@/components/TechSpecs";
import SocialProof from "@/components/SocialProof";
import SectionDivider from "@/components/SectionDivider";

export default function Home() {
  return (
    <main className="bg-onyx">
      <Hero />
      <SectionDivider text="Flagship Model" />
      <ProductSpinner />
      <SectionDivider text="New Arrivals" />
      <FeaturedDrops />
      <SectionDivider text="Technology" />
      <TechSpecs />
      <SectionDivider text="Community" />
      <SocialProof />
    </main>
  );
}
