"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SERVICES as SERVICE_DETAILS } from "@/data/services";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function ServicesPreview() {
  return (
    <section id="services" className="py-28 bg-gray-50">
      <div className="mx-auto max-w-300 px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-semibold tracking-tight text-gray-900">
            What We Do
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-xl mx-auto">
            End-to-end solutions that transform ideas into exceptional digital
            experiences.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICE_DETAILS.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              <motion.div
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3, ease: "easeInOut" },
                }}
                className="group relative bg-white rounded-2xl p-8 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-xl transition-shadow duration-500 cursor-pointer overflow-hidden"
              >
                {/* Gradient top edge */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-linear-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="text-4xl mb-5">{service.icon}</div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>

                <p className="text-[15px] leading-relaxed text-text-secondary">
                  {service.tagline}
                </p>

                <div className="mt-6 flex items-center text-sm font-medium text-brand-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn more
                  <svg
                    className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
