import { motion } from "framer-motion";

import img1 from "@/assets/learn1.jpg";
import img2 from "@/assets/learn2.jpg";
import img3 from "@/assets/learn3.jpg";
import img4 from "@/assets/learn4.jpg";
import img5 from "@/assets/learn5.jpg";

export default function LearnSection() {
  const items = [
    {
      id: "01",
      image: img1,
      text: "Attend live or recorded classes",
    },
    {
      id: "02",
      image: img2,
      text: "Access learning materials anytime",
    },
    {
      id: "03",
      image: img3,
      text: "Practice real-time scenarios",
    },
    {
      id: "04",
      image: img4,
      text: "Connect with mentors for guidance",
    },
    {
      id: "05",
      image: img5,
      text: "Learn at your own pace",
    },
  ];

  return (
    <section className="w-full bg-[#f5f5f5] py-20 px-6">
      {/* Title */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Learn Anytime, Anywhere
        </h2>
        <p className="text-gray-600 text-base md:text-lg">
          Our fully online learning platform ensures flexibility and accessibility:
        </p>
      </div>

      {/* Items */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-1 md:gap-0">
        {items.map((item, index) => {
          const isEven = index % 2 === 0;

          return (
            <div key={index} className="w-full">

              {/* 🔥 Animated Item */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: isEven ? -60 : 60, // 🔥 alternate direction
                }}
                whileInView={{ opacity: 2, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.2,
                }}
                viewport={{ once: false }}
                className="flex items-center gap-4 md:flex-col md:items-start md:gap-3 relative px-2 md:px-4"
              >
                {/* Number */}
                <h3 className="text-[#E57D3660] text-5xl md:text-6xl font-bold min-w-[60px]">
                  {item.id}
                </h3>

                {/* Image */}
                <img
                  src={item.image}
                  alt={item.text}
                  className="w-24 h-20 md:w-60 md:h-40 object-cover transition-transform duration-300 ease-in-out hover:scale-104"
                />

                {/* Text */}
                <p className="text-black text-sm md:text-lg font-medium md:max-w-[140px]">
                  {item.text}
                </p>

                {/* 🔥 Desktop Line Animation */}
                {index !== items.length - 1 && (
                  <motion.div
                    initial={{
                      height: 0,
                      originY: isEven ? 0 : 1, // 🔥 grow from top/bottom
                    }}
                    whileInView={{ height: 330 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.5 + index * 0.2,
                    }}
                    viewport={{ once: false }}
                    className="hidden md:block absolute right-0 translate-x-1/2 top-0 w-[2px] bg-gray-400"
                  />
                )}
              </motion.div>

              {/* 🔥 Mobile Line Animation */}
              {index !== items.length - 1 && (
                <motion.div
                  initial={{
                    width: 0,
                    originX: isEven ? 0 : 1, // 🔥 grow left/right alternately
                  }}
                  whileInView={{ width: "100%" }}
                  transition={{
                    duration: 0.7,
                    delay: 0.5 + index * 0.2,
                  }}
                  viewport={{ once: false }}
                  className="block md:hidden h-[2px] bg-black my-6"
                />
              )}
            </div>
          );
        })}
      </div>
      <div className="w-full flex justify-center mt-16">
        <div className="bg-[#7f9ea5] text-white px-8 md:px-16 py-4 rounded-2xl md:rounded-[20px] border border-black/30 shadow-sm max-w-3xl text-center">
          <p className="text-sm md:text-base tracking-wide font-medium">
            <span className="font-bold">GLOBVERSITY</span> makes quality education available to everyone, regardless of location.
          </p>
        </div>
      </div>
    </section>
  );
}