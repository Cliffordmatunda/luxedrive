import { Shield, Smartphone, MapPin, Gauge, Clock, Users } from "lucide-react";
import { Card } from "./ui/card";

const features = [
  {
    icon: Smartphone,
    title: "Digital Booking",
    description: "Find, book, and pay for vehicles through our intuitive mobile app in just a few taps.",
  },
  {
    icon: Shield,
    title: "Manual Inspection",
    description: "Joint verification and sign-off eliminates disputes over fuel levels and vehicle damages.",
  },
  {
    icon: MapPin,
    title: "Live GPS Tracking",
    description: "Real-time vehicle location tracking for complete transparency and peace of mind.",
  },
  {
    icon: Gauge,
    title: "Telematics Integration",
    description: "Monitor fuel/battery levels, mileage, and vehicle health data throughout your rental.",
  },
  {
    icon: Clock,
    title: "Flexible Duration",
    description: "Rent by the hour, day, week, or month. Choose what works best for your schedule.",
  },
  {
    icon: Users,
    title: "Verified Community",
    description: "All renters and hosts are verified, creating a trusted peer-to-peer ecosystem.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-slate-900 mb-4">
            Why Choose LuxeDrive?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the perfect blend of digital convenience and physical trust with our hybrid rental model.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="p-8 hover:shadow-lg transition border-none bg-white">
                <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="text-xl text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
