// src/components/Navigation.jsx
import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

/* New Language Toggle */
function LanguageToggle({ compact = false }) {
  const { i18n } = useTranslation();
  const isTamil = (i18n.language || "en").startsWith("ta");

  const toggle = () => {
    i18n.changeLanguage(isTamil ? "en" : "ta");
  };

  const handleKey = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  const sizeClasses = compact ? "h-8 text-xs" : "h-10 text-xs md:text-sm";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isTamil}
      tabIndex={0}
      onClick={toggle}
      onKeyDown={handleKey}
      className={`relative inline-flex items-center bg-gray-200 rounded-full px-1 ${sizeClasses} cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-orange-300`}
      aria-label="Toggle language"
    >
      <div className="grid grid-cols-2 w-full h-full text-[11px] md:text-xs font-medium">
        <div
          className={`flex items-center justify-center rounded-full transition-colors ${
            !isTamil ? "bg-white text-gray-900 shadow" : "text-gray-700"
          }`}
        >
          EN
        </div>
        <div
          className={`flex items-center justify-center rounded-full transition-colors ${
            isTamil ? "bg-white text-gray-900 shadow" : "text-gray-700"
          }`}
        >
          தமிழ்
        </div>
      </div>
    </button>
  );
}

/* Main Navigation */
export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const sections = ["home", "services", "projects", "about", "faq", "contact"];
  const isTamil = (i18n.language || "en").startsWith("ta");

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 150;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (
          el &&
          scrollY >= el.offsetTop &&
          scrollY < el.offsetTop + el.offsetHeight
        ) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const linkClasses = (id) =>
    `
    relative pb-1 
    ${isTamil ? "text-sm md:text-base" : "text-base"} 
    text-gray-700 hover:text-orange-600 transition duration-200 
    after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px]
    after:w-0 after:bg-orange-600 after:transition-all after:duration-300 
    hover:after:w-full
    ${activeSection === id ? "text-orange-600 after:w-full font-semibold" : ""}
  `;

  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo + Name */}
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => navigate("/")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter") navigate("/");
            }}
          >
            <img
              src="/images/mnr.jpg"
              alt={t("companyName") || "MNR Logo"}
              className="w-10 h-10 object-contain"
            />
            <span
              className={`font-bold text-blue-900 
                ${isTamil ? "text-xl md:text-2xl" : "text-2xl md:text-3xl"}`}
            >
              {t("companyName")}
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex gap-8">
              {sections.map((id) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={linkClasses(id)}
                  type="button"
                >
                  {t(id)}
                </button>
              ))}
            </div>

            {/* Language toggle */}
            <div className="ml-4 border-l pl-4 flex items-center">
              <LanguageToggle compact={false} />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
            aria-label="Toggle menu"
            type="button"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            {sections.map((id) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`block w-full text-left ${
                  activeSection === id
                    ? "text-orange-600 font-semibold"
                    : "text-gray-700"
                } ${
                  isTamil ? "text-sm" : "text-base"
                } hover:text-orange-600 transition`}
                type="button"
              >
                {t(id)}
              </button>
            ))}

            {/* Mobile compact toggle */}
            <div className="flex justify-center mt-4">
              <LanguageToggle compact={true} />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
