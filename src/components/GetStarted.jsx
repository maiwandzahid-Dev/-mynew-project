import React from "react";
//===================== Full Responsiv =====================>//
import { ins, whatsap, drop, shop, net } from "../assets";

export default function GetStarted() {
  return (
    <div className="pb-16 bg-gradient-to-b  text-white">
      {/* --- Top Bar --- */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 bg-gray-800 p-4 text-center">
        <p className="font-semibold text-sm sm:text-base">
          Would you like to see more{" "}
          <span className="text-sky-400 cursor-pointer hover:text-sky-600 transition">
            Certifications?
          </span>
        </p>
        <button className="border-none text-xs sm:text-sm bg-sky-400 hover:bg-sky-700 transition rounded-md px-3 py-2 font-medium">
          Learn More
        </button>
      </div>

      {/* --- Title --- */}
      <div className="mt-10 text-center px-4">
        <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
          Companies that use React
        </p>
      </div>

      {/* --- Logos Section --- */}
      <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 mt-6 mb-8 px-4">
        <img className="w-20 sm:w-28 md:w-32 h-auto object-contain" src={ins} alt="Instagram" />
        <img className="w-16 sm:w-24 md:w-28 h-auto object-contain" src={net} alt="Netflix" />
        <img className="w-16 sm:w-24 md:w-28 h-auto object-contain" src={whatsap} alt="WhatsApp" />
        <img className="w-16 sm:w-24 md:w-28 h-auto object-contain" src={drop} alt="Dropbox" />
        <img className="w-16 sm:w-24 md:w-28 h-auto object-contain" src={shop} alt="Shopify" />
      </div>

      {/* --- Footer Text --- */}
      <div className="text-center text-gray-300 text-sm sm:text-base">
        <p>
          +4,000,000 <span className="text-sky-400">websites</span>
        </p>
      </div>
    </div>
  );
}
