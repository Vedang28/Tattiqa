"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";
import ServicesDropdown from "./ServicesDropdown";

const NAV_LINKS = [
  { label: "Who We Are", href: "#who-we-are" },
  { label: "Services", href: "#services" },
  { label: "Our Core Values", href: "#core-values" },
  { label: "Clients & Industries", href: "#clients" },
  { label: "Contact", href: "#contact" },
  { label: "Careers", href: "#careers" },
  { label: "News", href: "#news" },
];

export default function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleServicesEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setServicesOpen(true);
  };

  const handleServicesLeave = () => {
    timeoutRef.current = setTimeout(() => setServicesOpen(false), 200);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.06)]"
            : "bg-white/95"
        }`}
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <a href="/" className="flex-shrink-0">
              <Logo className="h-9 w-auto" />
            </a>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) =>
                link.label === "Services" ? (
                  <div
                    key={link.label}
                    onMouseEnter={handleServicesEnter}
                    onMouseLeave={handleServicesLeave}
                    className="relative"
                  >
                    <a
                      href={link.href}
                      className="relative px-3 py-2 text-[13px] font-medium text-gray-800 transition-colors hover:text-foreground group"
                    >
                      {link.label}
                      <span className="absolute bottom-0 left-3 right-3 h-[1.5px] origin-left scale-x-0 bg-brand-purple transition-transform duration-300 group-hover:scale-x-100" />
                    </a>
                  </div>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    className="relative px-3 py-2 text-[13px] font-medium text-gray-800 transition-colors hover:text-foreground group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-3 right-3 h-[1.5px] origin-left scale-x-0 bg-brand-purple transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                )
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-gray-800"
              aria-label="Toggle menu"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                {mobileOpen ? (
                  <>
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="6" y1="18" x2="18" y2="6" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="7" x2="21" y2="7" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="17" x2="21" y2="17" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Services Dropdown — Desktop */}
        <AnimatePresence>
          {servicesOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
              className="hidden lg:block absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-200"
            >
              <ServicesDropdown />
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-16 z-40 bg-white lg:hidden overflow-y-auto"
          >
            <div className="px-6 py-6 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-lg font-medium text-gray-800 border-b border-gray-100 hover:text-brand-purple transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
