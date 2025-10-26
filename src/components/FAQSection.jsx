import React, { useState } from "react";
// =====================Full responsiv==========================>
const sections = [
  {
    title: "General",
    questions: [
      "Existing React Certification Customers",
      "What is the current state / roadmap of the React Certification program?",
      "What are the purpose and benefits of React Certification?",
      "Does holding an React Certification guarantee an advantage over the competition when applying for an React position?",
      "What is the timeline for the Junior and Mid-level React Developer exams?",
      "What is the timeline for the Certified Senior React Developer exam?",
      "Who should I contact if I have any questions regarding the Certification program?",
      "What is the validity period of examination vouchers?",
      "Is there an expiry date for the Certificate?",
    ],
  },
  { title: "Payment", questions: [] },
  { title: "Self-Study Training", questions: [] },
  { title: "Bootcamp", questions: [] },
  { title: "Examination", questions: [] },
  { title: "Prerequisites / Who is this for?", questions: [] },
];

export default function FAQSection() {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  return (
    <div className="bg-[#0f0f10] text-gray-200 min-h-screen p-8">
      <div className="max-w-3xl mx-auto">
        {sections.map((section, index) => (
          <div
            key={index}
            className="border border-gray-700 rounded-lg mb-3 bg-[#1a1a1b]"
          >
            <button
              onClick={() => toggleSection(index)}
              className="w-full flex justify-between items-center px-5 py-4 text-left font-semibold text-lg"
            >
              <span className="flex items-center gap-2">
                <span className="text-blue-400">★</span> {section.title}
              </span>
              <span>{openSection === index ? "▲" : "▼"}</span>
            </button>

            {openSection === index && (
              <div className="px-5 pb-4 space-y-3 text-sm text-gray-400">
                {section.questions.length > 0 ? (
                  section.questions.map((q, i) => (
                    <p
                      key={i}
                      className="border-t border-gray-700 pt-2 hover:text-white cursor-pointer transition"
                    >
                      {q}
                    </p>
                  ))
                ) : (
                  <p className="text-gray-500 italic">
                    No questions available yet.
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
