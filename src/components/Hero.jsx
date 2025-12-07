import React from "react";
import { About, Core, CoreValues, Images, Mission } from "./HeroData";
import { FaLaptopCode } from "react-icons/fa6";
import { FaGlobe } from "react-icons/fa";
import { FaRocket } from "react-icons/fa6";

export default function Hero() {
  return (
    <div>
      {/* ABOUT */}
      <div>
        {About.map((i) => {
          return (
            <div className="bg-[#75b7f527] py-20 flex-wrap md:py-32">
              <div className="flex justify-center text-[35px] md:text-[60px] font-bold gap-3 px-4 text-center">
                <h1>{i.h1}</h1>
                <span className="text-sky-500">{i.span}</span>
              </div>

              <div className="flex justify-center text-center px-4">
                <p className="w-full md:w-[50rem] text-[18px] md:text-[25px] text-gray-600">
                  {i.p}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* MISSION + IMAGES */}
      <div className="flex flex-col lg:flex-row justify-center gap-10 pt-20 bg-[#75b7f51c] px-4">
        {Mission.map((i) => {
          return (
            <div>
              <div className="w-full md:w-[500px] mt-10 md:mt-28">
                <h1 className="text-sky-500 text-[26px] md:text-[30px] font-bold mb-3">
                  {i.h1}
                </h1>
                <p className="mb-5 text-gray-700">{i.p1}</p>
                <p className="text-gray-700">{i.p2}</p>

                {/* GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 mt-5 gap-4">
                  <div className="flex gap-2">
                    <div className="bg-sky-200 rounded-full w-8 h-8 flex items-center justify-center">
                      <FaLaptopCode />
                    </div>
                    <p>{i.p3}</p>
                  </div>

                  <div className="flex gap-2">
                    <div className="bg-sky-200 rounded-full w-8 h-8 flex items-center justify-center">
                      <FaGlobe />
                    </div>
                    <p>{i.p4}</p>
                  </div>

                  <div className="flex gap-2">
                    <div className="bg-sky-200 rounded-full w-8 h-8 flex items-center justify-center"></div>
                    <p>{i.p5}</p>
                  </div>

                  <div className="flex gap-2">
                    <div className="bg-sky-200 rounded-full w-8 h-8 flex items-center justify-center">
                      <FaRocket />
                    </div>

                    <p>{i.p6}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* IMAGES RIGHT SIDE */}
        <div className="pb-16">
          {Images.map((i) => {
            return (
              <div className="flex flex-col items-center">
                <img
                  className="w-full max-w-[515px] rounded-[15px]"
                  src={i.img}
                  alt=""
                />

                <div className="flex gap-4 mt-2 flex-col sm:flex-row">
                  <img
                    className="w-full sm:w-[250px] rounded-[15px]"
                    src={i.img2}
                    alt=""
                  />
                  <img
                    className="w-full sm:w-[250px] rounded-[15px]"
                    src={i.img3}
                    alt=""
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CORE SECTION */}
      <div className="mt-10 px-4">
        {Core.map((i) => {
          return (
            <div>
              <h1 className="text-center text-[26px] md:text-[30px] font-bold">
                {i.h1}
              </h1>
              <div className="flex justify-center text-gray-600 text-center">
                <p className="max-w-[40rem]">{i.p}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* CORE VALUES */}
      <div className="flex flex-col md:flex-row justify-center gap-5 md:gap-2 mt-20 mb-4 px-4">
        {CoreValues.map((i) => {
          return (
            <div className="w-full md:w-[400px] shadow-xl rounded-2xl p-10">
              <div className="flex justify-center mb-5">
                <img className="w-16 rounded-full" src={i.imge} alt="" />
              </div>
              <h1 className="text-center font-bold mb-2">{i.h1}</h1>
              <p className="text-center text-gray-500">{i.p}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
