import React from "react";
import { Footere, Learning } from "./FotterData";

export default function Footer() {
  return (
    <div className="mt-20">

      {/* ---------------------- Learning Section ---------------------- */}
      <div className="flex justify-center mb-10 px-4">
        {Learning.map((i, idx) => (
          <div
            key={idx}
            className="w-full max-w-6xl bg-sky-500 p-6 md:p-10 rounded-2xl text-white flex flex-col md:flex-row justify-between items-center gap-8"
          >
            <div className="text-center md:text-left">
              <h1 className="text-[20px] md:text-[24px] font-semibold mb-1">{i.h1}</h1>
              <p className="font-semibold mb-5">{i.p}</p>
              <button className="bg-white text-sky-700 py-2 px-6 rounded-full font-semibold shadow hover:bg-sky-800 hover:text-white transition-all">
                {i.button}
              </button>
            </div>

            <img src={i.img} alt="" className="w-40 sm:w-52 md:w-64" />
          </div>
        ))}
      </div>

      {/* ---------------------- Footer Content ---------------------- */}
      <div className="bg-slate-300 py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto bg-white rounded-xl p-8 sm:p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 shadow">

          {Footere.map((i, idx) => (
            <div key={idx} className="space-y-4">

              {/* Paragraph Top */}
              {i.p2 && <p className="text-sm">{i.p2}</p>}

              {/* Social Icons */}
              <div className="flex gap-3">
                {i.img1 && <img className="w-5 cursor-pointer" src={i.img1} alt="" />}
                {i.img2 && <img className="w-5 cursor-pointer" src={i.img2} alt="" />}
                {i.img3 && <img className="w-5 cursor-pointer" src={i.img3} alt="" />}
                {i.img4 && <img className="w-5 cursor-pointer" src={i.img4} alt="" />}
              </div>

              {/* Description */}
              {i.p1 && <p className="text-sm">{i.p1}</p>}

              {/* Logo */}
              {i.img5 && <img className="w-20" src={i.img5} alt="" />}

              {/* List Section */}
              <ul className="space-y-2 text-sm">

                {i.li1 && <li>{i.li1}</li>}
                {i.li2 && <li>{i.li2}</li>}
                {i.li3 && <li>{i.li3}</li>}
                {i.li4 && <li>{i.li4}</li>}
                {i.li5 && <li>{i.li5}</li>}

                {/* Custom Row 1 */}
                {i.li41 && (
                  <li className="flex items-center gap-2">
                    {i.img0 && <img className="w-5" src={i.img0} alt="" />}
                    {i.li41}
                  </li>
                )}

                {/* Custom Row 2 */}
                {i.li51 && (
                  <li className="flex items-center gap-2">
                    {i.img10 && <img className="w-5" src={i.img10} alt="" />}
                    {i.li51}
                  </li>
                )}

              </ul>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}
