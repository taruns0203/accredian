"use client";

import { useState } from "react";

export function AccredianLogo({ className = "" }: { className?: string }) {
  return (
    <a href="#" className={`flex flex-col select-none group ${className}`} id="header-brand-logo">
      <span className="text-2xl sm:text-[28px] leading-none font-bold text-[#1A73E8] tracking-tight font-sans group-hover:opacity-90 transition-opacity">
        accredian
      </span>
      <span className="text-[9px] sm:text-[10px] leading-tight font-medium text-slate-500 tracking-[0.28em] uppercase font-sans pt-0.5 group-hover:text-slate-700 transition-colors">
        credentials that matter
      </span>
    </a>
  );
}

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Clients", href: "#clients" },
  { label: "Accredian Edge", href: "#edge" },
  { label: "CAT", href: "#cat" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQs", href: "#faqs" },
  { label: "Testimonials", href: "#testimonials" },
];

interface HeaderProps {
  onReferClick?: () => void;
}

export default function Header({}: HeaderProps) {
  const [activeItem, setActiveItem] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (label: string, href: string) => {
    setActiveItem(label);
    setMobileMenuOpen(false);
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-[90rem] w-full mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        
        {/* Brand Logo (Left Side) */}
        <AccredianLogo />

        {/* Navigation Menu (Right Side) */}
        <div className="flex items-center gap-8">
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeItem === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.label, item.href);
                  }}
                  className={`relative text-[17px] font-semibold transition-colors py-2 cursor-pointer ${
                    isActive
                      ? "text-[#1A73E8]"
                      : "text-slate-700 hover:text-[#1A73E8]"
                  }`}
                  id={`nav-item-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-[-18px] left-0 right-0 h-[3px] bg-[#1A73E8] rounded-full shadow-xs" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            id="mobile-menu-toggle-btn"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = activeItem === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.label, item.href);
                }}
                className={`block py-2 text-sm font-semibold border-b border-slate-100 ${
                  isActive ? "text-[#1A73E8] font-bold" : "text-slate-700"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
