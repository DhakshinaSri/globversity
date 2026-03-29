import { Link } from "react-router-dom";
import aboutImg from "@/assets/about.jpg";

export default function AboutSection() {
  return (
    <section className="w-full bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto"> 
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-22">
          {/* Image */}
          <div className="flex justify-center order-2 md:order-1">
            <div className="p-1.25 border-2 border-black rounded-3xl">
              <img
                src={aboutImg}
                alt="About"
                className="w-60 h-60 md:w-70 md:h-70 object-cover rounded-3xl"
              />
            </div>
          </div>
          {/* Content */}
          <div className="space-y-6 text-center md:text-left order-1 md:order-2">
            <h2 className="text-[#E57D36] text-4xl md:text-5xl font-bold">
              About Us
            </h2>
            <p className="text-gray-700 text-base md:text-lg max-w-xl leading-relaxed text-justify">
              GLOBVERSITY is an innovative e-varsity focused on delivering career-oriented 
              education in IT and Healthcare sectors. Our primary goal is to bridge the gap 
              between academic learning and industry requirements{" "}
              <Link 
                to="/about" 
                className="text-[#E57D36] font-semibold hover:underline"
              >
                more...
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}