"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Award, Star, Clock, Zap } from "lucide-react";

const badges = [
  { icon: Award, label: "NICEIC Approved" },
  { icon: ShieldCheck, label: "Part P Certified" },
  { icon: Star, label: "94 Five-Star Reviews" },
  { icon: Zap, label: "12 Years Experience" },
  { icon: Clock, label: "24/7 Emergency Cover" },
];

export default function TrustBadges() {
  return (
    <section className="bg-gray-900 border-y border-gray-800 py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-10">
          {badges.map((badge, i) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-center gap-2 text-sm text-gray-300 font-medium whitespace-nowrap"
              >
                <Icon className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{badge.label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
