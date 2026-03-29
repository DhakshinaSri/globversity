import featureImg from "@/assets/onlineclass.png";
import {
  FaLaptop,
  FaClock,
  FaChalkboardTeacher,
  FaTasks,
  FaHeadset,
} from "react-icons/fa";

export default function FeatureSection() {
  const features = [
    {
      icon: <FaLaptop />,
      text: "Learn from anywhere",
    },
    {
      icon: <FaClock />,
      text: "Access course materials 24/7",
    },
    {
      icon: <FaChalkboardTeacher />,
      text: "Interactive sessions with trainers",
    },
    {
      icon: <FaTasks />,
      text: "Assignments and real-time exercises",
    },
    {
      icon: <FaHeadset />,
      text: "Continuous support and doubt clarification",
    },
  ];

  return (
    <section className="w-full bg-white py-16 px-6">
      
      {/* 🔥 WRAPPER */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12">

        {/* 🔹 LEFT CONTENT */}
        <div className="flex-1 text-center md:text-left">

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
            <span className="text-[#E57D36]">ONLINE LEARNING</span>{" "}
            <span className="text-black">EXPERIENCE</span>
          </h2>

          {/* Subtext */}
          <p className="text-black text-sm md:text-lg mb-8 max-w-md mx-auto md:mx-0">
            Complete Online Learning – Flexible & Accessible
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            {features.map((item, index) => (
              <div key={index} className="flex items-center gap-3">

                {/* Icon */}
                <div className="w-12 h-12 min-w-[48px] min-h-[48px] bg-[#E57D36] text-white rounded-full flex items-center justify-center">
  <span className="text-lg">{item.icon}</span>
</div>

                {/* Text */}
                <p className="text-lg md:text-lg text-gray-700 text-left">
                  {item.text}
                </p>

              </div>
            ))}

          </div>
        </div>

        {/* 🔹 RIGHT IMAGE */}
        <div className="flex-1 flex justify-center">
          <img
            src={featureImg}
            alt="Online Learning"
            className="w-full max-w-md object-contain"
          />
        </div>

      </div>
    </section>
  );
}