import React, { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { useTranslation } from "react-i18next";

export default function About() {
  const [stats, setStats] = useState({
    total_projects: 0,
    years_experience: 0,
    total_clients: 0,
  });

  const { t } = useTranslation();

  // Fetch live updates from Firebase
  useEffect(() => {
    const docRef = doc(db, "meta", "statsRow");
    const unsubscribe = onSnapshot(docRef, (snapshot) => {
      if (snapshot.exists()) {
        setStats(snapshot.data());
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <section id="about" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            {/* Title */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
              {t("aboutSection.heading")}
            </h2>

            {/* Description 1 */}
            <p className="text-base md:text-lg text-gray-600 mb-4">
              {t("aboutSection.paragraph1", {
                years: stats.years_experience,
              })}
            </p>

            {/* Description 2 */}
            <p className="text-base md:text-lg text-gray-600 mb-6">
              {t("aboutSection.paragraph2")}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-6 mt-6 md:mt-8">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600 mb-1 md:mb-2">
                  {stats.total_projects}+
                </div>
                <div className="text-xs sm:text-sm md:text-base text-gray-600">
                  {t("aboutSection.stats.projects")}
                </div>
              </div>

              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600 mb-1 md:mb-2">
                  {stats.years_experience}+
                </div>
                <div className="text-xs sm:text-sm md:text-base text-gray-600">
                  {t("aboutSection.stats.experience")}
                </div>
              </div>

              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600 mb-1 md:mb-2">
                  {stats.total_clients}+
                </div>
                <div className="text-xs sm:text-sm md:text-base text-gray-600">
                  {t("aboutSection.stats.clients")}
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative mt-8 md:mt-0">
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"
              alt={t("aboutSection.imageAlt")}
              className="rounded-xl shadow-2xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
