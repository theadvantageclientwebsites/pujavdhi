import VedicPujaHero from "@/components/sections/VedicPujaHero";
import AllServicesSection from "@/components/sections/AllServicesSection";
import ProcessSection from "@/components/sections/ProcessSection";
import WhoCanBookBanner from "@/components/sections/WhoCanBookBanner";
import DivineBlessingsBanner from "@/components/sections/DivineBlessingsBanner";

export default function VedicPujaPage() {
  return (
    <>
      <VedicPujaHero />
      <AllServicesSection />
      <ProcessSection />
      <WhoCanBookBanner />
      <DivineBlessingsBanner />
    </>
  );
}
