"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, ClipboardList, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Phone,
    number: "01",
    title: "Call or Book Online",
    description: "Get in touch any time — phone, email, or our online form. We respond fast, 24/7.",
  },
  {
    icon: ClipboardList,
    number: "02",
    title: "We Quote & Confirm",
    description: "You get a clear, fixed-price quote. No hidden costs. We confirm your booking straightaway.",
  },
  {
    icon: CheckCircle,
    number: "03",
    title: "Job Done & Certified",
    description: "Work completed to BS 7671 standards. You receive full certification and sign-off documentation.",
  },
];

export default function HowItWorks() {
  const lineRef = useRef(null);
  const isInView = useInView(lineRef, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="bg-[#1f2937] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Simple From{" "}
            <span className="text-amber-400">Start to Finish</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Three steps — that's all it takes to get your electrical work done
            right, on time, and certified.
          </p>
        </motion.div>

        {/* Steps + connecting line */}
        <div className="relative" ref={lineRef}>
          {/* SVG line (desktop only) */}
          <div className="hidden lg:block absolute top-[52px] left-[16.66%] right-[16.66%] pointer-events-none">
            <svg className="w-full h-8" viewBox="0 0 600 32" preserveAspectRatio="none">
              <motion.path
                d="M 0 16 L 600 16"
                stroke="#fbbf24"
                strokeWidth="2"
                strokeDasharray="8 6"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                transition={{ duration: 1.4, ease: "easeInOut", delay: 0.3 }}
              />
            </svg>
          </div>

          {/* Step cards */}
          <div className="grid md:grid-cols-3 gap-8 lg:gap-10 relative z-10">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex flex-col items-center text-center"
                >
                  {/* Number circle */}
                  <div className="relative mb-6">
                    <div className="w-[104px] h-[104px] rounded-full bg-[#111827] border-2 border-amber-400 flex items-center justify-center">
                      <Icon className="w-10 h-10 text-amber-400" />
                    </div>
                    <span
                      className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-amber-400 text-gray-900 text-xs font-bold flex items-center justify-center"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {step.number}
                    </span>
                  </div>

                  <h3
                    className="text-white font-bold text-xl mb-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
