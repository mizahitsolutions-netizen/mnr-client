import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";
import { db } from "../firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function CompletedProjects() {
  const [completedProjects, setCompletedProjects] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  const { t } = useTranslation();
  const navigate = useNavigate();

  // ✅ Fetch live data from Firestore
  useEffect(() => {
    const q = query(
      collection(db, "projects"),
      where("projectType", "==", "Completed")
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setCompletedProjects(data);
    });

    return () => unsubscribe();
  }, []);

  // ✅ Auto-play carousel every 5 seconds
  useEffect(() => {
    if (completedProjects.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % completedProjects.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [completedProjects.length]);

  const nextSlide = () => {
    if (completedProjects.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % completedProjects.length);
  };

  const prevSlide = () => {
    if (completedProjects.length === 0) return;
    setCurrentSlide(
      (prev) => (prev - 1 + completedProjects.length) % completedProjects.length
    );
  };

  const goToSlide = (index) => setCurrentSlide(index);

  // ✅ Get 3 visible slides for desktop (current, previous, next)
  const getVisibleSlides = () => {
    if (completedProjects.length === 0) return [];
    const slides = [];
    for (let i = -1; i <= 1; i++) {
      const index =
        (currentSlide + i + completedProjects.length) %
        completedProjects.length;
      slides.push({ ...completedProjects[index], position: i });
    }
    return slides;
  };

  if (completedProjects.length === 0) {
    return (
      <section
        id="completed-projects"
        className="py-16 md:py-20 bg-white text-center"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {t("completedProjectsSection.heading")}
        </h2>
        <p className="text-gray-500">
          {t("completedProjectsSection.noCompletedText")}
        </p>
      </section>
    );
  }

  return (
    <section id="completed-projects" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t("completedProjectsSection.heading")}
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
            {t("completedProjectsSection.subheading")}
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* ✅ Desktop View (3 visible cards) */}
          <div className="hidden md:flex items-center justify-center gap-6 relative min-h-[400px]">
            {getVisibleSlides().map((project, idx) => {
              const image =
                project.images && project.images.length > 0
                  ? project.images[0]
                  : "https://via.placeholder.com/500x400?text=No+Image";

              return (
                <div
                  key={idx}
                  className={`relative overflow-hidden rounded-xl shadow-lg transition-all duration-500 ${
                    project.position === 0
                      ? "w-[500px] h-[400px] z-20 scale-105"
                      : "w-[400px] h-[350px] z-10 opacity-60 scale-95"
                  }`}
                >
                  <img
                    src={image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full flex items-center gap-2 text-sm font-semibold shadow-lg">
                    <CheckCircle className="w-4 h-4" />
                    {t("completedProjectsSection.badgeCompleted")}
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex items-center justify-between mb-2">
                      <span className="inline-block px-3 py-1 bg-orange-600 rounded-full text-sm font-semibold">
                        {project.category ||
                          t("completedProjectsSection.defaultCategory")}
                      </span>
                      <span className="text-sm text-gray-200 font-medium">
                        {project.completionDate ||
                          t("completedProjectsSection.noDate")}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold">{project.name}</h3>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ✅ Mobile View (Single Card) */}
          <div className="md:hidden relative">
            <div className="overflow-hidden rounded-xl shadow-lg h-[400px]">
              <img
                src={
                  completedProjects[currentSlide].images?.[0] ||
                  "https://via.placeholder.com/500x400?text=No+Image"
                }
                alt={completedProjects[currentSlide].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

              <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full flex items-center gap-2 text-sm font-semibold shadow-lg">
                <CheckCircle className="w-4 h-4" />
                {t("completedProjectsSection.badgeCompleted")}
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-block px-3 py-1 bg-orange-600 rounded-full text-sm font-semibold">
                    {completedProjects[currentSlide].category ||
                      t("completedProjectsSection.defaultCategory")}
                  </span>
                  <span className="text-sm text-gray-200 font-medium">
                    {completedProjects[currentSlide].completionDate ||
                      t("completedProjectsSection.noDate")}
                  </span>
                </div>
                <h3 className="text-xl font-bold">
                  {completedProjects[currentSlide].name}
                </h3>
              </div>
            </div>
          </div>

          {/* ✅ Navigation Arrows */}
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

        {/* ✅ Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {completedProjects.map((_, idx) => (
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

        {/* View More Button (translated, still optional) */}
        {/* 
        <div className="text-center mt-12">
          <button
            onClick={() =>
              navigate("/projects", { state: { type: "Completed" } })
            }
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition inline-flex items-center gap-2"
          >
            {t("completedProjectsSection.viewAll")}
          </button>
        </div>
        */}
      </div>
    </section>
  );
}
