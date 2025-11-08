import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import CompletedProjects from "./components/CompletedProjects";
import PrivacyPolicy from "./pages/Privacypolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import OurBrands from "./components/OurBrands";
import ProjectsPage from "./pages/ProjectsPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Services />
                <Projects />
                <About />
                <CompletedProjects />
                <OurBrands />
                <Testimonials />
                <FAQ />
                <Contact />
              </>
            }
          />
          {/* Example of other pages */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route
            path="/terms-and-conditions"
            element={<TermsAndConditions />}
          />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projects" element={<ProjectsPage />} />
        </Route>
      </Routes>
    </Router>
  );
}
