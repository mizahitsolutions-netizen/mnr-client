import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { db } from "../firebase"; // adjust path if needed
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { t } = useTranslation();
  const navigate = useNavigate();

  // ✅ Fetch Ongoing Projects in Real Time
  useEffect(() => {
    const q = query(
      collection(db, "projects"),
      where("status", "!=", "Completed")
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProjects(data);
    });

    return () => unsubscribe();
  }, []);

  // ✅ Auto-play carousel
  useEffect(() => {
    if (projects.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % projects.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [projects.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const getVisibleSlides = () => {
    if (projects.length === 0) return [];
    const slides = [];
    for (let i = -1; i <= 1; i++) {
      const index = (currentSlide + i + projects.length) % projects.length;
      slides.push({ ...projects[index], position: i });
    }
    return slides;
  };

  if (projects.length === 0) {
    return (
      <section className="py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-600">
          {t("projectsSection.noOngoing")}
        </h2>
      </section>
    );
  }

  return (
    <section id="projects" className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t("projectsSection.heading")}
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
            {t("projectsSection.subheading")}
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Desktop View */}
          <div className="hidden md:flex items-center justify-center gap-6 relative min-h-[400px]">
            {getVisibleSlides().map((project, idx) => (
              <div
                key={idx}
                className={`relative overflow-hidden rounded-xl shadow-lg transition-all duration-500 ${
                  project.position === 0
                    ? "w-[500px] h-[400px] z-20 scale-105"
                    : "w-[400px] h-[350px] z-10 opacity-60 scale-95"
                }`}
              >
                <img
                  src={
                    project.images?.[0] ||
                    "https://via.placeholder.com/500x400?text=No+Image"
                  }
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-block px-3 py-1 bg-orange-600 rounded-full text-sm font-semibold">
                      {project.category || t("projectsSection.defaultCategory")}
                    </span>
                    <span className="inline-block px-3 py-1 bg-green-500 rounded-full text-sm font-semibold">
                      {project.status
                        ? t("projectsSection.statusCompleted", {
                            status: project.status,
                          })
                        : t("projectsSection.statusInProgress")}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile View */}
          <div className="md:hidden relative">
            <div className="overflow-hidden rounded-xl shadow-lg h-[400px]">
              <img
                src={
                  projects[currentSlide]?.images?.[0] ||
                  "https://via.placeholder.com/500x400?text=No+Image"
                }
                alt={projects[currentSlide]?.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-block px-3 py-1 bg-orange-600 rounded-full text-sm font-semibold">
                    {projects[currentSlide]?.category ||
                      t("projectsSection.defaultCategory")}
                  </span>
                  <span className="inline-block px-3 py-1 bg-green-500 rounded-full text-sm font-semibold">
                    {projects[currentSlide]?.status
                      ? t("projectsSection.statusCompleted", {
                          status: projects[currentSlide].status,
                        })
                      : t("projectsSection.statusInProgress")}
                  </span>
                </div>
                <h3 className="text-xl font-bold">
                  {projects[currentSlide]?.title}
                </h3>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 md:left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-100 text-gray-900 p-3 rounded-full shadow-lg transition z-30"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 md:right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-100 text-gray-900 p-3 rounded-full shadow-lg transition z-30"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {projects.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === idx
                  ? "bg-orange-600 w-8"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        {/* Optional CTA (with translation) */}
        {/* 
        <div className="text-center mt-12">
          <button
            onClick={() =>
              navigate("/projects", { state: { type: "Ongoing" } })
            }
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition inline-flex items-center gap-2"
          >
            {t("projectsSection.viewAllOngoing")}
          </button>
        </div>
        */}
      </div>
    </section>
  );
}
