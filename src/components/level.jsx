import React, { useState } from "react";
import "./MidLevelPricing.css";
import {
  an,
  certification17,
  certification19,
  certification15,
  certification16,
  git1,
  git,
} from "../assets";

export default function MidLevelPricing() {
  const [level, setLevel] = useState("Mid-Level");

  const LEVELS = ["Junior", "Mid-Level", "Senior"];

  const cards = [
    {
      role: "Exam Only",
      price: 170,
      discount: "5% OFF",
      features: [
        "Preparation Guide Access",
        "Discord Community Access",
        "Mid-level Exam Voucher",
      ],
    },
    {
      role: "Exam & Preparation bundle",
      price: 340,
      discount: "10% OFF",
      features: [
        "Preparation Guide Access",
        "Discord Community Access",
        "Self-Study Training Access",
        "Training Challenge Solutions",
        "Free Retake",
        "Mid-level Exam Voucher",
        "Trial Exam",
      ],
    },
    {
      role: "Exam, Preparation & Bootcamp bundle",
      price: 599,
      discount: "40% OFF",
      features: [
        "Preparation Guide Access",
        "Discord Community Access",
        "Self-Study Training Access",
        "Training Challenge Solutions",
        "Mid-level Exam Voucher",
        "Free Retakes",
        "Intensive Bootcamp Training",
        "Trial Exam",
      ],
    },
  ];

  const highlightIndex = level === "Mid-Level" ? 1 : level === "Junior" ? 0 : 2;

  return (
    <div className="pricing-container px-4 sm:px-6 md:px-10 lg:px-20 text-white">
      {/* Header */}
      <div className="flex justify-center mt-10 text-3xl sm:text-4xl md:text-5xl font-bold text-center">
        <p>Choose Your Level</p>
      </div>

      {/* Tabs */}
      <div className="tabs flex flex-wrap justify-center mt-6 gap-4">
        {LEVELS.map((l) => (
          <button
            key={l}
            className={`tab-btn ${level === l ? "active" : ""}`}
            onClick={() => setLevel(l)}
          >
            {l}
          </button>
        ))}
      </div>

      {/* Description */}
      <div className="flex justify-center mt-8">
        <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-3xl text-center px-2">
          The Mid-Level React Developer certification bridges the gap between
          junior and senior expertise, validating your advanced skills and
          preparing you for senior-level challenges. Consider investing in the
          Senior package now, as it includes both Mid-Level and Senior
          certifications, offering the most cost-effective path to fully advance
          your React career.
        </p>
      </div>

      {/* Cards */}
      <div className="cards flex flex-col sm:flex-row flex-wrap justify-center gap-6 mt-8">
        {cards.map((card, i) => {
          const isHighlight = i === highlightIndex;
          const small = level === "Junior" && i !== 0;

          return (
            <div
              key={card.role}
              className={`card relative bg-[#1e2a2e] rounded-xl p-6 w-full sm:w-[270px] md:w-[300px] transition-all duration-500 ${
                isHighlight ? "highlight border-2 border-orange-500" : ""
              } ${small ? "opacity-60 scale-95" : ""}`}
            >
              {isHighlight && (
                <div className="absolute top-0 left-0 w-full bg-orange-500 text-white text-xs py-1 rounded-t-xl text-center font-semibold">
                  BEST VALUE
                </div>
              )}
              <h3 className="mt-5 text-lg font-semibold">{card.role}</h3>
              <div className="flex justify-between items-center mt-3 mb-3">
                <span className="text-2xl font-bold">${card.price}</span>
                <span className="text-green-400 font-semibold">
                  {card.discount}
                </span>
              </div>
              <ul className="text-gray-300 text-sm space-y-2">
                {card.features.map((f, j) => (
                  <li key={j}>• {f}</li>
                ))}
              </ul>
              <button className="buy-btn bg-sky-500 hover:bg-sky-700 text-white w-full py-2 mt-6 rounded-md font-semibold">
                Buy Now →
              </button>
            </div>
          );
        })}
      </div>

      {/* Logo/Image */}
      <div className="flex justify-center mt-10">
        <img
          src={an}
          alt="an"
          className="w-[250px] sm:w-[300px] md:w-[400px] h-auto"
        />
      </div>

      {/* Board Section */}
      <div className="mt-20 text-center">
        <p className="text-4xl sm:text-5xl md:text-6xl font-bold mb-10">
          Board
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 justify-items-center">
          {[
            {
              img: certification19,
              name: "Aurora Scharff",
              role: "React Expert & Microsoft MVP in Web Technologies",
              logo: git,
            },
            {
              img: certification15,
              name: "Alain Chautard",
              role:
                "Google Developer Expert & Microsoft MVP in Web Technologies",
              logo: git,
            },
            {
              img: certification16,
              name: "Alex Kyriakidis",
              role:
                "Founder & CEO of certificates.dev and Vue School",
              logo: git,
            },
            {
              img: certification17,
              name: "Devlin Duldulao",
              role: "React Expert & Microsoft MVP in Web Technologies",
              logo: git1,
            },
          ].map((person, i) => (
            <div
              key={i}
              className="bg-[#3c37375e] rounded-2xl w-[250px] sm:w-[280px] overflow-hidden hover:scale-105 transition-all duration-500"
            >
              <img
                className="w-full h-[180px] object-cover"
                src={person.img}
                alt={person.name}
              />
              <div className="p-4">
                <p className="text-xl font-semibold mb-2">{person.name}</p>
                <p className="text-gray-300 text-sm mb-4">{person.role}</p>
                <img className="w-[100px]" src={person.logo} alt="Git Logo" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
