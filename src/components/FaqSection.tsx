"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

interface CategoryFaq {
  category: string;
  faqs: FaqItem[];
}

const FAQ_DATA: CategoryFaq[] = [
  {
    category: "About the Course",
    faqs: [
      {
        question: "What types of corporate training programs does Accredian offer?",
        answer:
          "Accredian offers comprehensive executive learning programs spanning Product Management, Data Science & Gen-AI, Senior Leadership, Operations Excellence, Digital Transformation, and Fintech.",
      },
      {
        question: "What domain specializations are available?",
        answer:
          "Specializations include AI/ML Engineering, Product Strategy, Business Analytics, Cybersecurity, Cloud Operations, and Executive Management.",
      },
      {
        question: "How long do typical enterprise programs take to complete?",
        answer:
          "Programs range from intensive 4-week workshops to 6-month and 11-month executive postgraduate diplomas tailored to your company's schedule.",
      },
    ],
  },
  {
    category: "About the Delivery",
    faqs: [
      {
        question: "Are the programs conducted live online or on-site at our enterprise location?",
        answer:
          "We offer flexible hybrid delivery formats: live interactive virtual sessions, on-premise executive bootcamps, or self-paced blended learning.",
      },
      {
        question: "How is learning progress tracked for our employees?",
        answer:
          "Enterprise administrators get access to a state-of-the-art LMS dashboard displaying real-time attendance, assignment completion, skill assessments, and ROI analytics.",
      },
    ],
  },
  {
    category: "Miscellaneous",
    faqs: [
      {
        question: "Can Accredian customize program content for our company's unique tech stack?",
        answer:
          "Yes! Our curriculum team works closely with your engineering and HR leaders to incorporate your internal tools, workflows, and case studies into the curriculum.",
      },
      {
        question: "What are the fee structures and corporate bulk discount options?",
        answer:
          "We provide customized enterprise pricing, tier-based group discounts, and deferred milestone payment structures. Click 'Enquire Now' to get a quote.",
      },
    ],
  },
];

interface FaqSectionProps {
  onEnquireClick?: () => void;
}

export default function FaqSection({ onEnquireClick }: FaqSectionProps) {
  const [activeCategory, setActiveCategory] = useState("About the Course");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const currentCategoryData =
    FAQ_DATA.find((item) => item.category === activeCategory) || FAQ_DATA[0];

  return (
    <section id="faqs" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Title */}
        <div className="text-left">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Frequently Asked <span className="text-[#1A73E8]">Questions</span>
          </h2>
        </div>

        {/* 2-Column Section: Left Tabs & Right Accordions */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Category Tabs */}
          <div className="md:col-span-4 flex flex-col gap-4">
            {FAQ_DATA.map((cat) => {
              const isActive = activeCategory === cat.category;
              return (
                <button
                  key={cat.category}
                  onClick={() => {
                    setActiveCategory(cat.category);
                    setOpenIndex(0);
                  }}
                  className={`w-full text-center py-4 px-6 rounded-xl font-bold text-sm sm:text-base transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-white text-[#1A73E8] shadow-lg shadow-slate-200/80 border border-slate-150"
                      : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-50"
                  }`}
                  id={`faq-tab-${cat.category.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {cat.category}
                </button>
              );
            })}
          </div>

          {/* Right Column: Accordion Questions */}
          <div className="md:col-span-8 space-y-5">
            {currentCategoryData.faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full text-left py-4 px-2 font-semibold text-slate-800 text-base sm:text-lg flex items-center justify-between gap-4 cursor-pointer hover:text-[#1A73E8] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <svg
                      className={`w-5 h-5 text-slate-400 shrink-0 transform transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#1A73E8]" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </button>

                  {isOpen && (
                    <div className="py-3 px-2 text-slate-600 text-sm leading-relaxed border-t border-slate-100 font-medium">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

        {/* Bottom Center Enquire Now Button */}
        <div className="flex justify-center pt-6">
          <button
            onClick={onEnquireClick}
            className="px-9 py-3.5 bg-[#1D61E7] hover:bg-blue-700 text-white font-bold text-sm sm:text-base rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl transition-all cursor-pointer transform active:scale-95"
            id="faq-enquire-btn"
          >
            Enquire Now
          </button>
        </div>

      </div>
    </section>
  );
}
