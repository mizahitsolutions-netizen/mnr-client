import React, { useEffect, useState } from "react";
import { Handshake, ChevronLeft, ChevronRight } from "lucide-react";

export default function OurBrandsCarousel() {
  const brands = [
    { name: "Anuj Tiles", logo: "/src/assets/Brands/anuj.png" },
    { name: "JSW Steel", logo: "/src/assets/Brands/jsw.png" },
    { name: "Amman Steel", logo: "/src/assets/Brands/amman.png" },
    { name: "Kaveri Steel", logo: "/src/assets/Brands/kaveri.png" },
    { name: "UltraTech Cement", logo: "/src/assets/Brands/ultratech.png" },
    { name: "Ramco Cement", logo: "/src/assets/Brands/ramco.webp" },
    { name: "Valimai Cement", logo: "/src/assets/Brands/valimai.png" },
    { name: "Asian Paints", logo: "/src/assets/Brands/Asian.png" },
    { name: "Birla Opus", logo: "/src/assets/Brands/birla-opus.png" },
  ];

  const total = brands.length;
  const [current, setCurrent] = useState(0);

  // autoplay
  useEffect(() => {
    if (total === 0) return;
    const t = setInterval(() => setCurrent((s) => (s + 1) % total), 3000);
    return () => clearInterval(t);
  }, [total]);

  const prev = () => setCurrent((s) => (s - 1 + total) % total);
  const next = () => setCurrent((s) => (s + 1) % total);
  const goTo = (i) => setCurrent(i);

  const getVisible = () => {
    if (total === 0) return [];
    const out = [];
    for (let i = -1; i <= 1; i++) {
      const idx = (current + i + total) % total;
      out.push({ ...brands[idx], position: i });
    }
    return out;
  };

  return (
    <section id="our-brands" className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header */}
        <div className="mb-12">
          <div className="flex justify-center items-center gap-3 mb-3">
            <Handshake className="text-orange-600 w-8 h-8" />
            <h3 className="text-2xl font-semibold text-orange-600">
              Our Brands
            </h3>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Trusted & Loyal Partners
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mt-3 rounded"></div>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            We proudly collaborate with industry-leading brands that uphold
            quality, trust, and innovation—helping us deliver excellence in
            every project.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Desktop: 3 visible with center emphasized */}
          <div className="hidden md:flex items-center justify-center gap-6 relative min-h-[180px]">
            {getVisible().map((brand, idx) => (
              <div
                key={idx}
                className={`relative overflow-hidden rounded-xl transition-all duration-500 flex items-center justify-center ${
                  brand.position === 0
                    ? "w-[460px] h-[160px] z-20 scale-105 shadow-2xl"
                    : "w-[360px] h-[140px] z-10 opacity-70 scale-95"
                }`}
              >
                <div
                  className={`group w-full h-full flex items-center justify-center rounded-xl p-6 transition-colors duration-300 bg-white`}
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className={`max-h-full max-w-full object-contain transition-transform duration-300 ${
                      brand.position === 0 ? "scale-100" : "scale-90"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Mobile: single slide */}
          <div className="md:hidden relative">
            <div className="overflow-hidden rounded-xl shadow-md h-[140px] flex items-center justify-center bg-white p-4">
              <img
                src={brands[current]?.logo}
                alt={brands[current]?.name}
                className="max-h-16 object-contain transition-all duration-300"
              />
            </div>
          </div>

          {/* Arrows */}
          <button
            onClick={prev}
            aria-label="Previous brand"
            className="absolute left-0 md:left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-100 text-gray-900 p-3 rounded-full shadow-lg transition z-30"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={next}
            aria-label="Next brand"
            className="absolute right-0 md:right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-100 text-gray-900 p-3 rounded-full shadow-lg transition z-30"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {brands.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              className={`rounded-full transition-all ${
                current === idx
                  ? "bg-orange-600 w-8 h-3"
                  : "bg-gray-300 w-3 h-3 hover:bg-gray-400"
              }`}
              aria-label={`Go to brand ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
