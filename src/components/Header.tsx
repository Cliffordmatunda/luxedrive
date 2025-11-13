import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { Car } from "lucide-react";
import { HashLink } from "react-router-hash-link";
import { cn } from "./ui/utils";

const scrollWithOffset = (el: HTMLElement) => {
  const yOffset = -96; // 6rem = 96px
  const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
  window.scrollTo({ top: y, behavior: "smooth" });
};

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    //  THIS "fixed" CLASS IS THE KEY. IT MAKES IT FLOAT.
    <nav className="fixed top-0 left-5 right-0 z-50 px-4 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto">
        <div
          className={cn(
            "flex items-center justify-between rounded-xl px-6 py-3 transition-all duration-300",
            scrolled
              ? "bg-slate-900/80 backdrop-blur-md border border-white/20 shadow-lg"
              : "border border-transparent"
          )}
        >
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Car className="h-6 w-6 text-white" />
            </div>
            <span className="text-black text-2xl font-bold tracking-tight">LuxeDrive</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-black-300">
            <HashLink smooth to="/#features" scroll={scrollWithOffset} className="hover:text-gray transition-colors duration-200">
              Features
            </HashLink>
            <HashLink smooth to="/#how-it-works" scroll={scrollWithOffset} className="hover:text-gray transition-colors duration-200">
              How it works
            </HashLink>
            <HashLink smooth to="/#rental-options" scroll={scrollWithOffset} className="hover:text-gray transition-colors duration-200">
              Rental Options
            </HashLink>
            
            <Button asChild variant="outline" className="ml-4 border-white text-black hover:bg-gray hover:text-slate-900 transition-all duration-200">
              <Link to="/signup">Sign In</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}