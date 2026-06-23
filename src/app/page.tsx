import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { WhoWeAreSection } from "@/components/WhoWeAreSection";
import { RegularMarketSection } from "@/components/RegularMarketSection";
import { CategoriesSection } from "@/components/CategoriesSection";
import { FeaturedStoreSection } from "@/components/FeaturedStoreSection";
import { CollectionSection } from "@/components/CollectionSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import TeamSection from "@/components/TeamSection";
import { TopCreatorsSection } from "@/components/TopCreatorsSection";
import { NewsBlogSection } from "@/components/NewsBlogSection";
import JoinTeamSection from "@/components/JoinTeamSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <WhoWeAreSection />
        <RegularMarketSection />
        <CategoriesSection />
        <FeaturedStoreSection />
        <CollectionSection />
        <HowItWorksSection />
        <TeamSection />
        <TopCreatorsSection />
        <NewsBlogSection />
        <JoinTeamSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
