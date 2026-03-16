"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white">
      {/* Subtle gradient accent lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.07]"
          style={{
            background:
              "radial-gradient(circle, #AF52DE 0%, #5AC8FA 40%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-[0.06]"
          style={{
            background:
              "radial-gradient(circle, #4CD964 0%, #FF9500 50%, transparent 70%)",
          }}
        />
        {/* Colorful line accents */}
        <svg
          className="absolute top-1/4 left-0 w-full h-60 opacity-[0.08]"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120 Q360 40 720 120 T1440 120"
            stroke="url(#heroLine)"
            strokeWidth="2"
            fill="none"
          />
          <defs>
            <linearGradient id="heroLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#4CD964" />
              <stop offset="25%" stopColor="#5AC8FA" />
              <stop offset="50%" stopColor="#AF52DE" />
              <stop offset="75%" stopColor="#FF3B30" />
              <stop offset="100%" stopColor="#FF9500" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[980px] px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-gray-900"
        >
          Always Imagining{" "}
          <span className="bg-gradient-to-r from-brand-green via-brand-cyan to-brand-purple bg-clip-text text-transparent">
            Differently
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="mt-6 text-[clamp(1.1rem,2.5vw,1.5rem)] font-normal leading-relaxed text-text-secondary max-w-2xl mx-auto"
        >
          Tattiqa is the trusted growth partner for your brand.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="inline-flex items-center px-7 py-3.5 rounded-full text-[15px] font-medium text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{
              background: "linear-gradient(135deg, #AF52DE, #5AC8FA)",
            }}
          >
            Get in Touch
          </a>
          <a
            href="#services"
            className="inline-flex items-center px-7 py-3.5 rounded-full text-[15px] font-medium text-gray-900 border border-gray-300 transition-all duration-300 hover:border-gray-400 hover:bg-gray-50"
          >
            Explore Services
          </a>
        </motion.div>
      </div>
    </section>
  );
}
