import Link from "next/link";
import { siteConfig } from "@/lib/config";

const services = [
  "Residential Renovation",
  "Commercial Fit-Out",
  "Interior Finishing",
  "New Construction",
  "Bathroom & Kitchen",
  "Painting & Decorating",
];

const company = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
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
              Expert construction, renovation, and finishing services for
              residential and commercial projects across Brussels and Brabant.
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
              Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {services.map((service) => (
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
              Company
            </h3>
            <ul className="flex flex-col gap-2.5">
              {company.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-background/60 hover:text-secondary transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest mb-4">
              Contact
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
            &copy; {new Date().getFullYear()} BK Trade. All rights reserved.
          </p>
          <p className="text-background/40 text-sm">Made in Brussels</p>
        </div>
      </div>
    </footer>
  );
}
