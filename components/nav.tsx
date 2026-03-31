"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/lib/i18n";
import { locales, localeLabels } from "@/lib/translations";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { locale, t, setLocale } = useTranslation();

  const navLinks = [
    { label: t.nav.services, href: "#services" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full h-[72px] flex items-center transition-all duration-300",
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-baseline gap-0.5 text-2xl font-bold">
          <span className="text-secondary">BK</span>
          <span className="text-foreground">Trade</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Language Switcher (desktop) */}
          <div className="hidden md:flex gap-1" role="group" aria-label="Language switcher">
            {locales.map((loc) => (
              <button
                key={loc}
                onClick={() => setLocale(loc)}
                className={cn(
                  "h-7 px-2.5 rounded-full text-xs font-semibold transition-colors",
                  locale === loc
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
                aria-current={locale === loc ? "true" : undefined}
              >
                {localeLabels[loc]}
              </button>
            ))}
          </div>

          <Button variant="secondary" size="sm" asChild className="hidden sm:inline-flex">
            <Link href="#contact">{t.nav.cta}</Link>
          </Button>

          {/* Mobile hamburger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <nav className="flex flex-col gap-6 pt-8" aria-label="Mobile navigation">
                {/* Language Switcher (mobile) */}
                <div className="flex gap-1" role="group" aria-label="Language switcher">
                  {locales.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => setLocale(loc)}
                      className={cn(
                        "h-7 px-2.5 rounded-full text-xs font-semibold transition-colors",
                        locale === loc
                          ? "bg-secondary text-secondary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                      aria-current={locale === loc ? "true" : undefined}
                    >
                      {localeLabels[loc]}
                    </button>
                  ))}
                </div>

                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-lg text-foreground hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <Button variant="secondary" size="lg" asChild className="mt-4">
                  <Link href="#contact" onClick={() => setMobileOpen(false)}>
                    {t.nav.cta}
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
