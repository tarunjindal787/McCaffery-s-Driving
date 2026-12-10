import Hero from "@/components/home/Hero";
import LicenceMilestone from "@/components/home/LicenceMilestone";
import TrustStrip from "@/components/home/TrustStrip";
import UnderstandCustomer from "@/components/home/UnderstandCustomer";
import LessonsOverview from "@/components/home/LessonsOverview";
import ConfidenceJourney from "@/components/home/ConfidenceJourney";
import HowItWorks from "@/components/home/HowItWorks";
import OpenRoadVideo from "@/components/home/OpenRoadVideo";
import DriveReadyTeaser from "@/components/home/DriveReadyTeaser";
import LocalConnection from "@/components/home/LocalConnection";
import RealTrust from "@/components/home/RealTrust";
import Faq from "@/components/home/Faq";
import FinalCta from "@/components/home/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <LicenceMilestone />
      <TrustStrip />
      <UnderstandCustomer />
      <LessonsOverview />
      <ConfidenceJourney />
      <HowItWorks />
      <OpenRoadVideo />
      <DriveReadyTeaser />
      <LocalConnection />
      <RealTrust />
      <Faq />
      <FinalCta />
    </>
  );
}
