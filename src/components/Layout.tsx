import { Footer } from "./Footer";
import { Outlet } from "react-router-dom";

export function Layout() {
  return (
    <div className="min-h-screen bg-white">
      <div className="pt-20">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}