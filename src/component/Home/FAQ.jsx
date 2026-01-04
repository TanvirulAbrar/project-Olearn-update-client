import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Are the courses free or paid?",
      answer:
        "O-Learn offers both free and premium courses. Free courses provide great foundational knowledge, while premium courses include advanced content, projects, quizzes, and verified certificates.",
    },
    {
      question: "Do I get a certificate after completing a course?",
      answer:
        "Yes! Every completed course awards a shareable certificate. Premium courses include verified certificates with unique IDs that you can add to your LinkedIn profile or resume.",
    },
    {
      question: "Can I learn on my mobile device?",
      answer:
        "Absolutely! O-Learn is fully responsive and works perfectly on phones, tablets, and desktops. Download videos for offline viewing (premium feature) and learn anywhere.",
    },
    {
      question: "How long do I have access to a course?",
      answer:
        "Lifetime access! Once enrolled, you can revisit the course materials, videos, and updates anytime—no expiration dates.",
    },
    {
      question: "Are the instructors qualified?",
      answer:
        "Yes—all instructors are industry experts with years of real-world experience. They are carefully selected and their profiles include ratings and student reviews.",
    },
    {
      question: "Is there a refund policy?",
      answer:
        "We offer a 7-day money-back guarantee on all premium courses. If you're not satisfied, contact support for a full refund—no questions asked.",
    },
    {
      question: "Can I interact with instructors or other students?",
      answer:
        "Yes! Each course has a discussion section for Q&A. Premium students get priority responses from instructors.",
    },
    {
      question: "How do I get started?",
      answer:
        "Simply sign up for free, browse courses, and enroll. No credit card required for free courses—start learning in minutes!",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about O-Learn
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="w-6 h-6 text-indigo-600" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-indigo-600" />
                )}
              </button>

              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600">
            Still have questions?{" "}
            <a
              href="/contact"
              className="text-indigo-600 font-medium hover:underline"
            >
              Contact our support team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
