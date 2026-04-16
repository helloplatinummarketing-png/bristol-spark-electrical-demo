"use client";

import { motion } from "framer-motion";
import { Zap, Clock, PoundSterling, Shield } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "NICEIC Approved",
    description:
      "All work fully certified by our accredited engineers. Every job meets BS 7671 wiring regulations.",
  },
  {
    icon: Clock,
    title: "Same Day Response",
    description:
      "24/7 emergency cover. We typically arrive within the hour for urgent electrical issues across Bristol.",
  },
  {
    icon: PoundSterling,
    title: "Fixed Price Quotes",
    description:
      "You know exactly what you'll pay before we start. No surprise invoices. No hidden extras.",
  },
  {
    icon: Shield,
    title: "Guaranteed Work",
    description:
      "All jobs are fully warranted. If anything isn't right, we come back and fix it — no charge.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#111827] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Why Bristol Chooses{" "}
            <span className="text-amber-400">Bristol Spark</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Twelve years of reliable electrical work across Bristol, backed by
            real accreditations and a reputation built on trust.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#1f2937] border border-gray-700 rounded-2xl p-6 lg:p-8 flex gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-400/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h3
                    className="text-white font-bold text-lg mb-2"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {r.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {r.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
