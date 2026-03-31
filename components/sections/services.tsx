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
import { useTranslation } from "@/lib/i18n";

const serviceIcons: LucideIcon[] = [
  Building2,
  Hammer,
  PaintBucket,
  Wrench,
  Zap,
  ClipboardList,
];

export default function Services() {
  const { t } = useTranslation();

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
              {t.services.badge}
            </Badge>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
          >
            {t.services.title}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            {t.services.subtitle}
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
          {t.services.items.map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <motion.div key={index} variants={fadeUp}>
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
