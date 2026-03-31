"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    quote:
      "BK Trade transformed our 1920s townhouse into a modern family home while preserving all the original Art Deco details. Exceptional craftsmanship.",
    name: "Marie Dubois",
    role: "Homeowner in Ixelles",
  },
  {
    quote:
      "Professional, reliable, and always on schedule. They managed our 2000m\u00B2 office renovation without a single day of delay.",
    name: "Thomas Verhoeven",
    role: "Property Manager",
  },
  {
    quote:
      "From initial consultation to final handover, the team was transparent about costs and timeline. The quality of their finishing work is outstanding.",
    name: "Sophie Laurent",
    role: "Architect",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <Badge variant="secondary" className="mb-4">
            Testimonials
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            What Our Clients Say
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.name} variants={fadeUp}>
              <Card className="h-full border-border transition-colors duration-[var(--duration-micro)] ease-[var(--ease-default)] hover:border-secondary/30">
                <CardContent className="p-6 flex flex-col h-full">
                  <span
                    className="text-4xl leading-none text-secondary/30 font-serif select-none"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="mt-2 mb-6 flex-1">
                    <p className="italic text-muted-foreground leading-relaxed">
                      {testimonial.quote}
                    </p>
                  </blockquote>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
