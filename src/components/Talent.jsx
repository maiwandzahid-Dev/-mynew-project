import React from "react";
import { Asked, form, Form, Guidance, Questions, Staff } from "./TalentData";

export default function Talent() {
  return (
    <div className="px-4 md:px-10 lg:px-20">

      {/* -------------------- Guidance Section -------------------- */}
      <div className="mt-20 text-center">
        {Guidance.map((i, idx) => (
          <div key={idx}>
            <h1 className="text-[25px] font-bold mb-3">{i.h1}</h1>
            <p className="max-w-3xl mx-auto">{i.p}</p>
          </div>
        ))}
      </div>

      {/* -------------------- Staff Section -------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center mt-20">
        {Staff.map((i, idx) => (
          <div key={idx} className="relative w-full max-w-[350px]">
            <img
              className="w-full rounded-2xl h-[350px] object-cover"
              src={i.img}
              alt=""
            />

            <div className="absolute bottom-0  w-full p-6 text-white rounded-b-2xl">
              <h1 className="font-bold mb-2">{i.h1}</h1>
              <p className="text-sm">{i.p}</p>

              <div className="mt-3">
                <div className="w-10 h-10 rounded-full border border-white cursor-pointer hover:bg-sky-700"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Slider Dots */}
      <div className="flex justify-center gap-3 mt-10">
        <div className="w-11 h-11 rounded-full border border-sky-600 hover:bg-sky-600 cursor-pointer"></div>
        <div className="w-11 h-11 rounded-full border border-sky-600 bg-sky-500 hover:bg-sky-800 cursor-pointer"></div>
      </div>

      {/* -------------------- Questions Title Section -------------------- */}
      <div className="mt-32 mb-10 text-center">
        {Questions.map((i, idx) => (
          <div key={idx}>
            <h1 className="font-bold text-[25px]">{i.h1}</h1>
            <p>{i.p}</p>
          </div>
        ))}
      </div>

      {/* -------------------- Asked Questions -------------------- */}
      <div className="flex flex-col gap-4 items-center">
        {Asked.map((i, idx) => (
          <div
            key={idx}
            className="w-full max-w-3xl shadow-md rounded-xl p-5"
          >
            <div className="flex justify-between items-center">
              <h1 className="font-semibold">{i.h1}</h1>
              <p className="text-[24px] cursor-pointer w-10 h-10 text-center rounded-full shadow">
                {i.p1}
              </p>
            </div>
            <p className="text-gray-700 mt-2">{i.p2}</p>
          </div>
        ))}
      </div>

      {/* -------------------- Form Section -------------------- */}
      <div className="mt-32 mb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* Form Left Content */}
        {Form.map((i, idx) => (
          <div key={idx} className="max-w-lg">
            <h1 className="text-[35px] font-bold">{i.h1}</h1>
            <p className="text-gray-600 mb-3">{i.p1}</p>

            <div className="flex gap-3 mb-3">
              <img className="w-5" src={i.img1} alt="" />
              <p>{i.p2}</p>
            </div>

            <div className="flex gap-3 mb-3">
              <img className="w-5 h-5 mt-1" src={i.img2} alt="" />
              <p>{i.p3}</p>
            </div>

            <div className="flex gap-3">
              <img className="w-5" src={i.img3} alt="" />
              <p>{i.p4}</p>
            </div>
          </div>
        ))}

        {/* Form Input Card */}
        {form.map((i, idx) => (
          <div
            key={idx}
            className="border py-8 px-5 rounded-2xl shadow w-full max-w-lg"
          >
            {/* Full Name */}
            <div>
              <h1 className="font-semibold mb-3">{i.h2}</h1>
              <div className="flex relative mb-5">
                <img className="absolute w-5 left-4 top-3" src={i.img4} alt="" />
                <input
                  type="text"
                  className="py-2 w-full px-12 border border-black rounded-full outline-none"
                  placeholder={i.input1}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <h1 className="font-semibold mb-3">{i.h3}</h1>
              <div className="flex relative mb-4">
                <img className="absolute w-5 left-4 top-3" src={i.img5} alt="" />
                <input
                  type="text"
                  className="py-2 w-full px-12 border border-black rounded-full outline-none"
                  placeholder={i.input2}
                />
              </div>
            </div>

            {/* Message */}
            <div className="mb-8">
              <h1 className="font-semibold mb-3">{i.h4}</h1>
              <div className="relative">
                <img className="absolute w-5 left-4 top-4" src={i.img6} alt="" />
                <textarea
                  className="py-3 w-full px-12 border border-black rounded-xl outline-none h-32"
                  placeholder={i.input3}
                ></textarea>
              </div>
            </div>

            {/* Checkbox */}
            <div className="flex justify-between items-center rounded-md border border-gray-400 bg-gray-100 p-5 shadow">
              <div className="flex items-center gap-2">
                <input type="checkbox" className="w-6 h-6" />
                <p>{i.p0}</p>
              </div>
              <img className="w-14" src={i.img7} alt="" />
            </div>

            {/* Submit Button */}
            <div className="flex justify-center mt-6">
              <button className="flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-20 py-3 rounded-full">
                <img className="w-5 h-5 mt-1" src={i.img8} alt="" />
                {i.button}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
