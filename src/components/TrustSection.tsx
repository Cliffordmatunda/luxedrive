import { ShieldCheck, FileCheck2, Satellite, Lock, Users, Award } from "lucide-react";

const trustFeatures = [
  {
    icon: ShieldCheck,
    title: "Verified Users",
    description: "All renters and hosts go through a rigorous verification process including ID checks and driver's license validation.",
  },
  {
    icon: FileCheck2,
    title: "Joint Inspections",
    description: "Manual pre and post-trip inspections eliminate 100% of disputes over vehicle condition, fuel, and damages.",
  },
  {
    icon: Satellite,
    title: "Live Telematics",
    description: "Real-time GPS, fuel/battery, and mileage data provides an additional layer of verification and transparency.",
  },
  {
    icon: Lock,
    title: "Secure Payments",
    description: "Bank-level encryption and PCI-compliant payment processing keep your financial information safe.",
  },
  {
    icon: Users,
    title: "Community Support",
    description: "24/7 customer support and a trusted community of drivers and hosts ensure help is always available.",
  },
  {
    icon: Award,
    title: "Insurance Coverage",
    description: "Comprehensive insurance protection for all rentals, giving both renters and hosts peace of mind.",
  },
];

export function TrustSection() {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-slate-900 mb-4">
            Built on Trust & Transparency
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our hybrid model solves the biggest problems in car rental by combining digital efficiency with human verification.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {trustFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="bg-blue-600 text-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl mb-4">The LuxeDrive Difference</h3>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            We're not just another car rental app. We're solving real problems with a hybrid approach that gives you the best of both worlds: 
            the convenience of digital booking with the trust and accountability of face-to-face verification.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <div>
              <div className="text-4xl mb-1">Zero</div>
              <div className="text-blue-200">Post-Trip Disputes</div>
            </div>
            <div className="hidden md:block w-px bg-blue-400" />
            <div>
              <div className="text-4xl mb-1">100%</div>
              <div className="text-blue-200">Verified Fleet</div>
            </div>
            <div className="hidden md:block w-px bg-blue-400" />
            <div>
              <div className="text-4xl mb-1">Real-Time</div>
              <div className="text-blue-200">Vehicle Data</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
