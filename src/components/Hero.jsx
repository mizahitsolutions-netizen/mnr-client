import React from "react";
import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-900 to-gray-800 mt-6"
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      <div className="relative z-10 text-center px-4 max-w-4xl py-20">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 md:mb-6 animate-fade-in">
          {t("hero.title")}
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-black-900 mb-6 md:mb-8">
          {t("hero.subtitle")}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollToSection("projects")}
            className="bg-orange-600 hover:bg-orange-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg text-base md:text-lg font-semibold transition flex items-center justify-center gap-2"
          >
            {t("hero.viewWork")} <ChevronRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="bg-white hover:bg-gray-100 text-gray-900 px-6 md:px-8 py-3 md:py-4 rounded-lg text-base md:text-lg font-semibold transition"
          >
            {t("hero.getQuote")}
          </button>
        </div>
      </div>
    </section>
  );
}
