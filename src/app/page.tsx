import Hero from "@/components/home/Hero";
import TrustStrip from "@/components/home/TrustStrip";
import DriveReadyTeaser from "@/components/home/DriveReadyTeaser";
import LessonsOverview from "@/components/home/LessonsOverview";
import WhyUs from "@/components/home/WhyUs";
import ImageDivider from "@/components/home/ImageDivider";
import LearningJourney from "@/components/home/LearningJourney";
import ServiceAreaTeaser from "@/components/home/ServiceAreaTeaser";
import Testimonials from "@/components/home/Testimonials";
import Faq from "@/components/home/Faq";
import FinalCta from "@/components/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <DriveReadyTeaser />
      <LessonsOverview />
      <WhyUs />
      <ImageDivider />
      <LearningJourney />
      <ServiceAreaTeaser />
      <Testimonials />
      <Faq />
      <FinalCta />
    </>
  );
}
