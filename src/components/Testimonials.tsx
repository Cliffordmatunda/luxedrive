import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Card, CardContent } from "./ui/card";

const testimonials = [
  {
    quote:
      "The hybrid model is a game-changer. I earned money from my car while on vacation, and the whole process was seamless and secure. Highly recommend LuxeDrive!",
    name: "Sarah J.",
    rating: "★★★★★",
  },
  {
    quote:
      "As a renter, the transparency is what I love most. No hidden fees, and the dispute resolution system gave me peace of mind. I'll never go back to traditional rentals.",
    name: "Mike R.",
    rating: "★★★★★",
  },
  {
    quote:
      "Listing my car was surprisingly easy. The app walked me through everything, and I got my first booking within a day. It's a great way to make passive income.",
    name: "Emily Chen",
    rating: "★★★★★",
  },
  {
    quote:
      "Fantastic experience from start to finish. The car was exactly as described, and the host was great. The blockchain-based records make everything feel so much safer.",
    name: "David L.",
    rating: "★★★★★",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl text-slate-900 mb-12">
          What Our Users Say
        </h2>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <Card className="h-full text-left">
                  <CardContent className="p-6 flex flex-col justify-between h-full">
                    <p className="text-gray-600 mb-4">"{testimonial.quote}"</p>
                    <div>
                      <p className="font-semibold text-slate-900">
                        {testimonial.name}
                      </p>
                      <p className="text-yellow-500">{testimonial.rating}</p>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}