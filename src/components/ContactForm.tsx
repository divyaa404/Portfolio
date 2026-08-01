"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Website Project",
    description: "",
    referenceLink: "",
  });

  const [status, setStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message: string;
  }>({
    type: "idle",
    message: "",
  });

  const subjects = [
    "Website Project",
    "Video Editing",
    "Photo Editing",
    "Ads",
    "Other",
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "Sending your quote request..." });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: "success",
          message: "Quote request sent successfully! We will get back to you shortly.",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "Website Project",
          description: "",
          referenceLink: "",
        });
      } else {
        setStatus({
          type: "error",
          message: data.error || "Failed to submit request. Please try again.",
        });
      }
    } catch (err: any) {
      console.error(err);
      setStatus({
        type: "error",
        message: "Network error occurred. Please check your connection and try again.",
      });
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-zinc-950/80 border-b border-white/5 overflow-hidden">
      {/* Background neon blur */}
      <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full filter blur-[150px] pointer-events-none z-0" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Connect With Us</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
            Let's build something epic
          </h2>
          <p className="text-zinc-400 font-sans max-w-md mx-auto text-sm md:text-base">
            Tell us about your project. Fill in the form below to receive a direct quote and scheduling options from our team.
          </p>
        </div>

        {/* Success/Error floating panel */}
        <AnimatePresence>
          {status.type !== "idle" && status.type !== "loading" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`mb-8 p-4 rounded-xl flex items-start space-x-3 border ${
                status.type === "success"
                  ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                  : "bg-red-500/10 border-red-500/20 text-red-400"
              }`}
            >
              {status.type === "success" ? (
                <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              )}
              <div className="text-sm font-medium">{status.message}</div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Contact Form Box */}
        <div className="glass rounded-2xl p-8 md:p-12 glow-orange">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-zinc-300">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-zinc-300">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. john@example.com"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Phone */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest text-zinc-300">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +1 (555) 000-0000"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                />
              </div>

              {/* Subject Dropdown */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="subject" className="text-xs font-bold uppercase tracking-widest text-zinc-300">
                  Project Type
                </label>
                <div className="relative">
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-zinc-100 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all appearance-none cursor-pointer"
                  >
                    {subjects.map((sub) => (
                      <option key={sub} value={sub} className="bg-zinc-950 text-zinc-100">
                        {sub}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-zinc-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Description Textarea */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="description" className="text-xs font-bold uppercase tracking-widest text-zinc-300">
                Project Details
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={4}
                value={formData.description}
                onChange={handleChange}
                placeholder="Outline what needs to be built/edited, timeline parameters, or feature requirements..."
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none"
              />
            </div>

            {/* Reference Link */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="referenceLink" className="text-xs font-bold uppercase tracking-widest text-zinc-300">
                Reference / Inspiration Link <span className="text-zinc-500">(Optional)</span>
              </label>
              <input
                type="url"
                id="referenceLink"
                name="referenceLink"
                value={formData.referenceLink}
                onChange={handleChange}
                placeholder="e.g. website link, design file, or reference video"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status.type === "loading"}
              className="w-full inline-flex justify-center items-center space-x-2 bg-accent hover:bg-accent-hover text-black font-bold py-4 rounded-xl shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed glow-orange"
            >
              {status.type === "loading" ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Submitting request...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Quote Request</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
