"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "@/lib/i18n";

const stepNumbers = ["01", "02", "03", "04"];

export default function Process() {
  const { t } = useTranslation();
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
            {t.process.badge}
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            {t.process.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {t.process.subtitle}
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

          {t.process.steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative text-center lg:text-left"
              variants={fadeUp}
            >
              <span className="block text-6xl font-bold text-secondary/20 mb-3 leading-none">
                {stepNumbers[index]}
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
