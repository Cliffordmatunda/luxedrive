import { Smartphone, Home, LayoutDashboard } from "lucide-react";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const platforms = [
  {
    icon: Smartphone,
    title: "Renter App",
    description: "Browse vehicles, book rentals, complete payments, and track your trips—all from your mobile device.",
    features: [
      "Search by location & vehicle type",
      "Real-time availability",
      "Secure in-app payments",
      "Live GPS tracking",
      "Trip history & receipts",
      "24/7 customer support",
    ],
  },
  {
    icon: Home,
    title: "Host App",
    description: "Turn your car into a revenue generator. Manage listings, set prices, track earnings, and grow your business.",
    features: [
      "Easy vehicle listing",
      "Dynamic pricing tools",
      "Availability calendar",
      "Earnings dashboard",
      "Renter communication",
      "Insurance protection",
    ],
  },
  {
    icon: LayoutDashboard,
    title: "Admin Dashboard",
    description: "Complete platform oversight with powerful tools for management, support, analytics, and quality control.",
    features: [
      "User & vehicle management",
      "Dispute resolution",
      "Analytics & reporting",
      "Payment processing",
      "Compliance monitoring",
      "Customer support tools",
    ],
  },
];

export function Platforms() {
  return (
    <section id="platforms" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-slate-900 mb-4">
            Three Powerful Interfaces
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Purpose-built applications for renters, hosts, and administrators—designed for efficiency and ease of use.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758411898021-ef0dadaaa295?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwY2FyJTIwYXBwfGVufDF8fHx8MTc2MjcxOTIxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Smartphone with car app"
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="space-y-6">
            {platforms.map((platform, index) => {
              const Icon = platform.icon;
              return (
                <Card key={index} className="p-6 hover:shadow-lg transition border-2 border-gray-100">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-600 text-white w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl text-slate-900 mb-2">{platform.title}</h3>
                      <p className="text-gray-600 mb-4">{platform.description}</p>
                      <div className="grid grid-cols-2 gap-2">
                        {platform.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <div className="bg-green-100 rounded-full p-1 mt-1">
                              <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                            </div>
                            <span className="text-sm text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
