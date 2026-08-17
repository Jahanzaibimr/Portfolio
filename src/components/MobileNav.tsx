"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#design", label: "Design" },
  { href: "#banners", label: "Banners" },
  { href: "#emotes", label: "Emotes" },
  { href: "#overlays", label: "Overlays" },
  { href: "#contact", label: "Contact" },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="w-9 h-9 flex items-center justify-center rounded-full border-hairline"
      >
        <Menu className="w-4 h-4" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-dark">
          <div className="flex items-center justify-between px-4 py-6">
            <span className="font-display text-lg">Jahanzaib Imran</span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="w-9 h-9 flex items-center justify-center rounded-full border-hairline"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <nav className="flex flex-col items-start gap-1 px-4 py-4">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="w-full text-lg py-3 border-b border-white/10"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
