import { Button } from "./ui/button";
import { Car, Play } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { HashLink } from "react-router-hash-link";

const scrollWithOffset = (el: HTMLElement) => {
  const yOffset = -80; // match header offset
  const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
  window.scrollTo({ top: y, behavior: "smooth" });
};

export function Hero() {
  return (
    <section
      className="relative min-h-screen min-h-[90vh] flex items-center justify-center overflow-visible isolate bg-slate-900 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
      style={{ backgroundColor: '#0f172a' }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1758411897888-3ca658535fdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzYyNjMwMzQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Luxury car interior"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent" />
      </div>

      {/* Navigation removed; persistent Header handles site nav */}

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center drop-shadow-lg mt-8">
        <div className="inline-block mb-4 px-4 py-2 bg-blue-600/20 border border-blue-400/30 rounded-full">
          <span className="text-blue-300 text-sm">Hybrid Rental Experience</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl text-white mb-6 tracking-tight">
          Drive Your Way,
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            On Your Terms
          </span>
        </h1>
        
        <p className="text-xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
          The all-in-one car rental and sharing platform that combines digital convenience 
          with physical trust. Book verified vehicles, meet in person, and drive with complete transparency.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6">
            Get Started
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-6">
            <Play className="h-5 w-5 mr-2" />
            Watch Demo
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl text-white mb-2">10k+</div>
            <div className="text-gray-400">Vehicles</div>
          </div>
          <div className="text-center">
            <div className="text-4xl text-white mb-2">50k+</div>
            <div className="text-gray-400">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-4xl text-white mb-2">98%</div>
            <div className="text-gray-400">Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-4xl text-white mb-2">24/7</div>
            <div className="text-gray-400">Support</div>
          </div>
        </div>
      </div>

      {/* Soft fade at bottom to blend into next section */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 h-28 bg-gradient-to-b from-transparent to-slate-900/100"></div>

      {/* Rounded overlapping edge "card" look - less overlap */}
      <div className="pointer-events-none absolute -bottom-4 left-1/2 z-40 h-12 w-[88%] -translate-x-1/2 rounded-2xl bg-slate-900 shadow-[0_10px_30px_rgba(0,0,0,0.35)]"></div>
    </section>
  );
}