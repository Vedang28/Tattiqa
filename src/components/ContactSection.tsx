"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 bg-white">
      <div className="mx-auto max-w-[720px] px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-semibold tracking-tight text-gray-900">
            How can we help you?
          </h2>
          <p className="mt-4 text-lg text-text-secondary">
            Tell us about your project and we&apos;ll get back to you within 24
            hours.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <div className="text-5xl mb-4">✅</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Thank you!
            </h3>
            <p className="text-text-secondary">
              We&apos;ll be in touch soon.
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[13px] font-medium text-gray-800 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[15px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[13px] font-medium text-gray-800 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[15px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple transition-all"
                  placeholder="you@company.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-company"
                className="block text-[13px] font-medium text-gray-800 mb-1.5"
              >
                Company
              </label>
              <input
                id="contact-company"
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[15px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple transition-all"
                placeholder="Your company"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[13px] font-medium text-gray-800 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[15px] text-gray-900 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple transition-all"
                placeholder="Tell us about your project…"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl text-[15px] font-medium text-white transition-all duration-300 hover:opacity-90 hover:shadow-lg"
              style={{
                background: "linear-gradient(135deg, #AF52DE, #5AC8FA)",
              }}
            >
              Send Message
            </button>
          </motion.form>
        )}
      </div>
    </section>
  );
}
