"use client";
import { useState } from "react";

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

interface FaqProps {
  title?: string;
  subtitle?: string;
  faqs?: FaqItem[];
}

export default function FaqSection({ 
  title = "Frequently Asked Questions", 
  subtitle = "Find answers to common questions",
  faqs = [] 
}: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="bg-gray-50 py-8 md:py-12 lg:py-16 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 md:mb-10">
          <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-2 md:mb-3">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm md:text-base lg:text-lg text-gray-600">
              {subtitle}
            </p>
          )}
        </div>

        {/* FAQ Items */}
        <div className="space-y-3 md:space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.id || index}
              className="bg-white rounded-lg md:rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-md"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full px-4 md:px-6 py-4 md:py-5 flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-all"
                aria-expanded={openIndex === index}
              >
                <span className="text-sm md:text-base lg:text-lg font-semibold text-gray-900 pr-4 flex-1">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 md:w-6 md:h-6 text-[#09256B] transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-4 md:px-6 pb-4 md:pb-5 pt-0">
                  <p className="text-xs md:text-sm lg:text-base text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

