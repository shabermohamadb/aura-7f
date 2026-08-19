import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import CodeOfAuraSection from "@/components/CodeOfAuraSection";
import CallToActionSection from "@/components/CallToActionSection";
import Footer from "@/components/Footer";
import VillageAssistant from "@/components/VillageAssistant";

export default function Home() {
  return (
    <main className="relative bg-[#0B0F19] text-white">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <CodeOfAuraSection />
      <CallToActionSection />
      <Footer />
      <VillageAssistant />
    </main>
  );
}
