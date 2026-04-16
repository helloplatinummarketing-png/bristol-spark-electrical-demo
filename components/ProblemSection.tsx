"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "3-5", suffix: "", label: "missed calls every day on the tools" },
  { value: "78", suffix: "%", label: "of jobs go to whoever responds first" },
  { value: "£2,400", suffix: "", label: "lost monthly from unanswered leads" },
];

function FlickerNumber({ target, inView }: { target: string; inView: boolean }) {
  const [display, setDisplay] = useState("—");
  const doneRef = useRef(false);

  useEffect(() => {
    if (!inView || doneRef.current) return;
    doneRef.current = true;

    const chars = "0123456789";
    let count = 0;
    const total = 18;
    const interval = setInterval(() => {
      if (count < total) {
        setDisplay(
          target
            .split("")
            .map((c) =>
              /[0-9]/.test(c)
                ? chars[Math.floor(Math.random() * chars.length)]
                : c
            )
            .join("")
        );
        count++;
      } else {
        setDisplay(target);
        clearInterval(interval);
      }
    }, 55);

    return () => clearInterval(interval);
  }, [inView, target]);

  return <span>{display}</span>;
}

export default function ProblemSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section className="bg-[#1f2937] py-20 lg:py-28" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Headline */}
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
            Every Missed Call Is a{" "}
            <span className="text-amber-400">Job Lost</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            While you're on a job, your phone rings — and that caller books
            someone else. Here's what that silence is really costing you.
          </p>
        </motion.div>

        {/* Stat cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-[#111827] border-l-4 border-amber-400 rounded-2xl p-6 lg:p-8"
            >
              <div
                className="text-4xl lg:text-5xl font-bold text-amber-400 mb-3 tabular-nums"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <FlickerNumber target={stat.value} inView={isInView} />
                <span>{stat.suffix}</span>
              </div>
              <p className="text-gray-300 text-base leading-relaxed">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
