import React from "react";
//===================== Full Responsiv =====================>//
import {
  certification13,
  Annotation1,
  Annotation2,
  Annotation3,
  certification14,
  Annotation,
  certification04,
  tra1,
  tra,
  DIV,
  time,
  time1,
  flow,
  flow1,
  pen,
  book,
  help,
  heart,
  code,
  teck,
} from "../assets";

export default function StepsPart() {
  return (
    <div className="px-4 md:px-10 lg:px-20">
      {/* Title */}
      <div className="flex justify-center text-3xl md:text-5xl font-bold text-white text-center">
        <p>Steps to Certification</p>
      </div>

      {/* Step Cards */}
      <div className="flex flex-col md:flex-row justify-center items-center text-white gap-8 mt-6">
        {[1, 2].map((_, i) => (
          <div key={i} className="p-8 rounded-2xl bg-[#1e2a2e] w-full md:w-[45%]">
            <div>
              <p className="text-2xl font-semibold mb-2">Exam Preparation</p>
              <p className="text-gray-300 text-sm leading-relaxed">
                Review the exam preparation guide to ensure that <br />
                you are familiar with the requirements of the exam <br />
                and clear on what is expected
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Take Examination */}
      <div className="mt-10 mx-auto p-8 text-white rounded-2xl bg-[#1e2a2e] max-w-5xl">
        <p className="text-2xl md:text-3xl font-bold text-center mb-3">
          Take Examination
        </p>
        <p className="text-center text-sm md:text-base mb-6">
          Take the certification online proctored exam, which will consist of
          both multiple-choice questions and practical coding exercises
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-5">
          <img className="w-full md:w-[45%] rounded-xl" src={certification13} alt="" />
          <img className="w-full md:w-[45%] rounded-xl" src={certification14} alt="" />
        </div>
      </div>

      {/* Research Section */}
      <div className="mt-16 text-center text-white">
        <p className="text-2xl md:text-4xl font-bold">
          Research shows clear interest in <br className="hidden md:block" />
          achieving certification
        </p>
        <p className="text-sm md:text-base mt-4 text-gray-300">
          We received more than 2,300 responses from React Developers <br className="hidden md:block" />
          in our pre-launch survey about the Certification Program.
        </p>
      </div>

      {/* Annotations */}
      <div className="flex  flex-wrap justify-center gap-5 text-white mt-10">
        {[Annotation, Annotation1, Annotation2, Annotation3].map((img, i) => (
          <div key={i} className="bg-neutral-800 Cras w-[220px] p-5 rounded-xl text-center">
            <img className="mx-auto w-[80px]" src={img} alt="" />
            <p className="mt-2 text-sm text-gray-300">
              of developers would read <br />
              the docs before taking <br />
              the exam
            </p>
          </div>
        ))}
      </div>

      {/* Certification Levels */}
      <div className="mt-20">
        <p className="text-center text-3xl md:text-4xl font-bold text-white mb-8">
          React Certification Levels
        </p>
        <div className="flex flex-col lg:flex-row justify-center gap-8">
          {/* Junior */}
          <div className="bg-neutral-800 border Cras  hover:border-sky-400 transition rounded-2xl p-6 text-white w-full lg:w-[350px]">
            <img className="w-[55px]" src={certification04} alt="" />
            <p className="text-2xl text-sky-400 font-bold mt-3">
              Junior React Developer
            </p>
            <img className="my-3" src={DIV} alt="" />
            <p className="text-gray-400 text-sm leading-relaxed">
              Validate your React fundamentals with this certification. 
              Demonstrate your ability to work with core concepts and 
              basic implementations, enhancing your credibility with employers.
            </p>
            <button className="mt-20 border text-white px-3 py-2 rounded-md border-sky-400 hover:bg-sky-400 hover:text-black transition">
              View Pricing
            </button>
          </div>

          {/* Mid */}
          <div className="bg-neutral-800 border Cras  hover:border-orange-400 transition rounded-2xl p-6 text-white w-full lg:w-[350px]">
            <img className="w-[55px]" src={flow} alt="" />
            <p className="text-2xl  text-orange-400 font-bold mt-3">
              Mid-Level React Developer
            </p>
            <img className="my-3" src={time} alt="" />
            <p className="text-gray-400 text-sm leading-relaxed">
              Prove your proficiency in intermediate React concepts and 
              real-world applications. Perfect for developers aiming 
              to advance their careers.
            </p>
            <button className="mt-6 border text-white px-3 py-2 rounded-md border-orange-400 hover:bg-orange-400 hover:text-black transition">
              View Pricing
            </button>
          </div>

          {/* Senior */}
          <div className="bg-neutral-800 border Cras transition-all hover:border-green-400  rounded-2xl p-6 text-white w-full lg:w-[350px]">
            <img className="w-[55px]" src={flow1} alt="" />
            <p className="text-2xl text-green-400 font-bold mt-3">
              Senior React Developer
            </p>
            <img className="my-3" src={time1} alt="" />
            <p className="text-gray-400 text-sm leading-relaxed">
              Demonstrate your expertise in React architecture and 
              large-scale application development. Stand out as a 
              top-tier professional.
            </p>
            <button className="mt-6 border text-white px-3 py-2 rounded-md border-green-400 hover:bg-green-400 hover:text-black transition">
              View Pricing
            </button>
          </div>
        </div>
      </div>

      {/* Training Products */}
      <div className="mt-20 ">
        <p className="text-center text-3xl md:text-4xl font-bold text-white mb-8">
          Training Products
        </p>
        <div className=" flex flex-col md:flex-row justify-center gap-6 text-white">
          {/* Self Study */}
          <div className="p-8 rounded-2xl Cras bg-zinc-800 w-full md:w-[45%]">
            <img className="w-[50px] mb-3" src={tra} alt="" />
            <p className="text-2xl font-bold mb-2">Self Study Training</p>
            <p className="text-gray-300 text-sm">
              Prepare at your own pace with our interactive lessons, coding
              exercises, and quizzes.
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <img src={teck} alt="" /> Junior React Developer Certification
              </div>
              <div className="flex items-center gap-2">
                <img src={teck} alt="" /> Mid-Level React Developer Certification
              </div>
              <div className="flex items-center gap-2">
                <img src={teck} alt="" /> Senior React Developer Certification
              </div>
            </div>
            <button className="border text-xs border-sky-400 hover:bg-sky-400 transition rounded-md px-3 py-2 mt-6">
              Learn more
            </button>
          </div>

          {/* Bootcamp */}
          <div className="p-8 Cras rounded-2xl bg-zinc-800 w-full md:w-[45%]">
            <img className="w-[60px] mb-3" src={tra1} alt="" />
            <p className="text-2xl font-bold mb-2">Live Bootcamps</p>
            <p className="text-gray-300 text-sm">
              Prefer an immersive, instructor-led experience? Level up with
              our intensive bootcamps.
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <img src={teck} alt="" /> 3-Day Mid-Level React Developer Bootcamp
              </div>
              <div className="flex items-center gap-2">
                <img src={teck} alt="" /> 3-Day Senior React Developer Bootcamp
              </div>
            </div>
            <button className="border text-xs border-sky-400 hover:bg-sky-400 transition rounded-md px-3 py-2 mt-6">
              Learn more
            </button>
          </div>
        </div>
      </div>

      {/* Launch Benefits */}
      <div className="mt-24">
        <p className="text-center text-2xl md:text-3xl text-white font-bold mb-10">
          Get your React Certification now during the <br /> Launch and enjoy these benefits:
        </p>
        <div className="flex flex-wrap  justify-center gap-6">
          {[pen, tra, book, code, heart].map((img, i) => (
            <div  key={i} className="bg-neutral-800 Cras rounded-2xl w-[160px] h-[220px] p-4 flex flex-col justify-between items-center text-white">
              <img className="w-[40px]" src={img} alt="" />
              <p className="text-center text-sm text-gray-300">
                {i === 0 && "Early access to the self-study training"}
                {i === 1 && "Priority delivery for your certification voucher"}
                {i === 2 && "Early access to the full preparation guide"}
                {i === 3 && "Launch Price Discounts"}
                {i === 4 && "Be First to be Certified"}
              </p>
              <img className="w-[25px]" src={help} alt="" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
