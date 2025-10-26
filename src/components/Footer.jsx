import React from "react";
import { certification04, foot } from "../assets";
// ===================== Full Responsiv==================================>
export default function Footer() {
  return (
    <div className="bg-black text-gray-400">
      {/* Main Footer Section */}
      <div className="w-full py-10 px-6 md:px-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 md:gap-20">
          
          {/* Left Section */}
          <div className="flex flex-col items-start">
            <img className="w-10" src={certification04} alt="logo" />
            <p className="mt-6 text-sm">Reach out on Social Media</p>
            <img className="w-56 mt-3" src={foot} alt="social media" />
          </div>

          {/* Right Section */}
          <div className="flex flex-col sm:flex-row gap-10 sm:gap-20">
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Steps to Certification</li>
              <li className="hover:text-white cursor-pointer">Certificates</li>
              <li className="hover:text-white cursor-pointer">Pricing</li>
              <li className="hover:text-white cursor-pointer">Cast your Vote</li>
            </ul>

            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Contact Us</li>
              <li className="hover:text-white cursor-pointer">Terms & Conditions</li>
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer">Cast Vote</li>
              <li className="hover:text-white cursor-pointer">Help Center</li>
              <li className="hover:text-white cursor-pointer">Blog</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-full bg-sky-400 py-3 px-4 text-black text-xs md:text-sm">
        <div className="flex flex-col md:flex-row justify-between items-center gap-2 md:gap-0">
          <p>
            React Certification <span className="text-[10px]">TM</span> © Powered by{" "}
            <span className="font-bold">Certificates.dev</span>
          </p>
          <p>BitterBrains Inc Certificates.dev</p>
        </div>
      </div>
    </div>
  );
}
