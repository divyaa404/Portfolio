"use client";

import { motion } from "framer-motion";
import { Lightbulb, Clock, Heart, Award, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Lightbulb,
    title: "Creative Ideas",
    description: "Distinct concepts tailored for brand impact.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "Strict milestones with rapid execution.",
  },
  {
    icon: Heart,
    title: "Client Satisfaction",
    description: "Collaborative workflow focused on feedback.",
  },
  {
    icon: Award,
    title: "Quality Work",
    description: "Clean code structure and cinema-grade visual outputs.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-32 bg-charcoal text-white overflow-hidden border-t border-b border-white/5">
      {/* Background visual accents */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full filter blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-10 w-[300px] h-[300px] bg-orange-950/10 rounded-full filter blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Column: Branding and Features */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Our Agency
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-white leading-tight">
              We Craft Digital <br />
              <span className="text-zinc-500">Experiences That Matter.</span>
            </h2>
          </div>

          <p className="text-muted-gray text-sm md:text-base leading-relaxed font-light max-w-2xl">
            At TaskForge, we don't believe in standard layouts or cookie-cutter solutions. We construct custom digital interfaces, write efficient scripts, and direct cinematic media assets to establish your brand's presence at the peak of your industry. Our focus is absolute visual excellence and technical perfection.
          </p>

          {/* Feature List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="flex items-start space-x-3.5 group">
                  <div className="mt-1 flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-accent group-hover:bg-accent group-hover:text-black transition-all duration-300">
                    <Icon className="w-4 h-4 stroke-[2]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-1">
                      {feat.title}
                    </h4>
                    <p className="text-xs text-muted-gray leading-normal font-light">
                      {feat.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="pt-6">
            <a
              href="#contact"
              className="group inline-flex items-center space-x-2 bg-transparent hover:bg-white/5 text-white font-bold uppercase tracking-widest text-xs px-8 py-4.5 rounded-full border border-white/15 transition-all duration-300"
            >
              <span>Meet The Builders</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Image & Floating Dots */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          {/* Dot matrix grid decoration */}
          <div className="absolute -bottom-6 -left-6 w-28 h-28 opacity-15 pointer-events-none z-0 hidden sm:block">
            <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
              <pattern id="dots" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="2" fill="#FF7A00" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#dots)" />
            </svg>
          </div>

          {/* Floating Orange Accent Dots */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 w-8 h-8 rounded-full bg-accent/20 border border-accent/40 backdrop-blur-sm z-0"
          />
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-10 right-[-20px] w-4 h-4 rounded-full bg-accent z-20 shadow-lg shadow-accent/50"
          />

          {/* Main Visual Image container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10 w-full aspect-[4/5] max-w-[380px] rounded-[32px] overflow-hidden border border-white/10 shadow-2xl bg-zinc-900 glow-orange"
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
              alt="Creative collaborative team at work"
              className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:scale-[1.03] transition-all duration-700"
            />
            {/* Dark inner shadow */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
