"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { staggerContainer, fadeUp } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="min-h-[calc(100vh-72px)] flex items-center py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center"
        >
          {/* Text Column */}
          <div className="flex flex-col gap-6">
            <motion.div variants={fadeUp}>
              <Badge
                variant="outline"
                className="border-secondary/60 bg-secondary/10 text-secondary text-xs uppercase tracking-widest px-3 py-1 w-fit"
              >
                {t.hero.badge}
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.05]"
            >
              {t.hero.headline.split("\n").map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg sm:text-xl text-muted-foreground max-w-lg leading-relaxed"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-2">
              <Button variant="secondary" size="lg" className="text-base">
                {t.hero.cta_primary}
              </Button>
              <Button variant="outline" size="lg" className="text-base">
                {t.hero.cta_secondary}
              </Button>
            </motion.div>
          </div>

          {/* Visual Column */}
          <motion.div variants={fadeUp} className="w-full">
            <div className="aspect-[4/3] rounded-[var(--radius)] relative overflow-hidden border border-border">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&h=675&fit=crop"
                alt="Construction site in Belgium"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
