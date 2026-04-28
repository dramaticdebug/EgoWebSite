import Hero from "@/components/Hero";
import StatusSection from "@/components/StatusSection";
import Identity from "@/components/Identity";
import ProjectsSection from "@/components/ProjectsSection";
import Philosophy from "@/components/Philosophy";
import WritingSection from "@/components/WritingSection";
import EgoMeaning from "@/components/EgoMeaning";
import Manifesto from "@/components/Manifesto";
import { CallToAction, Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <StatusSection />
      <Identity />
      <ProjectsSection />
      <Philosophy />
      <WritingSection />
      <EgoMeaning />
      <Manifesto />
      <CallToAction />
      <Footer />
    </>
  );
}
