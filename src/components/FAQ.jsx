import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

export default function FAQ() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      question: "How long does a typical construction project take?",
      answer: "Project timelines vary based on scope and complexity. A residential home typically takes 6-12 months, while commercial projects can range from 8-18 months. We provide detailed timelines during the planning phase and keep you updated throughout the process."
    },
    {
      question: "Do you handle permits and inspections?",
      answer: "Yes! We manage all necessary permits, licenses, and inspections required for your project. Our team has extensive experience navigating local regulations and building codes, ensuring full compliance throughout the construction process."
    },
    {
      question: "What is your payment structure?",
      answer: "We typically work on a milestone-based payment schedule. This includes an initial deposit, progress payments at key project stages, and final payment upon completion. We'll provide a detailed payment schedule in your project proposal that aligns with your budget and project timeline."
    },
    {
      question: "Can you work within my budget?",
      answer: "Absolutely! We understand that every project has budget constraints. During our initial consultation, we'll discuss your budget and develop a plan that maximizes value while meeting your goals. We're transparent about costs and provide detailed estimates upfront."
    },
    {
      question: "Do you provide warranties on your work?",
      answer: "Yes, we stand behind our work with comprehensive warranties. We offer a one-year warranty on workmanship and pass through manufacturer warranties on materials and equipment. We're committed to your satisfaction long after project completion."
    },
    {
      question: "What happens if there are unexpected issues during construction?",
      answer: "We conduct thorough site assessments to minimize surprises, but if unexpected issues arise, we communicate immediately with transparent solutions and cost implications. Our experienced team is skilled at problem-solving and will work with you to address any challenges efficiently."
    }
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="faq" className="py-16 md:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg md:text-xl text-gray-600">Everything you need to know about working with us</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-gray-200 rounded-lg overflow-hidden transition-all hover:shadow-md"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full flex items-center justify-between p-4 md:p-6 text-left bg-white hover:bg-gray-50 transition"
              >
                <span className="text-base md:text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 md:w-6 md:h-6 text-orange-600 flex-shrink-0 transition-transform duration-300 ${
                    openFaq === idx ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openFaq === idx ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="p-4 md:p-6 pt-0 text-sm md:text-base text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition inline-flex items-center gap-2"
          >
            Contact Us <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}