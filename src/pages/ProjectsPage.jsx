import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { CircularProgress } from "@mui/material";

export default function ProjectsList() {
  const location = useLocation();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Detect projectType from navigation state (Ongoing / Completed)
  const projectType = location.state?.type || "Ongoing";

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const q = query(
          collection(db, "projects"),
          where("projectType", "==", projectType)
        );
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProjects(data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [projectType]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <CircularProgress />
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
        {projectType === "Completed"
          ? "Completed Projects"
          : "Ongoing Projects"}
      </h2>

      {projects.length === 0 ? (
        <p className="text-center text-gray-500">
          No {projectType.toLowerCase()} projects found.
        </p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div
              key={p.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition hover:shadow-lg"
            >
              <div className="relative w-full h-48">
                <img
                  src={p.images?.[0]}
                  alt={p.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                  {p.name}
                </h3>
                <p className="text-sm text-gray-500 mb-2">{p.category}</p>
                <p className="text-sm text-gray-600 mb-3">{p.description}</p>

                {p.projectType === "Ongoing" && (
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${p.progressStatus || 0}%` }}
                    ></div>
                  </div>
                )}
                {p.projectType === "Completed" && (
                  <p className="text-green-500 font-medium">Completed</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
