"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { Badge } from "@/components/ui/badge";

const steps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "We visit your site, discuss your vision, assess the scope, and provide a detailed estimate — all free of charge.",
  },
  {
    number: "02",
    title: "Design & Planning",
    description:
      "Our team creates detailed plans, handles permit applications, and prepares a comprehensive project timeline.",
  },
  {
    number: "03",
    title: "Construction",
    description:
      "Skilled craftsmen execute the work with precision. Regular updates and strict quality control at every stage.",
  },
  {
    number: "04",
    title: "Handover",
    description:
      "Final inspection, documentation, and handover. We provide a warranty and remain available for any follow-up needs.",
  },
];

export default function Process() {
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
            How We Work
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Our Proven Process
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A systematic approach refined over years of delivering construction
            projects across Brussels. No surprises, just results.
          </p>
        </motion.div>

        <motion.div
          className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {/* Connecting line on lg screens */}
          <div
            className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] border-t border-dashed border-secondary/30"
            aria-hidden="true"
          />

          {steps.map((step) => (
            <motion.div
              key={step.number}
              className="relative text-center lg:text-left"
              variants={fadeUp}
            >
              <span className="block text-6xl font-bold text-secondary/20 mb-3 leading-none">
                {step.number}
              </span>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
