"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Loader2, ArrowRight } from "lucide-react";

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
    setStatus({ type: "loading", message: "Sending your proposal request..." });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      // Safely parse response — avoids crash if server returns HTML error page
      const text = await response.text();
      let data: any = {};
      try {
        data = JSON.parse(text);
      } catch {
        // Server returned non-JSON (e.g. HTML error page)
        if (!response.ok) {
          setStatus({
            type: "error",
            message: "Server error. Please try again later.",
          });
          return;
        }
      }

      if (response.ok) {
        setStatus({
          type: "success",
          message: "Proposal request sent successfully! We will get back to you shortly.",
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
    <section id="contact" className="relative py-32 bg-[#090909] text-white overflow-hidden border-b border-white/5">
      {/* Background neon glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full filter blur-[180px] pointer-events-none z-0" />

      {/* Decorative curved orange vector path */}
      <svg
        className="absolute right-0 top-0 w-1/2 h-full text-accent opacity-5 pointer-events-none z-0 hidden lg:block"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M100,0 C75,25 60,35 0,100"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="4 4"
          fill="none"
        />
        <path
          d="M100,10 C80,45 65,55 0,100"
          stroke="currentColor"
          strokeWidth="0.25"
          fill="none"
        />
      </svg>

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            Get in touch
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-extrabold tracking-tight text-white leading-none max-w-3xl mx-auto">
            Let's Create Something <br />
            <span className="text-accent text-glow">Amazing Together.</span>
          </h2>
          <p className="text-muted-gray font-sans max-w-lg mx-auto text-sm md:text-base leading-relaxed font-light">
            Outline your scope in the details below. We review requests and respond with a tailored proposal in 24 hours.
          </p>
        </div>

        {/* Success/Error notifications */}
        <AnimatePresence>
          {status.type !== "idle" && status.type !== "loading" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`p-5 rounded-2xl flex items-start space-x-3.5 border ${status.type === "success"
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

        {/* Form Container */}
        <div className="rounded-[32px] p-8 md:p-12 relative z-10" style={{ background: 'rgba(13,13,13,0.85)', backdropFilter: 'blur(16px)', border: '1.5px solid rgba(255,122,0,0.55)', boxShadow: '0 0 40px rgba(255,122,0,0.08), inset 0 0 40px rgba(255,122,0,0.02)' }}>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  suppressHydrationWarning
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Shreya Sharma"
                  className="w-full rounded-2xl px-5 py-4 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none transition-all duration-300" style={{ background: '#121212', border: '1px solid rgba(255,122,0,0.35)' }}
                />
              </div>

              {/* Email */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  suppressHydrationWarning
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. Shreya@example.com"
                  className="w-full rounded-2xl px-5 py-4 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none transition-all duration-300" style={{ background: '#121212', border: '1px solid rgba(255,122,0,0.35)' }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Phone */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="phone" className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  suppressHydrationWarning
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +91 7550000000"
                  className="w-full rounded-2xl px-5 py-4 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none transition-all duration-300" style={{ background: '#121212', border: '1px solid rgba(255,122,0,0.35)' }}
                />
              </div>

              {/* Subject Dropdown */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="subject" className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                  Project Type
                </label>
                <div className="relative">
                  <select
                    id="subject"
                    name="subject"
                    suppressHydrationWarning
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full rounded-2xl px-5 py-4 text-sm text-zinc-100 focus:outline-none transition-all duration-300 appearance-none cursor-pointer" style={{ background: '#121212', border: '1px solid rgba(255,122,0,0.35)' }}
                  >
                    {subjects.map((sub) => (
                      <option key={sub} value={sub} className="bg-[#090909] text-zinc-100">
                        {sub}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-zinc-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Description Textarea */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="description" className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                Project Details
              </label>
              <textarea
                id="description"
                name="description"
                required
                suppressHydrationWarning
                rows={5}
                value={formData.description}
                onChange={handleChange}
                placeholder="Outline features, desired timeline parameters, reference inspirations..."
                className="w-full rounded-2xl px-5 py-4 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none transition-all duration-300 resize-none" style={{ background: '#121212', border: '1px solid rgba(255,122,0,0.35)' }}
              />
            </div>

            {/* Reference Link */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="referenceLink" className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                Reference / Inspiration Link <span className="text-zinc-600">(Optional)</span>
              </label>
              <input
                type="url"
                id="referenceLink"
                name="referenceLink"
                suppressHydrationWarning
                value={formData.referenceLink}
                onChange={handleChange}
                placeholder="e.g. design file, reference website, or video link"
                className="w-full rounded-2xl px-5 py-4 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none transition-all duration-300" style={{ background: '#121212', border: '1px solid rgba(255,122,0,0.35)' }}
              />
            </div>

            {/* Submit Button - Large Orange CTA with glow */}
            <div className="pt-4 relative group">
              {/* Soft glow behind button */}
              <div className="absolute inset-0 bg-accent rounded-full filter blur-md opacity-25 group-hover:opacity-40 transition-opacity duration-300" />

              <button
                type="submit"
                suppressHydrationWarning
                disabled={status.type === "loading"}
                className="relative w-full inline-flex justify-center items-center space-x-2 bg-accent hover:bg-accent-hover text-black font-bold uppercase tracking-widest text-xs py-5 rounded-full shadow-lg transition-all duration-300 disabled:opacity-55 disabled:cursor-not-allowed hover:scale-[1.01] cursor-pointer"
              >
                {status.type === "loading" ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Submitting proposal details...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Proposal Request</span>
                    <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
