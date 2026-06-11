import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import TopNav from "./TopNav";
import Toaster from "../components/Toaster";

export default function AppLayout() {
  const { pathname } = useLocation();

  // Po zmene stránky vyrolovať navrch.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="min-h-screen">
      <TopNav />
      {/* Obsah uhýba fixnému sidebaru (desktop). */}
      <main className="px-4 pb-12 pt-5 lg:pl-72 lg:pr-8 lg:pt-6">
        {/* vt-page = snapshot, ktorý sliduje / prelína sa pri prechode */}
        <div className="vt-page mx-auto max-w-6xl">
          <Outlet />
        </div>
      </main>
      <Toaster />
    </div>
  );
}
