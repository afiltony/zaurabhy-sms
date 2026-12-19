import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ChristmasBanner from "@/components/ChristmasBanner";
import TrustStrip from "@/components/TrustStrip";
import Products from "@/components/Products";
import WhyChooseUs from "@/components/WhyChooseUs";
import CustomerType from "@/components/CustomerType";
import EnquiryForms from "@/components/EnquiryForms";
import HealthBenefits from "@/components/HealthBenefits";
import ProcessSteps from "@/components/ProcessSteps";
import Testimonials from "@/components/Testimonials";
import BlogPreview from "@/components/BlogPreview";
import DealerCta from "@/components/DealerCta";

export const metadata: Metadata = {
  title: { absolute: "Kerala Dosa & Idli Rice, Kudampuli Online | Zaurabhya" },
  description:
    "Farm-direct high-fiber Kerala rice for dosa, idli and appam, plus sun-dried Malabar tamarind (kudampuli). FSSAI certified. Delivered across India.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ChristmasBanner />
      <Products />
      <WhyChooseUs />
      <CustomerType />
      <EnquiryForms />
      <HealthBenefits />
      <ProcessSteps />
      <Testimonials />
      <BlogPreview />
      <DealerCta />
    </>
  );
}
