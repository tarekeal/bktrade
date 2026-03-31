"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { siteConfig } from "@/lib/config";
import { useTranslation } from "@/lib/i18n";

export default function Contact() {
  const { t } = useTranslation();

  const contactInfo = [
    {
      icon: MapPin,
      label: t.contact.info.address,
      value: siteConfig.address,
    },
    {
      icon: Phone,
      label: t.contact.info.phone,
      value: siteConfig.phone,
      href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
    },
    {
      icon: Mail,
      label: t.contact.info.email,
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      icon: Clock,
      label: t.contact.info.hours,
      value: siteConfig.hours,
    },
  ] as const;
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16"
        >
          {/* Form Column */}
          <motion.div variants={fadeUp} className="flex flex-col gap-6">
            <div>
              <Badge
                variant="outline"
                className="border-secondary/60 bg-secondary/10 text-secondary text-xs uppercase tracking-widest px-3 py-1 mb-4"
              >
                {t.contact.badge}
              </Badge>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                {t.contact.title}
              </h2>
            </div>

            <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">{t.contact.form.name}</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder={t.contact.form.name}
                    autoComplete="name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">{t.contact.form.email}</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="phone">{t.contact.form.phone}</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+32 XXX XX XX XX"
                    autoComplete="tel"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="project-type">{t.contact.form.project_type}</Label>
                  <select
                    id="project-type"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      {t.contact.form.project_type}
                    </option>
                    {t.contact.form.project_types.map((type) => (
                      <option key={type} value={type.toLowerCase()}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="message">{t.contact.form.message}</Label>
                <Textarea
                  id="message"
                  placeholder={t.contact.form.message}
                  rows={5}
                />
              </div>

              <Button type="submit" variant="secondary" size="lg" className="w-full">
                {t.contact.form.submit}
              </Button>
            </form>
          </motion.div>

          {/* Info Column */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col gap-6 lg:pt-16"
          >
            {contactInfo.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 border border-border">
                  <div className="mt-0.5 shrink-0">
                    <Icon className="h-5 w-5 text-secondary" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      {item.label}
                    </p>
                    <p className="text-foreground font-medium">{item.value}</p>
                  </div>
                </div>
              );

              if ("href" in item && item.href) {
                return (
                  <a key={item.label} href={item.href} className="block hover:opacity-80 transition-opacity">
                    {content}
                  </a>
                );
              }

              return <div key={item.label}>{content}</div>;
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
