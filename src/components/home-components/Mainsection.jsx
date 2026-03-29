import { motion } from "framer-motion";
import heroImage from "@/assets/groupimg1.png"; // replace with your image

export default function MainSection() {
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
          className="text-3xl text-[#E57D36] sm:text-xl md:text-2xl lg:text-xl font-bold leading-tight"
        >
          Powering the Future of Two Industries
        </motion.h2>

        {/* Paragraph */}
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          viewport={{ amount: 0.3, once: true }}
          className="text-gray-600 text-base md:text-lg max-w-xl text-justify"
        >
          In today’s evolving job market, IT and Healthcare are two of the fastest-growing industries. At GLOBVERSITY, we bring these two powerful domains together to create career-ready professionals with the right blend of technical knowledge and industry-specific skills.
        </motion.p>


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
        {/* Image */}
        <img
          src={heroImage}
          alt="Learning Illustration"
          className="w-[280px] sm:w-[350px] md:w-[450px] lg:w-[550px] object-contain"
        />
      </motion.div>
    </section>
  );
}
