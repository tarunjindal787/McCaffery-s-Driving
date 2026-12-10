import Hero from "@/components/home/Hero";
import TrustStrip from "@/components/home/TrustStrip";
import UnderstandCustomer from "@/components/home/UnderstandCustomer";
import LessonsOverview from "@/components/home/LessonsOverview";
import HowItWorks from "@/components/home/HowItWorks";
import DriveReadyTeaser from "@/components/home/DriveReadyTeaser";
import LocalConnection from "@/components/home/LocalConnection";
import RealTrust from "@/components/home/RealTrust";
import Faq from "@/components/home/Faq";
import FinalCta from "@/components/home/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <UnderstandCustomer />
      <LessonsOverview />
      <HowItWorks />
      <DriveReadyTeaser />
      <LocalConnection />
      <RealTrust />
      <Faq />
      <FinalCta />
    </>
  );
}
