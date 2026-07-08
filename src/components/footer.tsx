"use client";

import Link from "next/link";

const footerLinks = {
  explore: [
    { label: "Car Rental", href: "#models" },
    { label: "Blog", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Contact", href: "#contact" },
  ],
  about: [
    { label: "About Us", href: "#reviews" },
    { label: "Terms and Conditions", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
  service: [
    { label: "Airport Transfer", href: "#features" },
    { label: "Chauffeur Service", href: "#features" },
    { label: "Wedding Cars", href: "#contact" },
    { label: "Corporate Travel", href: "#features" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-background">
      <div className="border-t border-border px-6 py-16 md:px-12 md:py-20 lg:px-20">
        <div className="grid grid-cols-2 gap-12 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 md:col-span-1 lg:col-span-2">
            <Link href="#hero" className="font-display text-lg text-foreground">
              Falcons
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A premium car rental company offering a curated luxury fleet, transparent daily rates, and 24/7 support.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-medium text-foreground">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-medium text-foreground">About</h4>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-medium text-foreground">Service</h4>
            <ul className="space-y-3">
              {footerLinks.service.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border px-6 py-6 md:px-12 lg:px-20">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-muted-foreground">© 2026 Falcons. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              Instagram
            </Link>
            <Link href="#" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              Twitter
            </Link>
            <Link href="#" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              YouTube
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
