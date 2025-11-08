import React, { useEffect, useState } from "react";
import {
  Building2,
  Hammer,
  Wrench,
  HardHat,
  LandPlot,
  Home,
  Banknote,
  FileCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function ServicesCarousel() {
  const services = [
    {
      icon: <Building2 className="w-12 h-12" />,
      title: "Commercial Construction",
      description:
        "We specialize in large-scale commercial projects including offices, retail spaces, and industrial facilities.",
      category: "Construction",
    },
    {
      icon: <Hammer className="w-12 h-12" />,
      title: "Residential Building",
      description:
        "From custom homes to multi-family developments, we bring your residential vision to life.",
      category: "Residential",
    },
    {
      icon: <Wrench className="w-12 h-12" />,
      title: "Renovation & Remodeling",
      description:
        "Transform existing spaces with our expert renovation and remodeling services.",
      category: "Renovation",
    },
    {
      icon: <HardHat className="w-12 h-12" />,
      title: "Project Management",
      description:
        "End-to-end project management ensuring timely delivery and quality workmanship.",
      category: "Management",
    },
    {
      icon: <LandPlot className="w-12 h-12" />,
      title: "Land & Real Estate",
      description:
        "We assist in identifying, acquiring, and developing premium land and real estate properties.",
      category: "Real Estate",
    },
    {
      icon: <Home className="w-12 h-12" />,
      title: "Property Consultation",
      description:
        "Get expert advice for property investments, valuations, and development potential.",
      category: "Consulting",
    },
    {
      icon: <Banknote className="w-12 h-12" />,
      title: "Loan Assistance & Approvals",
      description:
        "We guide clients through home and construction loan processes, ensuring smooth approvals from trusted financial institutions.",
      category: "Finance",
    },
    {
      icon: <FileCheck className="w-12 h-12" />,
      title: "Legal & Documentation Support",
      description:
        "Our team helps you handle all legal paperwork, approvals, and compliance for your property and construction needs.",
      category: "Legal",
    },
  ];

  const total = services.length;
  const [current, setCurrent] = useState(0);

  // autoplay
  useEffect(() => {
    if (total === 0) return;
    const t = setInterval(() => {
      setCurrent((s) => (s + 1) % total);
    }, 4500);
    return () => clearInterval(t);
  }, [total]);

  const prev = () => setCurrent((s) => (s - 1 + total) % total);
  const next = () => setCurrent((s) => (s + 1) % total);
  const goTo = (i) => setCurrent(i);

  // return visible slides: center plus left/right for desktop
  const getVisible = () => {
    if (total === 0) return [];
    const out = [];
    for (let i = -1; i <= 1; i++) {
      const idx = (current + i + total) % total;
      out.push({ ...services[idx], position: i });
    }
    return out;
  };

  return (
    <section id="services" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
            Comprehensive construction and real estate solutions for every need
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Desktop: show 3 slides with center highlighted */}
          <div className="hidden md:flex items-center justify-center gap-6 relative min-h-[320px]">
            {getVisible().map((service, idx) => (
              <div
                key={idx}
                className={`relative overflow-hidden rounded-xl transition-all duration-500 ${
                  service.position === 0
                    ? "w-[520px] h-[320px] z-20 scale-105 shadow-2xl"
                    : "w-[420px] h-[280px] z-10 opacity-70 scale-95"
                }`}
              >
                <div
                  className={`group h-full w-full p-8 rounded-xl flex flex-col justify-between transition-colors duration-300 ${
                    service.position === 0
                      ? "bg-gray-50 hover:bg-orange-600 hover:text-white text-gray-900"
                      : "bg-gray-50 text-gray-900 hover:bg-orange-600 hover:text-white"
                  }`}
                >
                  <div>
                    <div className="mb-4 transition-colors duration-300 group-hover:text-white text-orange-600">
                      {/* icon — inheriting group-hover color */}
                      {service.icon}
                    </div>
                    <h3 className="text-lg md:text-xl font-bold mb-2">
                      {service.title}
                    </h3>
                    <p
                      className={`text-sm md:text-base ${
                        service.position === 0
                          ? "text-gray-700"
                          : "text-gray-600"
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <button
                      onClick={() => {
                        /* optional CTA — hook up navigation or modal */
                      }}
                      className="inline-flex items-center gap-2 bg-orange-600 hover:bg-white hover:text-orange-700 text-white px-3 py-1 rounded"
                    >
                      {service.category}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile: single slide */}
          <div className="md:hidden relative">
            <div className="overflow-hidden rounded-xl shadow-md h-[320px]">
              <div className="h-full p-6 bg-gray-50 flex flex-col justify-between">
                <div>
                  <div className="mb-4 text-orange-600">
                    {services[current].icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">
                    {services[current].title}
                  </h3>
                  <p className="text-sm text-gray-700">
                    {services[current].description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <button className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded">
                    {services[current].category}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Arrows */}
          {/* <button
            onClick={prev}
            aria-label="Previous service"
            className="absolute left-0 md:left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-100 text-gray-900 p-3 rounded-full shadow-lg transition z-30"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={next}
            aria-label="Next service"
            className="absolute right-0 md:right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-100 text-gray-900 p-3 rounded-full shadow-lg transition z-30"
          >
            <ChevronRight className="w-6 h-6" />
          </button> */}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {services.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              className={`rounded-full transition-all ${
                current === idx
                  ? "bg-orange-600 w-8 h-3"
                  : "bg-gray-300 w-3 h-3 hover:bg-gray-400"
              }`}
              aria-label={`Go to service ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
