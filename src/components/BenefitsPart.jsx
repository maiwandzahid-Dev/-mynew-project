import React from "react";
//===================== Full Responsiv =====================>//
import {
  certification06,
  certification09,
  certification10,
  certification19,
} from "../assets";

export default function BenefitsPart() {
  return (
    <div className="px-4 md:px-10 lg:px-20">
      {/* Title */}
      <div className="flex justify-center text-white text-center text-[30px] md:text-[40px] font-bold pt-16 md:pt-24">
        <p>
          Benefits of getting your <br /> React Certification
        </p>
      </div>

      {/* Section 1 */}
      <div className="flex flex-col-reverse lg:flex-row items-center justify-center text-center lg:text-left mt-16 gap-10">
        <div className="text-white">
          <span className="text-[24px] md:text-[30px] font-semibold">
            Demonstrate your <br />
          </span>
          <p className="text-gray-300 text-[14px] md:text-[16px] leading-relaxed mt-2">
            A React certification validates your expertise in building robust, scalable <br />
            applications with React. Employers and clients seek certified developers <br />
            who stay ahead of the curve and deliver top-quality work. Showcase your <br />
            commitment to excellence with a React credential built by recognized <br />
            international experts.
          </p>
        </div>
        <div className="w-full md:w-[400px] sm:w-[350px] lg:w-[500px]">
          <img src={certification06} alt="Certification" className="w-full h-auto" />
        </div>
      </div>

      {/* Section 2 */}
      <div className="flex flex-col lg:flex-row items-center justify-center mt-20 gap-10 text-center lg:text-left">
        <div className="w-full md:w-[400px] sm:w-[350px] lg:w-[500px]">
          <img src={certification09} alt="Career Opportunities" className="w-full h-auto" />
        </div>
        <div className="text-white">
          <span className="text-[24px] md:text-[30px] font-semibold">
            Opportunities Career <br />
          </span>
          <p className="text-gray-300 text-[14px] md:text-[16px] leading-relaxed mt-2">
            React skills are in high demand, and certification sets you apart. Stand <br />
            out from the competition and unlock new job opportunities at leading <br />
            companies. Certified developers can command higher salaries and faster <br />
            advancement to senior roles. Invest in your future today.
          </p>
        </div>
      </div>

      {/* Section 3 */}
      <div className="flex flex-col-reverse lg:flex-row items-center justify-center mt-20 gap-10 text-center lg:text-left">
        <div className="text-white">
          <span className="text-[24px] md:text-[30px] font-semibold">
            How Certification can <br />
          </span>
          <p className="text-gray-300 text-[14px] md:text-[16px] leading-relaxed mt-2">
            Certifying your team cultivates a culture of continuous learning and <br />
            improvement. Certified developers can enjoy boosted morale, improved <br />
            productivity, and better efficiency through deepened skills and confidence. <br />
            With a broader range of expertise, your team can tackle any challenge and <br />
            ship better products faster.
          </p>
        </div>
        <div className="w-full md:w-[400px] sm:w-[350px] lg:w-[500px]">
          <img src={certification10} alt="Team Certification" className="w-full h-auto" />
        </div>
      </div>

      {/* Instructor Section */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-12 bg-[#1e2a2e] p-6 md:p-10 rounded-[20px] mt-24 mb-10 text-center md:text-left max-w-[900px] mx-auto">
        <div className="text-white flex flex-col items-center md:items-start">
          <img
            className="w-24 h-24 rounded-full mb-4"
            src={certification19}
            alt="Instructor"
          />
          <p className="text-[13px] md:text-[15px]">
            <span className="font-bold text-[18px] md:text-[20px]">Scharff</span> <br />
            React Expert and <br />
            Microsoft MVP in <br />
            Web Technologies
          </p>
        </div>
        <div className="text-white max-w-xl">
          <p className="mb-4 text-[22px] md:text-[30px] font-bold">Meet your instructor</p>
          <p className="text-[13px] md:text-[15px] text-gray-300 leading-relaxed">
            Aurora Scharff is a recognized React expert, Microsoft MVP in Web
            Technologies, and international conference speaker based in Norway. With
            extensive experience in React, Next.js, and React Server Components, she
            played a key role in shaping the React Certification program. The program is
            both comprehensive and practical—focused on real-world skills and aligned
            with industry best practices. Her strong technical background and hands-on
            expertise make her a trusted voice in the React community and a core
            contributor to the React Certification.
          </p>
        </div>
      </div>
    </div>
  );
}
