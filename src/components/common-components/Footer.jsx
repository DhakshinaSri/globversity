import { Link } from "react-router-dom";
import logo from "@/assets/globversity.png";

export default function Footer() {
  return (
    <footer className="bg-[#3f6ea8] text-white px-6 py-16">
      
      {/* 🔥 TOP SECTION (CENTERED GROUP) */}
      <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-16">

        {/* LOGO + DESC */}
        <div className="max-w-xs">
          <img src={logo} alt="logo" className="w-20 mb-4" />

          <p className="text-sm leading-relaxed text-gray-200">
            Empowering careers in IT & Healthcare through practical, 
            industry-oriented learning. We bridge the gap between academic 
            knowledge and real-world skills with flexible, online education.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="min-w-[160px]">
          <h3 className="font-semibold text-lg mb-4 border-b border-white inline-block">
            Quick Links
          </h3>

          <ul className="space-y-2 text-sm text-gray-200">
  <li>
    <Link to="/" className="hover:text-white transition">
      Home
    </Link>
  </li>

  <li>
    <Link to="/about" className="hover:text-white transition">
      About Us
    </Link>
  </li>

  <li>
    <Link to="/services" className="hover:text-white transition">
      Services
    </Link>
  </li>

  <li>
    <Link to="/contact" className="hover:text-white transition">
      Contact Us
    </Link>
  </li>
</ul>
        </div>

        {/* SERVICES */}
        <div className="min-w-[160px]">
          <h3 className="font-semibold text-lg mb-4 border-b border-white inline-block">
            Services
          </h3>

          <ul className="space-y-2 text-sm text-gray-200">
            <li>Home</li>
            <li>About Us</li>
          </ul>
        </div>

        {/* PROGRAMS */}
        <div className="min-w-[180px]">
          <h3 className="font-semibold text-lg mb-4 border-b border-white inline-block">
            Programs
          </h3>

          <ul className="space-y-2 text-sm text-gray-200">
            <li>IT Training</li>
            <li>Healthcare (RCM) Training</li>
            <li>AI Fundamentals</li>
          </ul>
        </div>
      </div>

      {/* 🔥 DIVIDER */}
      <div className="max-w-6xl mx-auto border-t border-white/40 my-10"></div>

      {/* 🔥 CONTACT ROW */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-gray-200 gap-4">

        <div>Address</div>

        <div className="text-center">
          <p>+91 XXXXX XXXXX</p>
          <p>support@globversity.com</p>
        </div>

        <div>Availability</div>
      </div>

      {/* 🔥 BOTTOM LINE */}
      <div className="max-w-6xl mx-auto border-t border-white/20 mt-10 pt-6 text-center text-xs text-gray-300">
        © 2026 GLOBVERSITY. All rights reserved.
      </div>

    </footer>
  );
}