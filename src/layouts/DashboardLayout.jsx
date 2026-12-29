import { useState } from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import { selectIsLoggedIn } from "@/store/authSlice";

export default function DashboardLayout() {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  if (!isLoggedIn) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen lg:flex">
      <Sidebar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <div className="min-w-0 flex-1">
        <TopBar onMenuClick={() => setIsMenuOpen(true)} />

        <main className="px-4 py-6 md:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
