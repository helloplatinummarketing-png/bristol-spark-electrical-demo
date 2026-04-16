"use client";

import { motion } from "framer-motion";
import { Phone, Mail, Zap } from "lucide-react";

const CircuitBoardCTA = () => (
  <svg
    className="absolute inset-0 w-full h-full opacity-[0.05] pointer-events-none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <pattern
        id="circuit-cta"
        x="0"
        y="0"
        width="100"
        height="100"
        patternUnits="userSpaceOnUse"
      >
        <line x1="0" y1="25" x2="100" y2="25" stroke="#fbbf24" strokeWidth="0.5" />
        <line x1="0" y1="50" x2="100" y2="50" stroke="#fbbf24" strokeWidth="0.5" />
        <line x1="0" y1="75" x2="100" y2="75" stroke="#fbbf24" strokeWidth="0.5" />
        <line x1="25" y1="0" x2="25" y2="100" stroke="#fbbf24" strokeWidth="0.5" />
        <line x1="50" y1="0" x2="50" y2="100" stroke="#fbbf24" strokeWidth="0.5" />
        <line x1="75" y1="0" x2="75" y2="100" stroke="#fbbf24" strokeWidth="0.5" />
        <circle cx="25" cy="25" r="2" fill="none" stroke="#fbbf24" strokeWidth="0.5" />
        <circle cx="75" cy="75" r="2" fill="none" stroke="#fbbf24" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="2" fill="#fbbf24" />
        <circle cx="50" cy="25" r="1.5" fill="#fbbf24" />
        <circle cx="75" cy="50" r="1.5" fill="#fbbf24" />
        <path d="M 25 0 L 25 12 L 38 12 L 38 25" stroke="#fbbf24" strokeWidth="0.5" fill="none" />
        <path d="M 75 50 L 88 50 L 88 75 L 75 75" stroke="#fbbf24" strokeWidth="0.5" fill="none" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#circuit-cta)" />
  </svg>
);

export default function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative bg-[#111827] py-24 lg:py-32 overflow-hidden"
    >
      <CircuitBoardCTA />

      {/* Yellow radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(251,191,36,0.08),transparent)] pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/30 rounded-full px-4 py-2 mb-6">
            <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-amber-400 text-sm font-semibold">
              NICEIC Approved · Available 24/7
            </span>
          </div>

          <h2
            className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Ready to{" "}
            <span className="text-amber-400">Get Started?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Free quotes. Fixed prices. NICEIC approved. Available 24/7.
          </p>

          {/* CTA button */}
          <motion.a
            href="tel:01170000000"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="btn-surge pulse-glow inline-flex items-center gap-2 bg-amber-400 text-gray-900 font-bold px-8 py-4 rounded-xl text-lg hover:bg-amber-300 transition-colors mb-8"
          >
            <Zap className="w-5 h-5 fill-gray-900" />
            Book Your Free Quote Today
          </motion.a>

          {/* Contact details */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-gray-400 text-sm">
            <a
              href="tel:01170000000"
              className="flex items-center gap-2 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              0117 000 0000
            </a>
            <span className="hidden sm:block w-1 h-1 rounded-full bg-gray-700" />
            <a
              href="mailto:hello@bristolsparkelectrical.co.uk"
              className="flex items-center gap-2 hover:text-amber-400 transition-colors"
            >
              <Mail className="w-4 h-4 text-amber-400" />
              hello@bristolsparkelectrical.co.uk
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
