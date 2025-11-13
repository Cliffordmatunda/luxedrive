import { Search, Calendar, FileCheck, Key, Navigation, CheckCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const steps = [
  {
    icon: Search,
    title: "Browse & Select",
    description: "Search for vehicles by location, type, and availability. Compare prices and features.",
  },
  {
    icon: Calendar,
    title: "Book & Pay",
    description: "Choose your rental duration and complete the secure payment through the app.",
  },
  {
    icon: FileCheck,
    title: "Pre-Trip Inspection",
    description: "Meet at the designated location for a joint manual inspection. Both parties verify and sign off on the vehicle's condition.",
  },
  {
    icon: Key,
    title: "Physical Handover",
    description: "Receive the keys and documentation. Your rental officially begins with complete transparency.",
  },
  {
    icon: Navigation,
    title: "Drive with Confidence",
    description: "Enjoy your trip while live telematics provide GPS tracking, fuel levels, and mileage data to all parties.",
  },
  {
    icon: CheckCircle,
    title: "Return & Verify",
    description: "Complete another joint inspection at return. Sign off together, eliminating any post-trip disputes.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-slate-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our hybrid model combines digital efficiency with the trust of face-to-face verification.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center">
                      <span className="text-lg">{index + 1}</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <Icon className="h-5 w-5 text-blue-600" />
                      <h3 className="text-xl text-slate-900">{step.title}</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1591527292000-95f01a0d1496?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBoYW5kc2hha2UlMjBkZWFsfGVufDF8fHx8MTc2MjcxOTIxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Car handshake"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-6 rounded-xl shadow-lg max-w-xs">
              <p className="text-sm mb-1">Zero Disputes</p>
              <p className="text-2xl">Manual verification eliminates 100% of post-trip disputes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
