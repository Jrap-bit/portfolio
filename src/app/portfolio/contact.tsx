"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle, FaCopy, FaEnvelope } from "react-icons/fa";

const email = "namanpandey10@gmail.com";

export default function ContactMe() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:${email}?subject=Message from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${encodeURIComponent(form.email)}`;
    window.open(mailtoLink, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div
      id="contact"
      className="w-full max-w-3xl text-white"
    >
      <h2 className="section-title mb-5">Contact Me</h2>

      <motion.p
        className="text-soft max-w-xl text-lg leading-[1.7] mb-10 text-pretty"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
      >
Whether it's a job opportunity, project collaboration, or just a hello — feel free to reach out!
</motion.p>

      {/* Form */}
      <motion.form
        onSubmit={handleSubmit}
        className="w-full space-y-4"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        viewport={{ once: true }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="h-12 rounded-xl bg-panel/70 px-4 text-white placeholder:text-soft/70 border border-hairline outline-none transition-colors hover:border-white/20 focus:border-brand/60 focus:ring-4 focus:ring-brand/15"
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className="h-12 rounded-xl bg-panel/70 px-4 text-white placeholder:text-soft/70 border border-hairline outline-none transition-colors hover:border-white/20 focus:border-brand/60 focus:ring-4 focus:ring-brand/15"
          />
        </div>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Your Message"
          rows={5}
          required
          className="w-full h-12 rounded-xl bg-panel/70 px-4 text-white placeholder:text-soft/70 border border-hairline outline-none transition-colors hover:border-white/20 focus:border-brand/60 focus:ring-4 focus:ring-brand/15"
        />

        <div className="flex flex-col md:flex-row items-center gap-3 pt-2">
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={sent}
            className="btn-primary w-full md:w-auto"
          >
            {sent ? <><FaCheckCircle /> Opened your email app</> : <><FaEnvelope /> Send Message</>}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleCopy}
            type="button"
            className="btn-ghost w-full md:w-auto"
          >
            <FaCopy /> Copy Email
          </motion.button>
        </div>

        <AnimatePresence>
          {copied && (
            <motion.p
              key="copied"
              className="text-brand text-sm mt-2 flex items-center gap-1.5"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <FaCheckCircle /> Email copied to clipboard!
            </motion.p>
          )}
        </AnimatePresence>
      </motion.form>
    </div>
  );
}