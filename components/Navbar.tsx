"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-md bg-gray-900/95 border-b border-gray-700"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <Zap className="w-6 h-6 text-amber-400 fill-amber-400 group-hover:scale-110 transition-transform" />
              <span
                className="text-white font-bold text-lg"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Bristol Spark{" "}
                <span className="text-amber-400">Electrical</span>
              </span>
            </a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-gray-300 hover:text-amber-400 text-sm font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop right */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="tel:01170000000"
                className="flex items-center gap-2 text-amber-400 font-semibold text-sm hover:text-amber-300 transition-colors"
              >
                <Phone className="w-4 h-4" />
                0117 000 0000
              </a>
              <a
                href="#contact"
                className="btn-surge bg-amber-400 text-gray-900 font-semibold px-4 py-2 rounded-lg text-sm hover:bg-amber-300 transition-colors"
              >
                Get Free Quote
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-amber-400 transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-30 bg-gray-900 border-b border-gray-700 md:hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-300 hover:text-amber-400 font-medium py-2 border-b border-gray-800 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:01170000000"
                className="flex items-center gap-2 text-amber-400 font-semibold py-2"
              >
                <Phone className="w-4 h-4" />
                0117 000 0000
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="btn-surge bg-amber-400 text-gray-900 font-semibold px-4 py-3 rounded-lg text-sm text-center mt-1"
              >
                Get Free Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
