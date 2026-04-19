'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Is my document stored?",
      answer: "No. Your NDA is analyzed and immediately deleted. We don't store any files.",
    },
    {
      question: "Is this legal advice?",
      answer: "No. This is an AI-powered information tool. For legal advice, consult a qualified attorney.",
    },
    {
      question: "How accurate is the analysis?",
      answer: "Our AI identifies common NDA risks with high accuracy. However, always review the original document yourself.",
    },
    {
      question: "What file formats are supported?",
      answer: "PDF only, up to 5MB.",
    },
    {
      question: "Can I analyze more than one NDA?",
      answer: "Yes. Your first analysis is free. After that, it's $1.99 per document.",
    },
    {
      question: "What if I don't understand the results?",
      answer: "We explain everything in plain English. No legal jargon. If you need more help, consult a lawyer.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg border border-gray-200">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between"
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-gray-500 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}