"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How quickly can you respond to emergencies?",
    a: "We provide 24/7 emergency cover across Bristol. For urgent electrical faults, we typically aim to be with you within the hour. Call 0117 000 0000 any time — day or night.",
  },
  {
    q: "Are you NICEIC approved?",
    a: "Yes — Bristol Spark Electrical is a fully approved NICEIC contractor. This means all our work is independently inspected and certified to the highest safety standards. You receive full documentation for every job.",
  },
  {
    q: "Do you offer free quotes?",
    a: "Yes, all our quotes are completely free with no obligation. We provide fixed-price quotes so there are no surprises on your invoice. What we quote is what you pay.",
  },
  {
    q: "Can you install EV chargers at home?",
    a: "Absolutely. We're fully accredited to install home and commercial EV charging points. We handle all the registration paperwork and, where applicable, assist with eligible grant applications.",
  },
  {
    q: "What areas of Bristol do you cover?",
    a: "We cover all of Bristol including Clifton, Redland, Bedminster, Fishponds, Knowle, Horfield, Southville, and all surrounding areas. Not sure if we cover you? Give us a call on 0117 000 0000.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#111827] py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Common <span className="text-amber-400">Questions</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need to know before booking.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className={`bg-[#1f2937] border rounded-xl overflow-hidden transition-colors duration-200 ${
                open === i ? "border-amber-400" : "border-gray-700"
              }`}
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span
                  className="text-white font-semibold text-sm sm:text-base"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {faq.q}
                </span>
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-400/10 flex items-center justify-center">
                  {open === i ? (
                    <Minus className="w-3.5 h-3.5 text-amber-400" />
                  ) : (
                    <Plus className="w-3.5 h-3.5 text-amber-400" />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ overflow: "hidden" }}
                  >
                    <p className="px-6 pb-5 text-gray-400 text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
