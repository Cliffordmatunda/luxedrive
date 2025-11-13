import { ImageWithFallback } from "./figma/ImageWithFallback";
import { WaitlistForm } from "./WaitlistForm";

export function CTASection() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl text-slate-900 mb-6">
              Ready to Experience the Future of Car Rental?
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join thousands of renters and hosts who are ready for transparent,
              dispute-free car rentals with LuxeDrive. Download the app and get started today.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="bg-green-100 rounded-full p-1 mt-1">
                  <div className="w-3 h-3 bg-green-600 rounded-full" />
                </div>
                <div>
                  <p className="text-slate-900 mb-1">Quick Sign-Up</p>
                  <p className="text-gray-600">Get verified and start renting in minutes</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-green-100 rounded-full p-1 mt-1">
                  <div className="w-3 h-3 bg-green-600 rounded-full" />
                </div>
                <div>
                  <p className="text-slate-900 mb-1">No Hidden Fees</p>
                  <p className="text-gray-600">Transparent pricing with no surprises</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-green-100 rounded-full p-1 mt-1">
                  <div className="w-3 h-3 bg-green-600 rounded-full" />
                </div>
                <div>
                  <p className="text-slate-900 mb-1">First Trip Discount</p>
                  <p className="text-gray-600">New users get 20% off their first rental</p>
                </div>
              </div>
            </div>

            <WaitlistForm />

            <p className="text-sm text-gray-500">
              Or become a host and start earning →{" "}
              <a href="#" className="text-blue-600 hover:underline">
                List your vehicle
              </a>
            </p>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1760976396211-5546ce83a400?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjByZW50YWwlMjBtb2Rlcm58ZW58MXx8fHwxNzYyNzE5MjE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern car rental"
                className="w-full h-auto"
              />
            </div>
            
            <div className="absolute -top-6 -right-6 bg-blue-600 text-white p-6 rounded-xl shadow-lg">
              <p className="text-sm mb-1">Special Offer</p>
              <p className="text-2xl mb-2">20% OFF</p>
              <p className="text-sm text-blue-200">First rental</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
