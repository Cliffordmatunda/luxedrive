import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const faqs = [
  {
    question: "What is the hybrid car rental model?",
    answer:
      "Our hybrid model combines the best of peer-to-peer car sharing and traditional rentals. Car owners (hosts) can list their vehicles for rent, and renters can book them through our secure platform. We manage the process, including payments and dispute resolution, to ensure a smooth experience for both parties.",
  },
  {
    question: "How does LuxeDrive ensure safety and trust?",
    answer:
      "We use a multi-layered approach. All users are verified, and we utilize blockchain technology to create immutable records of rental agreements and vehicle conditions. This transparency minimizes disputes and builds a trustworthy community.",
  },
  {
    question: "What happens if there's a dispute?",
    answer:
      "Our platform has a built-in, streamlined dispute resolution process. Because all rental details and vehicle condition reports are logged on the blockchain, resolving disagreements is faster and more fact-based than with traditional rental services.",
  },
  {
    question: "Can I make money with my car?",
    answer:
      "Absolutely! As a host, you can set your own pricing and availability. LuxeDrive provides the platform to connect you with renters, allowing you to earn passive income from your vehicle when you're not using it.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl text-slate-900 mb-12 text-center">
          Frequently Asked Questions
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem value={`item-${index + 1}`} key={index}>
              <AccordionTrigger className="text-lg text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-gray-600">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}