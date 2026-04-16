"use client";

import { motion } from "framer-motion";
import { Zap, Car, Search, AlertTriangle, Building2, Sun } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Consumer Unit Upgrades",
    description: "Safe, certified upgrades to modern fuse boards. All work tested and certified to Part P.",
  },
  {
    icon: Car,
    title: "EV Charger Installation",
    description: "Home and commercial EV charging points installed. Grant paperwork handled for you.",
  },
  {
    icon: Search,
    title: "Fault Finding & Testing",
    description: "Rapid diagnosis of electrical faults. EICR testing and inspection reports issued.",
  },
  {
    icon: AlertTriangle,
    title: "Emergency Electrical",
    description: "24/7 emergency response across Bristol. Power failures, sparking, tripping circuits.",
  },
  {
    icon: Building2,
    title: "Commercial Electrical",
    description: "Full commercial fit-outs, rewires, and maintenance contracts for Bristol businesses.",
  },
  {
    icon: Sun,
    title: "Solar Panel Wiring",
    description: "Battery storage and solar PV wiring by accredited engineers. MCS-compliant installs.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#111827] py-20 lg:py-28">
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
            Everything Electrical.{" "}
            <span className="text-amber-400">Done Right.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From simple repairs to full commercial fit-outs — every job carried
            out to the highest standard and fully certified.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group bg-[#1f2937] border border-gray-700 rounded-2xl p-6 hover:border-amber-400 transition-all duration-300 cursor-default"
                style={{ willChange: "transform" }}
                whileHover={{ y: -4 }}
              >
                <div className="mb-4 w-12 h-12 rounded-xl bg-amber-400/10 flex items-center justify-center group-hover:bg-amber-400/20 transition-colors">
                  <Icon
                    className="w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform"
                    style={{
                      filter: "drop-shadow(0 0 6px rgba(251,191,36,0))",
                    }}
                  />
                </div>
                <h3
                  className="text-white font-semibold text-lg mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {svc.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {svc.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
