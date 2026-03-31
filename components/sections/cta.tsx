"use client";

import { motion } from "framer-motion";
import { Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { siteConfig } from "@/lib/config";
import { useTranslation } from "@/lib/i18n";
import Link from "next/link";

export default function CTA() {
  const { t } = useTranslation();
  return (
    <section className="bg-muted/30 border-y border-border py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Text Column */}
          <motion.div variants={fadeUp} className="flex flex-col gap-6">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              {t.cta.title}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
              {t.cta.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button variant="secondary" size="lg" asChild>
                <Link href="#contact">{t.cta.cta_primary}</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                  {t.cta.cta_secondary} &mdash; {siteConfig.phone}
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Visual Column */}
          <motion.div variants={fadeUp}>
            <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-secondary/20 to-primary/10 flex items-center justify-center">
              <Hammer
                className="h-24 w-24 text-secondary/40"
                strokeWidth={1.2}
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
