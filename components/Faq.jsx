"use client";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import satoshi from "@/public/fonts/Satoshi";

const Faq = () => {
  const [faqs, setFaqs] = useState([
    {
      question: "Can I link notes to specific dates?",
      answer: "Yes, you can link notes to specific dates...",
      openAns: false,
    },
    {
      question: "Are My Notes Synced Across Devices?",
      answer: "Yes, your notes synced across devices...",
      openAns: false,
    },
    {
      question: "How is a journal entry different from a note?",
      answer:
        "Journal entries are more personal reflections tied to moods or days, while notes are for quick ideas and tasks.",
      openAns: true,
    },
    {
      question: " Can I track my mood in journal entries?",
      answer: "Yes, your notes synced across devices...",
      openAns: false,
    },
    {
      question: "Can I add photos to journal entries?",
      answer: "Yes, your notes synced across devices...",
      openAns: false,
    },
    {
      question: "Can I view monthly expense summaries?",
      answer: "Yes, your notes synced across devices...",
      openAns: false,
    },
    {
      question: "Are My Notes Synced Across Devices?",
      answer: "Yes, your notes synced across devices...",
      openAns: false,
    },
  ]);

  const toggleFaq = (i) => {
    setFaqs((prev) =>
      prev.map((faq, ind) =>
        ind === i ? { ...faq, openAns: !faq.openAns } : faq
      )
    );
  };

  // const toggleFaq1 = (i) => {
  //   setFaqs((prev) =>
  //     prev.map((faq, ind) => ({
  //       ...faq,
  //       openAns: ind === i ? !faq.openAns : false, 
  //     }))
  //   );
  // };

  return (
    <div>
      <section className="mt-20  px-3">
        <div className="flex text-center justify-center">
          <h2 className="text-3xl lg:text-5xl font-bold">
            Frequently Asked <span className="bg-orange-100">Questions</span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto mt-15">
          {faqs.map((faq, i) => (
            <div
              key={i}
              onClick={() => toggleFaq(i)}
              className="cursor-pointer shadow-lg border border-gray-50 rounded-2xl px-7 py-5 mb-8"
            >
              <div className="flex justify-between gap-5">
                <div
                  className={`lg:text-2xl text-lg font-semibold ${
                    faq.openAns ? "text-blue-600" : "text-black"
                  }`}
                >
                  <h3>{faq.question}</h3>
                </div>
                <div
                  className={`text-blue-600 ${faq.openAns ? "rotate-180" : ""}`}
                >
                  <ChevronDown />
                </div>
              </div>

              {faq.openAns && (
                <div
                  className={`text-xl text-gray-800 mt-7 ${satoshi.className}`}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Faq;
