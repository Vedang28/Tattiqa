"use client";

import { motion } from "framer-motion";

const INDUSTRIES = [
  {
    title: "SMEs",
    desc: "Tailored digital solutions that help small and medium enterprises scale efficiently.",
    gradient: "from-brand-green to-brand-cyan",
    icon: "🏢",
  },
  {
    title: "Corporate",
    desc: "Enterprise-grade consulting and technology transformation for large organisations.",
    gradient: "from-brand-cyan to-brand-purple",
    icon: "🏛️",
  },
  {
    title: "Public Sector",
    desc: "Innovative digital services designed for government and public institutions.",
    gradient: "from-brand-purple to-brand-orange",
    icon: "🌍",
  },
];

export default function ClientsIndustries() {
  return (
    <section id="clients" className="py-28 bg-gray-50">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-semibold tracking-tight text-gray-900">
            Industries We Serve
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-xl mx-auto">
            Delivering impact across sectors with industry-specific expertise.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INDUSTRIES.map((ind, i) => (
            <motion.div
              key={ind.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="relative bg-white rounded-2xl p-10 text-center shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-lg transition-shadow duration-500 overflow-hidden"
            >
              <div
                className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${ind.gradient}`}
              />

              <div className="text-5xl mb-6">{ind.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {ind.title}
              </h3>
              <p className="text-[15px] text-text-secondary leading-relaxed">
                {ind.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
