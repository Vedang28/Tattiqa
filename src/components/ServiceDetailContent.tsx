"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ServiceDetail, SERVICES } from "@/data/services";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function ServiceDetailContent({
  service,
}: {
  service: ServiceDetail;
}) {
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative pt-36 pb-24 overflow-hidden"
        style={{
          background: `${service.gradient}`,
        }}
      >
        {/* Overlay for readability */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(0,0,0,0.35)" }}
        />

        {/* Decorative circles */}
        <div
          className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full"
          style={{ background: "rgba(255,255,255,0.06)" }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full"
          style={{ background: "rgba(255,255,255,0.04)" }}
        />

        <div className="relative mx-auto max-w-[900px] px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-6xl mb-6"
          >
            {service.icon}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="text-sm uppercase tracking-[0.2em] font-medium mb-4"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            {service.tagline}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="text-[clamp(2rem,5vw,3.5rem)] font-bold tracking-tight leading-tight"
          >
            {service.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-6 text-lg leading-relaxed max-w-[700px] mx-auto"
            style={{ color: "rgba(255,255,255,0.85)" }}
          >
            {service.heroDesc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="mt-10"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold shadow-lg transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.95)",
                color: "#1a1a1a",
              }}
            >
              Get Started
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-[1100px] px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] font-semibold tracking-tight text-gray-900">
              What&apos;s Included
            </h2>
            <p className="mt-3 text-text-secondary max-w-md mx-auto">
              Every engagement is tailored, but here&apos;s what you can expect.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.features.map((f, i) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.6,
                  ease: "easeInOut",
                }}
                className="relative bg-gray-50 rounded-2xl p-8 group hover:bg-white hover:shadow-xl transition-all duration-500"
              >
                <div
                  className="absolute top-0 left-8 right-8 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: service.gradient }}
                />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {f.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-text-secondary">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-[1100px] px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] font-semibold tracking-tight text-gray-900">
              Our Process
            </h2>
            <p className="mt-3 text-text-secondary max-w-md mx-auto">
              A proven methodology that delivers results, every time.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.process.map((p, i) => (
              <motion.div
                key={p.step}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-center"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 text-white font-bold text-lg shadow-lg"
                  style={{ background: service.gradient }}
                >
                  {p.step}
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Deliverables ── */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-[800px] px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] font-semibold tracking-tight text-gray-900">
              Deliverables
            </h2>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {service.deliverables.map((d, i) => (
              <motion.li
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-start gap-4 bg-gray-50 rounded-xl px-6 py-4"
              >
                <span
                  className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: service.gradient }}
                >
                  ✓
                </span>
                <span className="text-[15px] text-gray-800">{d}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20" style={{ background: service.gradient }}>
        <div className="relative mx-auto max-w-[700px] px-6 text-center text-white">
          <div
            className="absolute inset-0"
            style={{ background: "rgba(0,0,0,0.2)" }}
          />
          <div className="relative">
            <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] font-bold tracking-tight mb-4">
              {service.cta}
            </h2>
            <p
              className="text-lg mb-8"
              style={{ color: "rgba(255,255,255,0.85)" }}
            >
              Tell us about your project and let&apos;s make it happen.
            </p>
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold shadow-lg transition-all duration-300 hover:scale-105"
              style={{ background: "rgba(255,255,255,0.95)", color: "#1a1a1a" }}
            >
              Contact Us
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ── Explore Other Services ── */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-[1100px] px-6 lg:px-8">
          <h2 className="text-center text-2xl font-semibold text-gray-900 mb-12">
            Explore Other Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {otherServices.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>
                <div className="bg-white rounded-xl p-5 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <div className="text-3xl mb-3">{s.icon}</div>
                  <p className="text-sm font-medium text-gray-900 group-hover:text-brand-purple transition-colors">
                    {s.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
