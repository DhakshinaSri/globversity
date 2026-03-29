import MainSection from "@/components/about-components/mainsection"
import TrainingSection from "@/components/about-components/TrainingSection"
import WhyChooseUs from "@/components/about-components/WhyChooseUs"
import FeatureSection from "@/components/about-components/FeatureSection"
import MissionVisionSection from "@/components/about-components/MissionVisionSection"
import GoalsSection from "@/components/about-components/GoalsSection"

export default function About() {
  return (
    <div className="pt-20 ">
      <MainSection />
      <TrainingSection />
      <WhyChooseUs />
      <FeatureSection />
      <MissionVisionSection />
      <GoalsSection />
    </div>
  );
}