import imgTop from "@/assets/learn4.jpg";
import imgBottom from "@/assets/learn2.jpg";

export default function TrainingSection() {
  return (
    <section className="w-full bg-white py-10 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 border-2 border-black rounded-3xl overflow-hidden">

        {/* 🔹 LEFT TOP - CONTENT */}
        <div className="bg-white p-6 md:p-7 flex flex-col justify-center border-b md:border-b-0 md:border-r border-black/20">
          <h3 className="text-lg md:text-xl font-semibold mb-3 uppercase tracking-wide">
            We specialize in
          </h3>

          <ul className="space-y-1 text-sm md:text-[16px] leading-relaxed">
            <li>• Programming and software development</li>
            <li>• Fundamental and advanced IT skills</li>
            <li>• Healthcare BPO training with emphasis on RCM processes</li>
            <li>• AI fundamentals for future readiness</li>
          </ul>
        </div>

        {/* 🔹 RIGHT TOP - IMAGE */}
        <div className="h-40 md:h-60">
          <img
            src={imgTop}
            alt="Training"
            className="w-full h-full object-cover"
          />
        </div>

        {/* 🔹 LEFT BOTTOM - IMAGE */}
        <div className="h-40 md:h-60 order-3 md:order-none">
          <img
            src={imgBottom}
            alt="Training"
            className="w-full h-full object-cover"
          />
        </div>

        {/* 🔹 RIGHT BOTTOM - CONTENT */}
        <div className="bg-white p-6 md:p-7 flex flex-col justify-center border-t md:border-t-0 md:border-l border-black/20">
          <h3 className="text-lg md:text-xl font-semibold mb-3 uppercase tracking-wide">
            Our training methodology focuses on
          </h3>

          <ul className="space-y-1 text-sm md:text-[16px] leading-relaxed">
            <li>• Strong conceptual understanding</li>
            <li>• Hands-on practical sessions</li>
            <li>• Real-time case studies</li>
            <li>• Industry-relevant workflows</li>
          </ul>
        </div>

      </div>
      <div className="w-full flex justify-center mt-16">
        <div className="bg-[#7f9ea5] text-white px-8 md:px-16 py-4 rounded-2xl md:rounded-[20px] border border-black/30 shadow-sm max-w-5xl text-center">
          <p className="text-sm md:text-xl tracking-wide font-medium">
            We believe in transforming beginners into confident professionals by providing the right foundation and continuous support.
          </p>
        </div>
      </div>
    </section>
  );
}