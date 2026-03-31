"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Hammer,
  PaintBucket,
  Wrench,
  Zap,
  ClipboardList,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { staggerContainer, fadeUp } from "@/lib/animations";

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: Building2,
    title: "General Construction",
    description:
      "New builds from foundation to finishing. Residential homes, apartments, and commercial buildings built to the highest Belgian standards.",
  },
  {
    icon: Hammer,
    title: "Renovation & Restoration",
    description:
      "Breathing new life into Brussels' architectural heritage. Complete renovations that respect the city's character while modernizing for comfort.",
  },
  {
    icon: PaintBucket,
    title: "Interior Finishing",
    description:
      "Premium interior work including plastering, painting, flooring, and custom joinery. Flawless execution in every detail.",
  },
  {
    icon: Wrench,
    title: "Plumbing & HVAC",
    description:
      "Complete plumbing installations, central heating systems, and modern ventilation solutions for energy-efficient living.",
  },
  {
    icon: Zap,
    title: "Electrical Work",
    description:
      "Full electrical installations compliant with Belgian RGIE/AREI regulations. From wiring to smart home integration.",
  },
  {
    icon: ClipboardList,
    title: "Project Management",
    description:
      "End-to-end project coordination. We manage timelines, subcontractors, permits, and budgets so you can focus on your vision.",
  },
];

export default function Services() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <motion.div variants={fadeUp}>
            <Badge
              variant="outline"
              className="border-secondary/60 bg-secondary/10 text-secondary text-xs uppercase tracking-widest px-3 py-1 mb-4"
            >
              Our Services
            </Badge>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
          >
            Comprehensive Construction Solutions
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            From groundbreaking to the final coat of paint, we deliver
            end-to-end construction and renovation services tailored to your
            needs.
          </motion.p>
        </motion.div>

        {/* Service Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div key={service.title} variants={fadeUp}>
                <Card className="h-full transition-colors duration-[var(--duration-micro,200ms)] hover:border-secondary/40 bg-card">
                  <CardHeader>
                    <Icon className="h-10 w-10 text-secondary mb-2" />
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
