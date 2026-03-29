import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MissionVisionSection() {
  const missionPoints = [
    "Providing accessible and affordable learning opportunities for students from all academic backgrounds, including Arts, Science, and Engineering",
    "Equipping learners with job-ready skills in programming, software technologies, and healthcare processes such as Revenue Cycle Management (RCM)",
    "Bridging the gap between academic knowledge and real-world industry expectations through hands-on training and real-time case studies",
    "Building confidence in students by focusing on concept clarity, logical thinking, and problem-solving abilities",
    "Introducing Artificial Intelligence fundamentals at an early stage to prepare learners for future technological advancements",
    "Supporting students with continuous mentorship, guidance, and career-oriented learning paths",
  ];

  const visionPoints = [
    "Become a Center of Excellence for foundational and advanced skill development in IT and Healthcare (RCM)",
    "Empower students across different regions with flexible, high-quality online education",
    "Create a generation of professionals who are not only technically skilled but also adaptable, ethical, and industry-ready",
    "Lead in integrating emerging technologies like Artificial Intelligence into early-stage education",
    "Expand our reach to support global career opportunities in IT services and healthcare outsourcing sectors",
    "Continuously innovate in teaching methodologies to make learning more practical, engaging, and outcome-driven",
  ];

  const [missionIndex, setMissionIndex] = useState(0);
  const [visionIndex, setVisionIndex] = useState(0);

  // 🔥 AUTO SLIDE (5 sec)
  useEffect(() => {
    const missionInterval = setInterval(() => {
      setMissionIndex((prev) => (prev + 1) % missionPoints.length);
    }, 5000);

    const visionInterval = setInterval(() => {
      setVisionIndex((prev) => (prev + 1) % visionPoints.length);
    }, 5000);

    return () => {
      clearInterval(missionInterval);
      clearInterval(visionInterval);
    };
  }, []);

  // 🔥 CAROUSEL COMPONENT
  const Carousel = ({ items, index, setIndex }) => (
    <div className="bg-[#1c2d57] text-white rounded-3xl p-6 md:p-8 min-h-[180px] flex flex-col justify-between overflow-hidden">
      
      {/* 🔥 TEXT TRANSITION */}
      <div className="relative min-h-[80px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="text-sm md:text-lg leading-relaxed absolute w-full"
          >
            {items[index]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* DOTS */}
      <div className="flex justify-center gap-2 mt-4">
        {items.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full cursor-pointer ${
              i === index ? "bg-orange-400" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );

  return (
    <section className="w-full">
      <div className="grid md:grid-cols-2">

        {/* 🔹 MISSION TEXT */}
        <div className="bg-white p-10 md:p-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1c2d57] mb-4">
            Mission
          </h2>
          <p className="text-black leading-relaxed text-lg">
            At GLOBVERSITY, our mission is to create a strong foundation for students and aspiring professionals by delivering practical, industry-oriented education in Information Technology and Healthcare domains.
          </p>
        </div>

        {/* 🔹 MISSION CARD */}
        <div className="bg-[#94BAC340] p-10 md:p-16 shadow-2xl">
          <p className="bg-white inline-block border-2 border-black px-4 py-1 rounded-full text-lg mb-4">
            We are committed to:
          </p>

          <Carousel
            items={missionPoints}
            index={missionIndex}
            setIndex={setMissionIndex}
          />

          <p className="text-black mt-4 text-lg">
            Our mission is not just to teach, but to transform learners into skilled professionals who are ready to contribute effectively from day one.
          </p>
        </div>

        {/* 🔹 VISION CARD */}
        <div className="bg-[#94BAC340] p-10 md:p-16 order-2 md:order-none shadow-2xl">
          <p className="bg-white inline-block border-2 border-black px-4 py-1 rounded-full text-lg mb-4">
            We are committed to:
          </p>

          <Carousel
            items={visionPoints}
            index={visionIndex}
            setIndex={setVisionIndex}
          />

          <p className="text-black mt-4 text-lg">
            Our long-term vision is to contribute to building a skilled workforce that meets global industry demands.
          </p>
        </div>

        {/* 🔹 VISION TEXT */}
        <div className="bg-white p-10 md:p-16 order-1 md:order-none">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1c2d57] mb-4">
            Vision
          </h2>
          <p className="text-black leading-relaxed text-lg">
            Our vision is to establish GLOBVERSITY as a trusted and recognized e-learning platform that shapes the future workforce in both IT and Healthcare industries.
          </p>
        </div>

      </div>
    </section>
  );
}