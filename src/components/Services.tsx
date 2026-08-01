"use client";

import { motion } from "framer-motion";
import { Laptop, Video, Camera, Sparkles, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Laptop,
    title: "Website Development",
    description: "High-performance full-stack web applications. Built using Next.js, React, and Tailwind CSS. Fully responsive, SEO-optimized, and lightning fast.",
    features: ["Next.js App Router", "Tailwind & Responsive UI", "SEO & Performance-First", "Vercel Serverless Hosting"],
    gradient: "from-blue-500/20 to-cyan-500/5",
    accent: "text-cyan-400 border-cyan-500/20",
  },
  {
    icon: Video,
    title: "Video Editing",
    description: "High-impact short-form video editing for Reels, TikTok, YouTube Shorts, and brand promotions. Custom motion graphics, subtitles, and sound design.",
    features: ["9:16 Short-Form Clips", "Kinetic Subtitles & FX", "Professional Sound Design", "Color Grading & Balancing"],
    gradient: "from-orange-500/20 to-amber-500/5",
    accent: "text-orange-400 border-orange-500/20",
  },
  {
    icon: Camera,
    title: "Photo Editing",
    description: "Editorial-grade photo retouching, color correction, and image manipulation. Perfect for brand lookbooks, catalog shots, and social campaigns.",
    features: ["High-End Retouching", "Precise Color Correction", "Background Removal/FX", "Commercial Lighting Styling"],
    gradient: "from-pink-500/20 to-rose-500/5",
    accent: "text-pink-400 border-pink-500/20",
  },
  {
    icon: Sparkles,
    title: "Ads & Social Creative",
    description: "Scroll-stopping social media ad campaigns and marketing collateral. Engineered to grab attention, build engagement, and drive high conversions.",
    features: ["Meta / TikTok Ad Creative", "High-Converting Design", "Dynamic Copy Integration", "A/B Test Ready Formats"],
    gradient: "from-emerald-500/20 to-teal-500/5",
    accent: "text-emerald-400 border-emerald-500/20",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 bg-zinc-950 overflow-hidden border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent/5 rounded-full filter blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">What We Do</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
              Tailored services, <br />
              <span className="text-zinc-500">done right.</span>
            </h2>
          </div>
          <p className="text-zinc-400 max-w-md font-sans">
            We handle everything from initial code to final edit, enabling you to launch websites and scale content without managing multiple agencies.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative group rounded-2xl p-8 bg-zinc-900/40 border border-white/5 overflow-hidden transition-all duration-300 hover:border-accent/30 glow-orange`}
              >
                {/* Accent Corner Gradient */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.gradient} rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

                {/* Service Icon */}
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white/5 border border-white/10 mb-6 text-zinc-100 group-hover:border-accent/40 group-hover:text-accent transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Service Content */}
                <h3 className="text-2xl font-display font-semibold text-white mb-3 group-hover:text-accent transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Service Features */}
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2 mb-8">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center space-x-2 text-xs text-zinc-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Action Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center space-x-2 text-xs font-bold text-accent uppercase tracking-wider hover:text-white transition-colors duration-200"
                >
                  <span>Request quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
