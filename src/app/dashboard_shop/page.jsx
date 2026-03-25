"use client";

import { useSearchParams } from "next/navigation";

import NavbarDrawer from "@/components/navbar_drawer/NavbarDrawer";
import Products from "@/components/products/Products";
import AnalyticalMedicine from "@/components/analytics_medicine/Analytical_medicine";
import Doctors from "@/components/doctors/Doctors";


export default function Dashboard() {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab");

  return (
    <div className="min-h-screen relative overflow-hidden">

      {/* 🔥 GLOBAL BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#020617] -z-10" />

      {/* Glow Effects */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-purple-600 opacity-20 blur-3xl rounded-full -z-10" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-500 opacity-20 blur-3xl rounded-full -z-10" />

      {/* Navbar */}
      <NavbarDrawer />

      {/* ✅ CONTENT AREA */}
      <div className="pt-[80px] px-4 md:px-6 pb-10">

        {/* ROUTING LOGIC */}
        {tab === "analytics" && <AnalyticalMedicine />}
        {tab === "doctors" && <Doctors />}
        
        {/* Default */}
        {!tab && <Products />}

      </div>
    </div>
  );
}