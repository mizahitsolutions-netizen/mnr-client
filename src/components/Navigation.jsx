import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navigate = useNavigate();

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  // Optional: auto-detect active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "services",
        "projects",
        "about",
        "faq",
        "contact",
      ];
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
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClasses = (id) =>
    `relative pb-1 text-gray-700 hover:text-orange-600 transition duration-200 
     after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px]
     after:w-0 after:bg-orange-600 after:transition-all after:duration-300 
     hover:after:w-full ${
       activeSection === id ? "text-orange-600 after:w-full font-semibold" : ""
     }`;

  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img
              src="/src/assets/mnr.jpg"
              alt="MNR Builders Logo"
              className="w-10 h-10 object-contain"
            />
            <span className="text-2xl font-bold text-blue-900">
              MNR Builders
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => scrollToSection("home")}
              className={linkClasses("home")}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className={linkClasses("services")}
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className={linkClasses("projects")}
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className={linkClasses("about")}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className={linkClasses("faq")}
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className={linkClasses("contact")}
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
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
            {["home", "services", "projects", "about", "faq", "contact"].map(
              (id) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`block w-full text-left ${
                    activeSection === id
                      ? "text-orange-600 font-semibold"
                      : "text-gray-700"
                  } hover:text-orange-600 transition`}
                >
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
