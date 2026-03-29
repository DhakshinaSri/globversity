import { motion } from "framer-motion";
import Button from "@/components/common-components/Button";
import heroImage from "@/assets/HeroImg.png"; // replace with your image

export default function HeroSection() {
  return (
    <section className="w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-30 py-20 bg-white overflow-hidden">
      
      {/* Left side - Text content */}
      <div className="flex-1 space-y-6 text-center md:text-left">
        
        {/* Title */}
        <motion.h2
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ amount: 0.3, once: true }}
          className="text-3xl sm:text-2xl md:text-3xl lg:text-5xl font-bold leading-tight"
        >
          Empowering Careers in <br />{" "}
          <span className="text-[#E57D36]">IT & Healthcare </span>
        </motion.h2>

        {/* Paragraph */}
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          viewport={{ amount: 0.3, once: true }}
          className="text-gray-600 text-base md:text-lg max-w-xl text-justify"
        >
          GLOBVERSITY is a next-generation e-learning platform dedicated to building 
          skilled professionals in both <span className="font-bold">Information Technology (IT) </span> and <span className="font-bold">Healthcare 
          Services,</span> with a strong focus on the Revenue Cycle Management (RCM) domain.
        </motion.p>

        {/* Button */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
          viewport={{ amount: 0.3, once: true }}
        >
          <Button text="Read More" variant="gotobutton" to="/about" />
        </motion.div>

        {/* Decorative Line + Second Paragraph */}
<motion.div
  initial={{ y: 50, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
  transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
  viewport={{ amount: 0.3, once: true }}
  className="mt-6 md:mt-8"
>
  {/* Decorative Line */}
  <div className="w-60 h-0.75 bg-[#E57D3640] mb-4 rounded-full"></div>

  {/* Paragraph */}
  <p className="text-gray-600 text-base md:text-base max-w-xl text-justify">
    Perfect for students, graduates, and career starters looking to enter IT or Healthcare domains.
  </p>
</motion.div>
      </div>

      {/* Right side - Image and decorations */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ delay: 1.2, duration: 1, ease: "easeOut" }}
        viewport={{ amount: 0.3, once: true }}
        className="flex-1 flex justify-center mt-12 md:mt-0 relative"
      >
        <img
          src={heroImage}
          alt="AI Innovator"
          className="w-120 h-120 object-cover"
        />
      </motion.div>
    </section>
  );
}
