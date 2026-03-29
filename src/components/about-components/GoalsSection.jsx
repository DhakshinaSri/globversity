import { useState, useEffect } from "react";
import Target from "@/assets/target.png";

export default function GoalsSection() {
  const goals = [
    {
      title: "Strong Foundation Development",
      points: [
        "Ensure every student gains a solid understanding of programming fundamentals and core concepts.",
        "Build confidence in handling real-world problems through structured learning.",
      ],
    },
    {
      title: "Career-Oriented Skill Training",
      points: [
        "Design programs that are aligned with current industry requirements in IT and Healthcare.",
        "Prepare students for entry-level roles in software development and RCM processes.",
      ],
    },
    {
      title: "Inclusive Learning for All Streams",
      points: [
        "Provide equal opportunities for Arts, Science, and Engineering students.",
        "Simplify technical concepts to make them accessible for non-IT backgrounds.",
      ],
    },
    {
      title: "Healthcare (RCM) Career Enablement",
      points: [
        "Train students in end-to-end Revenue Cycle Management processes.",
        "Create awareness about career opportunities in the healthcare BPO sector.",
        "Develop job-ready professionals for roles like billing, coding, AR calling, and claims processing .",
      ],
    },
    {
      title: "Early Exposure to Emerging Technologies",
      points: [
        "Introduce learners to Artificial Intelligence and modern tools.",
        "Encourage curiosity and innovation in technology learning.",
      ],
    },
    {
      title: "Practical Learning Approach",
      points: [
        "Focus on hands-on training, assignments, and real-time scenarios.",
        "Minimize theoretical overload and emphasize application-based learning.",
      ],
    },
    {
      title: "Flexible & Continuous Learning",
      points: [
        "Provide anytime, anywhere access to learning resources.",
        "Support self-paced learning along with guided mentorship.",
      ],
    },
    {
      title: "Employability & Career Support",
      points: [
        "Enhance students’ job readiness through skill development.",
        "Provide guidance for interviews, resume building, and career paths.",
      ],
    },
    {
      title: "Quality & Continuous Improvement",
      points: [
        "Regularly update course content based on industry trends.",
        "Maintain high standards in training delivery and student support.",
      ],
    },
  ];

  const [index, setIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  // ✅ RESPONSIVE CARDS COUNT
  useEffect(() => {
    const updateCards = () => {
      if (window.innerWidth < 768) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };

    updateCards();
    window.addEventListener("resize", updateCards);

    return () => window.removeEventListener("resize", updateCards);
  }, []);

  // ✅ AUTO SLIDE FIXED
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => {
        const maxIndex = goals.length - visibleCards;
        return prev >= maxIndex ? 0 : prev + 1;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [visibleCards, goals.length]);

  return (
    <section className="w-full bg-white py-20 px-6 overflow-hidden">
      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-14">
        <div className="flex items-center gap-4 mb-4">
          <img
            src={Target}
            alt="Goals"
            className="w-14 h-14 object-contain"
          />

          <h2 className="text-4xl md:text-5xl font-bold text-[#E57D36]">
            Goals
          </h2>
        </div>

        <p className="text-gray-700 text-lg md:text-xl font-bold max-w-2xl">
          To achieve our mission and vision, GLOBVERSITY focuses on the following key goals:
        </p>
      </div>

      {/* CAROUSEL */}
      <div className="max-w-7xl mx-auto overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${index * (100 / visibleCards)}%)`,
          }}
        >
          {goals.map((goal, i) => {
            const isDark = i % 2 === 0;

            return (
  <div
    key={i}
    className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-4"
  >
    <div
      className={`
        shadow-lg
        p-8
        w-full
        h-[420px] md:h-[490px]
        flex flex-col
        overflow-hidden
        ${isDark ? "bg-[#14234C]" : "bg-white"}
      `}
    >
      {/* Number */}
      <h3
        className={`text-4xl md:text-6xl font-bold mb-4 ${
          isDark ? "text-white" : "text-[#E57D36]"
        }`}
      >
        {String(i + 1).padStart(2, "0")}
      </h3>

      {/* Title ✅ FIXED */}
      <h4
        className={`font-semibold text-2xl mb-3 leading-snug ${
          isDark ? "text-white" : "text-[#E57D36]"
        }`}
      >
        {goal.title}
      </h4>

      {/* Divider */}
      <div
        className={`w-35 h-[3px] mb-4 ${
          isDark ? "bg-white" : "bg-[#E57D36]"
        }`}
      />

      {/* Points */}
      <ul
        className={`space-y-2 text-sm md:text-lg leading-relaxed overflow-hidden ${
          isDark ? "text-[#E57D36]" : "text-black"
        }`}
      >
        {goal.points.map((point, idx) => (
          <li key={idx} className="line-clamp-3">
            • {point}
          </li>
        ))}
      </ul>
    </div>
  </div>
);
          })}
        </div>
      </div>

      {/* DOTS */}
      <div className="flex justify-center gap-2 mt-10">
        {Array.from({ length: goals.length - visibleCards + 1 }).map(
          (_, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full cursor-pointer ${
                i === index ? "bg-[#E57D36]" : "bg-gray-300"
              }`}
            />
          )
        )}
      </div>
    </section>
  );
}