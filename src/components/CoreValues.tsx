"use client";

import { motion } from "framer-motion";

const VALUES = [
  {
    title: "Creativity",
    icon: "✨",
    color: "#AF52DE",
    desc: "We approach every challenge with fresh perspectives and imaginative solutions.",
  },
  {
    title: "Collaboration",
    icon: "🤝",
    color: "#5AC8FA",
    desc: "We work alongside you as true partners, aligning with your vision and goals.",
  },
  {
    title: "Empathy",
    icon: "💜",
    color: "#FF3B30",
    desc: "We deeply understand your needs, challenges, and aspirations before building solutions.",
  },
  {
    title: "Effectiveness",
    icon: "🎯",
    color: "#4CD964",
    desc: "We deliver measurable outcomes through technical precision and strategic automation.",
  },
];

export default function CoreValues() {
  return (
    <section id="core-values" className="py-28 bg-white">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-semibold tracking-tight text-gray-900">
            Our Core Values
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-text-secondary max-w-2xl mx-auto">
            We combine creative problem solving, technical precision, and the
            speed of automation while empathising with your needs to deliver the
            best customised products.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {VALUES.map((val, i) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div
                className="inline-flex items-center justify-center w-16 h-16 rounded-2xl text-3xl mb-5"
                style={{ backgroundColor: `${val.color}12` }}
              >
                {val.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {val.title}
              </h3>
              <p className="text-[15px] text-text-secondary leading-relaxed">
                {val.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
