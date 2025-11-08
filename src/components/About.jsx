import React, { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase"; // adjust import path

export default function About() {
  const [stats, setStats] = useState({
    total_projects: 0,
    years_experience: 0,
    total_clients: 0,
  });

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
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
              About MNR
            </h2>
            <p className="text-base md:text-lg text-gray-600 mb-4">
              With over {stats.years_experience}+ years of experience in the
              construction industry, MNR has established itself as a leader
              in delivering high-quality construction projects on time and
              within budget.
            </p>
            <p className="text-base md:text-lg text-gray-600 mb-6">
              Our team of skilled professionals is dedicated to excellence in
              every project we undertake, from initial planning to final
              delivery. We pride ourselves on our attention to detail,
              commitment to safety, and customer satisfaction.
            </p>

            <div className="grid grid-cols-3 gap-4 md:gap-6 mt-6 md:mt-8">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600 mb-1 md:mb-2">
                  {stats.total_projects}+
                </div>
                <div className="text-xs sm:text-sm md:text-base text-gray-600">
                  Projects Completed
                </div>
              </div>

              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600 mb-1 md:mb-2">
                  {stats.years_experience}+
                </div>
                <div className="text-xs sm:text-sm md:text-base text-gray-600">
                  Years Experience
                </div>
              </div>

              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600 mb-1 md:mb-2">
                  {stats.total_clients}+
                </div>
                <div className="text-xs sm:text-sm md:text-base text-gray-600">
                  Clients
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-8 md:mt-0">
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"
              alt="Construction team"
              className="rounded-xl shadow-2xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
