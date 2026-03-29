import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const items = [
    "Dual focus on IT and Healthcare training",
    "Industry-relevant curriculum",
    "Beginner-friendly programs",
    "Practical, hands-on learning approach",
    "Training for both technical and non-technical backgrounds",
    "Flexible online learning model",
    "Career-focused guidance and mentorship",
  ];

  // 🔥 Parent container animation (controls stagger)
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2, // delay between each pill
      },
    },
  };

  // 🔥 Each pill animation (bottom → up)
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 50,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  // 🔹 Animated Pill Component
  const Pill = ({ text }) => (
    <motion.div
      variants={itemVariants}
      className="border border-white/30 rounded-2xl bg-[#2f5c94] text-sm md:text-base font-medium text-white w-full max-w-[260px] h-[100px] flex items-center justify-center text-center px-4"
    >
      {text}
    </motion.div>
  );

  return (
    <section className="w-full bg-[#3A6DAF] text-white py-16 px-6">
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-16">

        {/* 🔥 LEFT - TITLE */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="font-extrabold leading-none">
            <span className="block text-5xl md:text-7xl">WHY</span>
            <span className="block text-5xl md:text-7xl">CHOOSE</span>

            <div className="flex items-center justify-center md:justify-start gap-4 mt-2">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-yellow-400 rounded-full flex items-center justify-center text-black text-xl font-bold">
                →
              </div>

              <span className="text-5xl md:text-7xl font-extrabold text-transparent stroke-text">
                US
              </span>
            </div>
          </h2>
        </div>

        {/* 🔥 RIGHT - PILLS WITH STAGGER */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col items-center gap-5"
        >

          {/* Row 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 justify-items-center">
            {items.slice(0, 3).map((item, index) => (
              <Pill key={index} text={item} />
            ))}
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 justify-items-center">
            {items.slice(3, 6).map((item, index) => (
              <Pill key={index} text={item} />
            ))}
          </div>

          {/* Row 3 */}
          <div className="flex justify-center">
            <Pill text={items[6]} />
          </div>

        </motion.div>

      </div>

      {/* 🔥 Outline Text */}
      <style jsx>{`
        .stroke-text {
          -webkit-text-stroke: 2px white;
        }
      `}</style>
    </section>
  );
}