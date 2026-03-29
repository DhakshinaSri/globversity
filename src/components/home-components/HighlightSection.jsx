import Button from "@/components/common-components/Button";

export default function HighlightSection() {
  return (
    <section className="w-full py-16 md:py-24 px-6 bg-[#ECDFCC] flex justify-center">
      
      {/* Container */}
      <div className="w-full max-w-5xl bg-[#86A9AF] rounded-[30px] px-6 md:px-12 py-10 md:py-14 text-center">
        <h2 className="text-3xl text-white sm:text-xl md:text-2xl lg:text-xl font-bold leading-tight pb-4">
          Start Your Career Journey with Confidence
        </h2>
        <div className="w-40 md:w-60 h-[3px] bg-white mb-4 rounded-full mx-auto"></div>
        {/* Paragraph */}
        <p className="text-white text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
          Whether you are a <span className="font-bold">12th standard graduate, a first-year college student, </span> 
          or someone looking to start a career in <span className="font-bold">IT or Healthcare (RCM process), </span>
          we provide structured, practical, and job-oriented training programs 
          tailored to your needs.
        </p>

        {/* Button */}
        <div className="mt-8 flex justify-center">
          <Button
            text="Get Started"
            variant="gotobutton"
            to="/services"
          />
        </div>

      </div>
    </section>
  );
}