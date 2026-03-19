"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = ["Home", "Service", "About", "Gallery"];

export function SiteHeader() {
  const [activeNav, setActiveNav] = useState("Home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="relative z-30 w-full px-4 md:px-6 lg:px-0">
      <nav className="mx-auto flex w-full max-w-323 items-center justify-between py-3">
        <a
          href="#"
          aria-label="Fitness Sports Center home"
          className="shrink-0"
        >
          <Image
            src="/images/container.svg"
            alt="Fitness Sports Center"
            width={146}
            height={53}
            priority
          />
        </a>

        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => setActiveNav(link)}
              className={`text-base leading-6 transition-opacity ${
                activeNav === link
                  ? "opacity-100"
                  : "opacity-80 hover:opacity-100"
              }`}
            >
              {link}
            </button>
          ))}
          <button className="inline-flex items-center gap-1 text-base font-medium opacity-80 hover:opacity-100">
            Pages <ChevronDown size={16} />
          </button>
        </div>

        <div className="hidden items-center gap-6 md:flex">
          <button className="inline-flex items-center gap-1 text-base">
            Cart
            <span className="inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-bold text-[#0c0e12]">
              0
            </span>
          </button>
          <Button variant="outline">Contact Us</Button>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <button className="inline-flex items-center gap-1 text-sm">
            Cart
            <span className="inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-bold text-[#0c0e12]">
              0
            </span>
          </button>
          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="mx-auto mt-2 w-full max-w-323 rounded-2xl border border-white/15 bg-[#12151d] p-5 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => {
                  setActiveNav(link);
                  closeMenu();
                }}
                className={`text-left text-base transition-opacity ${
                  activeNav === link ? "opacity-100" : "opacity-75"
                }`}
              >
                {link}
              </button>
            ))}
            <button className="inline-flex items-center gap-1 text-left text-base opacity-75">
              Pages <ChevronDown size={16} />
            </button>
            <Button variant="outline" className="mt-2 w-full">
              Contact Us
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
