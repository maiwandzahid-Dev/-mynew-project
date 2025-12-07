import React, { useState } from "react";
import { button, Data } from "./NavbarData";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      {/* NAVBAR */}
      <div className="flex justify-between items-center px-5 md:px-14  fixed top-0 left-0 w-full z-50  bg-white shadow">

        {/* LEFT SIDE */}
        {Data.map((i, idx) => {
          return (
            <div key={idx}>
              <img src={i.image} alt="" className="w-28 md:w-auto " />

              {/* Desktop Menu */}
              <ul className="hidden md:flex gap-10 mt-2">
                <li className="hover:text-sky-500 cursor-pointer hover:font-semibold">{i.li1}</li>
                <li className="hover:text-sky-500 cursor-pointer hover:font-semibold">{i.li2}</li>
                <li className="hover:text-sky-500 cursor-pointer hover:font-semibold">{i.li3}</li>
                <li className="hover:text-sky-500 cursor-pointer hover:font-semibold">{i.li4}</li>
                <li className="hover:text-sky-500 cursor-pointer hover:font-semibold">{i.li5}</li>
              </ul>
            </div>
          );
        })}

        {/* Desktop Buttons */}
        <div className="hidden md:flex">
          {button.map((i, idx) => {
            return (
              <div key={idx} className="flex gap-5">
                <button className="border border-gray-400 py-2 px-5 rounded-full hover:bg-sky-500 transition-all">
                  {i.button1}
                </button>
                <button className="py-2 px-5 rounded-full bg-sky-500 hover:bg-sky-600 text-white transition-all">
                  {i.button2}
                </button>
              </div>
            );
          })}
        </div>

        {/* Mobile Menu Button (Same Position Always) */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✖" : "☰"}
        </button>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white px-5 py-5 shadow-lg">

          {/* Mobile List */}
          {Data.map((i, idx) => (
            <ul key={idx} className="flex flex-col gap-4 mt-5">
              <li className="hover:text-sky-500 cursor-pointer">{i.li1}</li>
              <li className="hover:text-sky-500 cursor-pointer">{i.li2}</li>
              <li className="hover:text-sky-500 cursor-pointer">{i.li3}</li>
              <li className="hover:text-sky-500 cursor-pointer">{i.li4}</li>
              <li className="hover:text-sky-500 cursor-pointer">{i.li5}</li>
            </ul>
          ))}

          {/* Buttons */}
          {button.map((i, idx) => (
            <div key={idx} className="flex flex-col gap-4 mt-5">
              <button className="border border-gray-400 py-2 px-5 rounded-full hover:bg-sky-500 transition">
                {i.button1}
              </button>
              <button className="py-2 px-5 rounded-full bg-sky-500 hover:bg-sky-600 text-white transition">
                {i.button2}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
