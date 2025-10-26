import React from "react";

// ===========================Full Responsiv==========================>
import {
  certification20,
  certification18,
  certification21,
  certification12,
  certification17,
  backtag,
  le,
} from "../assets";

export default function LasrCertificates() {
  return (
    <div className="bg-black text-white px-4 sm:px-8 md:px-16 py-16">
      {/* Title */}
      <p className="text-center text-3xl sm:text-4xl md:text-5xl font-bold mb-12">
        Read the latest from <br className="hidden sm:block" />
        Certificates.dev
      </p>

      {/* Article Cards */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center items-center gap-6">
        {[
          {
            img: certification18,
            title:
              "React Frameworks and Server Side Features: Beyond Client Side…",
            desc: `Learn React's server side features: SSR with streaming, static pre-rendering, hydration, Server Components, and Server Functions.`,
            date: "Oct 1, 2025",
          },
          {
            img: certification20,
            title: "React ViewTransition: Smooth Animations Made Simple",
            desc: `Discover React's new ViewTransition component and how it creates smooth, browser native animations.`,
            date: "Sep 17, 2025",
          },
          {
            img: certification21,
            title: "React Concurrent Features: An Overview",
            desc: `Learn React's key concurrent features — useTransition, useDeferredValue, Suspense, and useOptimistic.`,
            date: "Aug 19, 2025",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-gray-800 rounded-2xl overflow-hidden w-full sm:w-[340px] hover:-translate-y-2 transition-transform duration-300"
          >
            <img
              src={item.img}
              alt="article"
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <p className="text-lg sm:text-xl font-semibold mb-3">
                {item.title}
              </p>
              <p className="text-gray-400 text-sm mb-4">{item.desc}</p>

              <div className="flex items-center justify-between text-gray-400 text-xs">
                <div className="flex items-center gap-2">
                  <img
                    className="w-10 h-10 rounded-full"
                    src={certification12}
                    alt=""
                  />
                  <p className="text-white text-sm">Aurora Scharff</p>
                </div>
                <p>{item.date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* See More Button */}
      <div className="flex justify-center mt-10">
        <button className="bg-sky-400 hover:bg-sky-600 text-black font-bold px-8 py-3 rounded-md transition">
          See more articles
        </button>
      </div>

      {/* Testimonials Section */}
      <div className="mt-20 flex flex-col lg:flex-row justify-center items-stretch gap-8 text-gray-300">
        {/* Card 1 */}
        <div className="bg-gray-800 rounded-2xl p-6 flex flex-col justify-between w-full lg:w-[450px]">
          <img src={backtag} alt="" className="w-10 mb-4" />
          <p className="text-sm leading-relaxed">
            The training and preparation to take the React exam as well as the
            coding challenges are well crafted for each level of users. Kudos to
            the whole team who built the end-to-end learning, training, and
            examination. I highly recommend the certification to everyone who
            needs proof of their ability.
          </p>
          <div className="flex items-center gap-3 mt-6">
            <img
              className="w-10 h-10 rounded-full"
              src={certification17}
              alt=""
            />
            <p className="text-[13px] leading-tight">
              <span className="text-white font-bold">Devlin Duldulao</span>
              <br />
              React Expert & Microsoft MVP in Web Technologies
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-gray-800 rounded-2xl p-6 flex flex-col justify-between w-full lg:w-[450px]">
          <img src={backtag} alt="" className="w-10 mb-4" />
          <p className="text-sm leading-relaxed">
            Participating in this certification program has significantly
            deepened my understanding of React. The program clarified advanced
            concepts like hooks, context API, and performance optimization
            techniques. The questions were scenario-based and tested real-world
            knowledge rather than theory. It made me a more confident and
            efficient React developer.
          </p>
          <div className="flex items-center gap-3 mt-6">
            <img className="w-10 h-10 rounded-full" src={le} alt="" />
            <p className="text-[13px] leading-tight">
              <span className="text-white font-bold">Abdallah Labib Hamdan</span>
              <br />
              Frontend Developer at ACS Techs
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
