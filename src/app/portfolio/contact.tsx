"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { FaEnvelope, FaFileAlt, FaGithub, FaLinkedin } from "react-icons/fa";

const email = "namanpandey10@gmail.com";

const channels = [
  { label: "LinkedIn", value: "in/parjanyapandey", href: "https://linkedin.com/in/parjanyapandey", icon: FaLinkedin },
  { label: "GitHub", value: "Jrap-bit", href: "https://github.com/Jrap-bit", icon: FaGithub },
  { label: "Résumé", value: "Download PDF", href: "/Resources/cv.pdf", icon: FaFileAlt },
];

function useIndiaTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const field =
  "peer w-full rounded-xl border border-hairline bg-ink/60 px-4 pt-6 pb-2 text-base text-white outline-none transition-colors placeholder:text-transparent hover:border-white/20 focus:border-brand/60 focus:ring-4 focus:ring-brand/15";
const floatLabel =
  // Sits inside the empty field; moves up when focused or filled (two "small" states, so neither overrides the other)
  "pointer-events-none absolute left-4 top-4 text-base font-medium text-soft transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-brand peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs";

export default function ContactMe() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const time = useIndiaTime();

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:${email}?subject=Message from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${encodeURIComponent(form.email)}`;
    window.open(mailtoLink, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <div className="grid w-full gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16 text-white">
      {/* Left: invitation + direct channels */}
      <div>
        <h2 className="section-title mb-5">Contact Me</h2>
        <p className="text-soft max-w-md text-lg leading-[1.7] text-pretty">
          Whether it&apos;s a job opportunity, project collaboration, or just a hello — feel free to reach out!
        </p>

        {time && (
          <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-hairline px-3.5 py-1.5 text-sm text-soft">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand/60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-brand" />
            </span>
            Ghaziabad, India · <span className="tabular-nums text-white">{time}</span> IST
          </p>
        )}

        <ul className="mt-10 border-t border-hairline">
          <li className="group flex items-center gap-4 border-b border-hairline py-4">
            <FaEnvelope className="size-4 shrink-0 text-brand" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-sm text-soft">Email</p>
              <a href={`mailto:${email}`} className="block truncate text-base text-white hover:text-brand transition-colors">
                {email}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? "Email copied" : "Copy email address"}
              className="flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-hairline px-3 text-sm text-soft transition-colors hover:border-brand/50 hover:text-brand"
            >
              {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </li>
          {channels.map(({ label, value, href, icon: Icon }) => (
            <li key={label} className="border-b border-hairline">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 py-4"
              >
                <Icon className="size-4 shrink-0 text-violet" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-soft">{label}</p>
                  <p className="truncate text-base text-white transition-colors group-hover:text-violet">{value}</p>
                </div>
                <ArrowUpRight
                  className="size-4 shrink-0 text-soft transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Right: message form */}
      <form onSubmit={handleSubmit} className="panel self-start p-6 md:p-8 flex flex-col gap-4">
        <h3 className="font-display text-2xl font-semibold tracking-tight text-white">Send a message</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative">
            <input id="contact-name" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required autoComplete="name" className={`${field} h-14`} />
            <label htmlFor="contact-name" className={floatLabel}>Your name</label>
          </div>
          <div className="relative">
            <input id="contact-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="Your email" required autoComplete="email" className={`${field} h-14`} />
            <label htmlFor="contact-email" className={floatLabel}>Your email</label>
          </div>
        </div>
        <div className="relative">
          <textarea id="contact-message" name="message" value={form.message} onChange={handleChange} placeholder="Your message" rows={6} required className={`${field} resize-y min-h-40 leading-[1.65]`} />
          <label htmlFor="contact-message" className={floatLabel}>Your message</label>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
          <motion.button whileTap={{ scale: 0.97 }} type="submit" className="btn-primary w-full sm:w-auto">
            <Send className="size-4" aria-hidden="true" /> Send Message
          </motion.button>
          <p className="text-sm text-soft">Opens in your email app.</p>
        </div>

        <AnimatePresence>
          {sent && (
            <motion.p
              role="status"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex items-start gap-2 text-sm leading-relaxed text-brand"
            >
              <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              Your email app should have opened with the message. If it didn&apos;t, copy my address instead.
            </motion.p>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}
