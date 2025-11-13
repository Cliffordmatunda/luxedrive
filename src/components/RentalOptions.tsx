import { Clock, CalendarRange, Users2, CreditCard } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

const options = [
  {
    icon: Clock,
    title: "On-Demand Rental",
    badge: "Most Popular",
    description: "Find and book cars nearby for immediate use. Perfect for quick errands, short trips, or spontaneous adventures.",
    features: [
      "Hourly or daily rates",
      "Instant availability",
      "Physical pickup nearby",
      "Flexible cancellation",
    ],
    cta: "Book Now",
  },
  {
    icon: CalendarRange,
    title: "Scheduled Rental",
    badge: null,
    description: "Book vehicles in advance for your upcoming trips. Ideal for planned vacations, business travel, or extended needs.",
    features: [
      "Daily, weekly, bi-weekly, or monthly",
      "Reserve in advance",
      "Best price guarantee",
      "Priority vehicle selection",
    ],
    cta: "Schedule",
  },
  {
    icon: Users2,
    title: "Peer-to-Peer Sharing",
    badge: "Earn Money",
    description: "Are you a car owner? List your vehicle and earn passive income while helping others access affordable transportation.",
    features: [
      "Set your own prices",
      "Manage your availability",
      "Insurance covered",
      "Earn up to $1,000/month",
    ],
    cta: "Become a Host",
  },
  {
    icon: CreditCard,
    title: "LuxeDrive Subscriptions",
    badge: "Best Value",
    description: "Get all-inclusive access to a vehicle category for one flat monthly fee. No per-trip charges, just drive.",
    features: [
      "Unlimited mileage",
      "Insurance included",
      "Maintenance covered",
      "Flexible terms",
    ],
    cta: "View Plans",
  },
];

export function RentalOptions() {
  return (
    <section id="rental-options" className="py-24 px-6 bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-white mb-4">
            Choose Your Rental Style
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Whether you need a car for an hour or a month, we've got the perfect solution for you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {options.map((option, index) => {
            const Icon = option.icon;
            return (
              <Card key={index} className="p-8 bg-white border-none hover:shadow-2xl transition">
                <div className="flex items-start justify-between mb-6">
                  <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center">
                    <Icon className="h-7 w-7 text-blue-600" />
                  </div>
                  {option.badge && (
                    <Badge className="bg-blue-600 text-white">{option.badge}</Badge>
                  )}
                </div>
                
                <h3 className="text-2xl text-slate-900 mb-3">{option.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{option.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {option.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="bg-green-100 rounded-full p-1 mt-0.5">
                        <div className="w-2 h-2 bg-green-600 rounded-full" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  {option.cta}
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
