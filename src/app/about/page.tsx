import PageHero from "@/components/sections/PageHero";
import AboutPujavdhiSection from "@/components/sections/AboutPujavdhiSection";
import AboutOfferingsSection from "@/components/sections/AboutOfferingsSection";
import AboutWhySection from "@/components/sections/AboutWhySection";
import AboutVisionSection from "@/components/sections/AboutVisionSection";
import AboutMissionSection from "@/components/sections/AboutMissionSection";
import AboutStorySection from "@/components/sections/AboutStorySection";
import WhyChooseSection from "@/components/sections/WhyChooseSection";
import RefundPolicySection from "@/components/sections/RefundPolicySection";
import RefundDetailsSection from "@/components/sections/RefundDetailsSection";
import AboutBanner from "@/components/sections/AboutBanner";

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        headingBlack="About "
        headingOrange="Us"
        subtitle="Bringing Divine Blessings Closer to You"
        description={`Pujavdhi makes traditional Indian Puja services accessible, convenient, and meaningful for devotees across India and around the world.`}
        image="/about/about_us_hero.png"
        imageAlt="Pandit performing Vedic puja"
      />

      {/* ── New: Who we are + purpose ── */}
      <AboutPujavdhiSection />

      {/* ── New: What we offer (4 cards) ── */}
      <AboutOfferingsSection />

      {/* ── New: Why Pujavdhi (5 pillars) ── */}
      <AboutWhySection />

      {/* ── Existing: Mission + stats card ── */}
      <AboutMissionSection />

      {/* ── Existing: Our Story ── */}
      <AboutStorySection />

      {/* ── Existing: Why Choose Us (5 feature cards) ── */}
      <WhyChooseSection />

      {/* ── New: Vision + closing quote + CTA ── */}
      <AboutVisionSection />

      {/* ── Existing: Refund policy ── */}
      <RefundPolicySection />
      <RefundDetailsSection />

      {/* ── Existing: Dark banner ── */}
      <AboutBanner />
    </>
  );
}
