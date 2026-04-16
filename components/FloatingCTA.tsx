"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap } from "lucide-react";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-6 right-6 z-50"
        >
          <a
            href="#contact"
            className="floating-glow flex items-center gap-2 bg-amber-400 text-gray-900 font-semibold px-5 py-3 rounded-full text-sm shadow-2xl hover:bg-amber-300 transition-colors"
          >
            <Zap className="w-4 h-4 fill-gray-900" />
            Book Free Quote
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
