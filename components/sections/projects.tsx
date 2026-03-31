"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "@/lib/i18n";

export default function Projects() {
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
            {t.projects.badge}
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            {t.projects.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {t.projects.subtitle}
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {t.projects.items.map((project, index) => (
            <motion.div key={index} variants={fadeUp}>
              <Card
                className={cn(
                  "group overflow-hidden border-border",
                  "transition-all duration-[var(--duration-micro)] ease-[var(--ease-default)]",
                  "hover:scale-[1.02] hover:border-secondary/40 hover:shadow-[var(--shadow-lg)]"
                )}
              >
                <div className="aspect-[16/10] bg-gradient-to-br from-primary/20 via-muted to-secondary/10" />
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-lg leading-tight mb-1">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {project.location}
                      </p>
                    </div>
                    <Badge variant="outline" className="shrink-0 mt-0.5">
                      {project.type}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUp}
        >
          <Button variant="outline" size="lg">
            {t.projects.view_all}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
