"use client";

import { motion } from "framer-motion";
import Image from "next/image";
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
            <div className="aspect-[4/3] rounded-xl relative overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=900&h=675&fit=crop"
                alt="Construction team at work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
