import React from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import WhatsAppButton from "./WhatsAppButton";
import Breadcrumbs from "./Breadcrumbs";

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation stays fixed on top */}
      <Navigation />

      {/* Page content */}
      <main className="flex-1">
        <Breadcrumbs />
        <Outlet />
      </main>

      {/* Footer stays at the bottom */}
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
