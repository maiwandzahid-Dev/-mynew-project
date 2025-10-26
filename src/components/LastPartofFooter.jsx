import React from "react";

// ====================Full Responsive===========================================
import { cer, certification23 } from "../assets";

export default function LastPartofFooter() {
  return (
    <div className="w-full bg-black text-white mt-10 py-10 px-5">
      {/* Wrapper */}
      <div className="flex flex-col-reverse md:flex-row justify-center items-center gap-10 md:gap-20">

        {/* Text Section */}
        <div className="text-center md:text-left max-w-md">
          <img className="w-[150px] mx-auto md:mx-0" src={cer} alt="Logo" />

          <p className="text-[22px] md:text-[25px] font-bold mt-5 leading-snug">
            What other
            <span className="text-sky-400 font-bold ml-2">Certifications</span> 
            do you want?
          </p>

          <p className="mt-3 text-[14px] md:text-[15px] text-gray-300">
            Let us know for which frameworks and technologies you’d like to
            receive validation for your skills by voting in the poll.
          </p>

          <button className="mt-6 bg-sky-400 text-black rounded-lg px-6 py-3 text-sm md:text-base font-medium hover:bg-sky-700 transition">
            Cast your Vote
          </button>
        </div>

        {/* Image Section */}
        <div className="flex justify-center">
          <img
            className="w-[250px] sm:w-[300px] md:w-[400px] h-auto object-contain"
            src={certification23}
            alt="Certification"
          />
        </div>

      </div>
    </div>
  );
}
