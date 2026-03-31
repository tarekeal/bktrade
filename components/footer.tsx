"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { useTranslation } from "@/lib/i18n";

const companyHrefs = ["#about", "#projects", "#testimonials", "#contact"];

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-baseline gap-0.5 text-2xl font-bold w-fit">
              <span className="text-secondary">BK</span>
              <span>Trade</span>
            </Link>
            <p className="text-background/60 text-sm leading-relaxed">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="#"
                className="text-background/40 hover:text-secondary transition-colors text-sm"
                aria-label="Facebook"
              >
                Facebook
              </a>
              <a
                href="#"
                className="text-background/40 hover:text-secondary transition-colors text-sm"
                aria-label="Instagram"
              >
                Instagram
              </a>
              <a
                href="#"
                className="text-background/40 hover:text-secondary transition-colors text-sm"
                aria-label="LinkedIn"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest mb-4">
              {t.footer.services_title}
            </h3>
            <ul className="flex flex-col gap-2.5">
              {t.footer.services.map((service) => (
                <li key={service}>
                  <Link
                    href="#services"
                    className="text-background/60 hover:text-secondary transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest mb-4">
              {t.footer.company_title}
            </h3>
            <ul className="flex flex-col gap-2.5">
              {t.footer.company.map((label, i) => (
                <li key={label}>
                  <Link
                    href={companyHrefs[i]}
                    className="text-background/60 hover:text-secondary transition-colors text-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest mb-4">
              {t.footer.contact_title}
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-background/60">
              <li>{siteConfig.address}</li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="hover:text-secondary transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-secondary transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-background/40 text-sm">
            &copy; {new Date().getFullYear()} BK Trade. {t.footer.rights}
          </p>
          <p className="text-background/40 text-sm">{t.footer.made_in}</p>
        </div>
      </div>
    </footer>
  );
}
