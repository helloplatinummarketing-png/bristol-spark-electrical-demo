"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

const CircuitBoard = () => (
  <svg
    className="absolute inset-0 w-full h-full opacity-[0.08] pointer-events-none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <pattern id="circuit-hero" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
        <line x1="0" y1="25" x2="100" y2="25" stroke="#fbbf24" strokeWidth="0.5" />
        <line x1="0" y1="50" x2="100" y2="50" stroke="#fbbf24" strokeWidth="0.5" />
        <line x1="0" y1="75" x2="100" y2="75" stroke="#fbbf24" strokeWidth="0.5" />
        <line x1="25" y1="0" x2="25" y2="100" stroke="#fbbf24" strokeWidth="0.5" />
        <line x1="50" y1="0" x2="50" y2="100" stroke="#fbbf24" strokeWidth="0.5" />
        <line x1="75" y1="0" x2="75" y2="100" stroke="#fbbf24" strokeWidth="0.5" />
        <circle cx="25" cy="25" r="2.5" fill="none" stroke="#fbbf24" strokeWidth="0.5" />
        <circle cx="75" cy="25" r="2.5" fill="none" stroke="#fbbf24" strokeWidth="0.5" />
        <circle cx="25" cy="75" r="2.5" fill="none" stroke="#fbbf24" strokeWidth="0.5" />
        <circle cx="75" cy="75" r="2.5" fill="none" stroke="#fbbf24" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="2" fill="#fbbf24" />
        <circle cx="50" cy="25" r="1.5" fill="#fbbf24" />
        <circle cx="25" cy="50" r="1.5" fill="#fbbf24" />
        <circle cx="75" cy="50" r="1.5" fill="#fbbf24" />
        <circle cx="50" cy="75" r="1.5" fill="#fbbf24" />
        <path d="M 25 0 L 25 12 L 38 12 L 38 25" stroke="#fbbf24" strokeWidth="0.5" fill="none" />
        <path d="M 75 50 L 88 50 L 88 75 L 75 75" stroke="#fbbf24" strokeWidth="0.5" fill="none" />
        <path d="M 0 50 L 12 50 L 12 75 L 25 75" stroke="#fbbf24" strokeWidth="0.5" fill="none" />
        <path d="M 50 100 L 50 88 L 75 88 L 75 75" stroke="#fbbf24" strokeWidth="0.5" fill="none" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#circuit-hero)" />
  </svg>
);

const headlineWords = ["Bristol's", "Most", "Trusted", "Electrician"];

const notificationCards = [
  {
    dot: "bg-amber-400",
    title: "New Enquiry Replied",
    body: "Response sent in 47 seconds automatically",
  },
  {
    dot: "bg-green-400",
    title: "Job Booked",
    body: "Consumer unit upgrade confirmed for tomorrow 8am",
  },
  {
    dot: "bg-blue-400",
    title: "5-Star Review",
    body: "Just received from Sarah in Clifton, Bristol",
  },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#111827] pt-16">
      {/* Circuit board pattern */}
      <CircuitBoard />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#111827]/60 via-transparent to-[#111827]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — copy */}
          <div>
            {/* NICEIC badge */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/30 rounded-full px-4 py-2 mb-6"
            >
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-amber-400 text-sm font-semibold">
                NICEIC Approved · Part P Certified
              </span>
            </motion.div>

            {/* Word-by-word headline */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {headlineWords.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
                  className={`inline-block mr-3 ${
                    word === "Trusted" ? "text-amber-400" : "text-white"
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-gray-400 text-base sm:text-lg mb-8 leading-relaxed"
            >
              NICEIC Approved · Part P Certified ·{" "}
              <span className="text-amber-400 font-medium">24/7 Emergency Response</span>{" "}
              · 12 Years in Bristol
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 mb-10"
            >
              <a
                href="#contact"
                className="btn-surge bg-amber-400 text-gray-900 font-bold px-6 py-3 rounded-xl text-base text-center hover:bg-amber-300 transition-colors pulse-glow"
              >
                Get a Free Quote
              </a>
              <a
                href="#services"
                className="btn-surge-outline text-amber-400 font-semibold px-6 py-3 rounded-xl text-base text-center hover:text-amber-300 transition-colors"
              >
                See Our Work
              </a>
            </motion.div>

            {/* Trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="flex items-center gap-4 text-sm text-gray-500"
            >
              <span className="flex items-center gap-1">
                <span className="text-amber-400 font-bold">94</span> five-star reviews
              </span>
              <span className="w-1 h-1 rounded-full bg-gray-600" />
              <span>12 years experience</span>
              <span className="w-1 h-1 rounded-full bg-gray-600" />
              <span>Free quotes</span>
            </motion.div>
          </div>

          {/* Right — notification cards */}
          <div className="flex flex-col gap-3 lg:pl-8">
            {notificationCards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 1 + i * 0.15,
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                }}
                style={{
                  animation: `floatCard ${3 + i * 0.5}s ease-in-out ${i * 0.8}s infinite`,
                }}
                className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-2xl p-4 flex items-start gap-3"
              >
                <span
                  className={`mt-1 w-2.5 h-2.5 rounded-full flex-shrink-0 ${card.dot}`}
                  style={{ boxShadow: `0 0 8px currentColor` }}
                />
                <div>
                  <p className="text-white font-semibold text-sm">{card.title}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{card.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#111827] to-transparent pointer-events-none" />

      <style>{`
        @keyframes floatCard {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-6px); }
        }
      `}</style>
    </section>
  );
}
