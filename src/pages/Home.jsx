import HeroSection from "@/components/home-components/HeroSection"
import AboutSection from "@/components/home-components/AboutSection"
import ScrollingDivider from "@/components/home-components/ScrollingDivider"
import MainSection from "@/components/home-components/MainSection"
import HighlightSection from "@/components/home-components/HighlightSection"
import LearnSection from "@/components/home-components/LearnSection"
import WhyChooseUs from "@/components/about-components/WhyChooseUs"

export default function Home() {
  return (
    <div className="pt-20 ">
      <HeroSection />
      <ScrollingDivider />
      <AboutSection  />
      <MainSection />
      <HighlightSection />
      <LearnSection />
      <WhyChooseUs />
    </div>
  );
}