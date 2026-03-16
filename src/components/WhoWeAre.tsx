"use client";

import { motion } from "framer-motion";

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="py-28 bg-white">
      <div className="mx-auto max-w-[1000px] px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-semibold tracking-tight text-gray-900">
              Who We Are
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-text-secondary">
              At Tattiqa, we believe growth happens when creativity meets
              strategy. We are a multidisciplinary consulting firm working at the
              crossroads of technology, marketing, and business strategy.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-text-secondary">
              From web development and AI-powered automation to SEO and brand
              makeovers, we partner with organisations of every size — helping
              them reimagine what&apos;s possible and build what&apos;s next.
            </p>
          </motion.div>

          {/* Visual accent */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden">
              {/* Abstract geometric pattern */}
              <svg
                viewBox="0 0 400 400"
                className="w-3/4 h-3/4"
                fill="none"
              >
                {/* Intersecting circles — representing collaboration */}
                <circle
                  cx="160"
                  cy="180"
                  r="90"
                  stroke="url(#c1)"
                  strokeWidth="2"
                  opacity="0.6"
                />
                <circle
                  cx="240"
                  cy="180"
                  r="90"
                  stroke="url(#c2)"
                  strokeWidth="2"
                  opacity="0.6"
                />
                <circle
                  cx="200"
                  cy="250"
                  r="90"
                  stroke="url(#c3)"
                  strokeWidth="2"
                  opacity="0.6"
                />

                {/* Central node */}
                <circle cx="200" cy="200" r="6" fill="#AF52DE" opacity="0.8" />
                <circle cx="200" cy="200" r="12" fill="none" stroke="#AF52DE" strokeWidth="1" opacity="0.3" />

                <defs>
                  <linearGradient id="c1">
                    <stop stopColor="#4CD964" />
                    <stop offset="1" stopColor="#5AC8FA" />
                  </linearGradient>
                  <linearGradient id="c2">
                    <stop stopColor="#5AC8FA" />
                    <stop offset="1" stopColor="#AF52DE" />
                  </linearGradient>
                  <linearGradient id="c3">
                    <stop stopColor="#FF9500" />
                    <stop offset="1" stopColor="#FF3B30" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
