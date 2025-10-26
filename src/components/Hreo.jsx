import React from "react";
//===================== Full Responsiv =====================>//
import { certification02, certification04, certification03 } from "../assets";
import { FaGithub } from "react-icons/fa6";
import { FaDiscord } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 sm:px-10 md:px-16 py-20 bg-gray-900 text-white overflow-hidden">
      {/* Left Content */}
      <div className="flex-1 max-w-xl text-center md:text-left">
        {/* Top Badge */}
        <div className="inline-block bg-[#1e2a2e] text-xs sm:text-sm font-semibold tracking-wide text-white px-4 py-1 rounded-md mb-6">
         <p>JUNIOR, MID-LEVEL AND SENIOR EXAMS NOW AVAILABLE</p> 
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4">
          Certification
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-10">
          Certification of competence for React
        </p>

        {/* Buttons */}
        <div className="space-y-4 w-full max-w-sm mx-auto md:mx-0">
          <button className="flex items-center justify-center gap-3 w-full border border-sky-400 rounded-lg px-5 py-3 text-base sm:text-lg font-medium hover:bg-sky-400 hover:text-black transition">
            <FaGithub />
            <span>Sign Up with GitHub</span>
          </button>

          <button className="flex items-center justify-center gap-3 w-full border border-sky-400 rounded-lg px-5 py-3 text-base sm:text-lg font-medium hover:bg-sky-400 hover:text-black transition">
            <FaDiscord />
            <span>Sign Up with Discord</span>
          </button>
        </div>
      </div>

      {/* Right Content */}
      <div className="flex-1 relative mt-14 md:mt-0 flex justify-center md:justify-end group transition-all duration-200">
        {/* Certificate Image */}
        <img
          src={certification02}
          alt="Certificate"
          className="w-[280px]  sm:w-[400px] md:w-[500px] lg:w-[600px] relative  group-hover:rotate-3 transition-transform duration-500"
        />

        {/* React Logos (animated floating images) */}
        <img
          src={certification03}
          alt="React Logo Top"
          className="absolute -top-20 right-0 sm:-top-8 sm:-right-2 md:-top-8 md:-right-8 w-40 sm:w-56 md:w-72 opacity-90 animate-pulse group-hover:-rotate-2 transition-transform duration-500"
        />

        <img
          src={certification04}
          alt="React Logo Bottom"
          className="absolute -top-8 left-2 sm:-top-10x sm:left-6 md:-top-10 md:left-8 w-16 sm:w-20 md:w-24 opacity-80 animate-spin-slow group-hover:-rotate-3 transition-transform duration-500"
        />
      </div>
    </section>
  );
};

export default Hero;
