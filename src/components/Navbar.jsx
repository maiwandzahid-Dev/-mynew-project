import React, { useState } from "react";
//===================== Full Responsiv =====================>//
import { navLinks } from "../constants/index";
import { certification04, night } from "../assets/index";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-gray-900 text-white relative">
      {/* Left Logo */}
      <div className="flex items-center space-x-2">
        <img src={certification04} alt="Logo" className="w-10 h-10" />
      </div>

      {/* Hamburger button (for mobile) */}
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="focus:outline-none"
        >
          <svg
            className="w-7 h-7 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Middle Nav Links (Desktop) */}
      <ul className="hidden md:flex items-center space-x-8">
        {navLinks.map((link) => (
          <li key={link.id}>
            {link.external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sky-400 transition"
              >
                {link.label} ↗
              </a>
            ) : (
              <a href={link.href} className="hover:text-sky-400 transition">
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>

      {/* Right Side (Desktop buttons) */}
      <div className="hidden md:flex items-center space-x-4">
        <button className="px-5 py-2 rounded-lg bg-sky-400 text-black font-semibold hover:bg-sky-500 transition">
          Buy Now
        </button>
        <button className="flex items-center justify-center h-10 rounded-full transition">
          <img src={night} alt="Dark Mode" className="h-8" />
        </button>
      </div>

      {/* Mobile Menu (Dropdown) */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-gray-900 border-t border-gray-700 md:hidden flex flex-col items-center space-y-4 py-4 z-50">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="text-white hover:text-sky-400 transition"
              target={link.external ? "_blank" : "_self"}
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
              {link.external && " ↗"}
            </a>
          ))}

          <button className="px-5 py-2 rounded-lg bg-sky-400 text-black font-semibold hover:bg-sky-500 transition">
            Buy Now
          </button>

          <button className="flex items-center justify-center h-10 rounded-full transition">
            <img src={night} alt="Dark Mode" className="h-8" />
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
