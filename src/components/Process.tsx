"use client";

import { motion } from "framer-motion";
import { MessageSquareCode, Palette, ClipboardCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquareCode,
    title: "1. The Brief",
    description: "Align on target objectives, requirements, project assets, aesthetic direction, and milestones.",
  },
  {
    number: "02",
    icon: Palette,
    title: "2. Build & Edit",
    description: "Our team develops full-stack apps or edits videos/photos directly. Speed with absolute precision.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "3. Deliver",
    description: "We review, polish details, ship to staging for approval, and launch production files instantly.",
  },
];

export default function Process() {
  return (
    <section className="relative py-24 bg-zinc-950 border-b border-white/5 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 w-80 h-80 bg-orange-600/5 rounded-full filter blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">How We Work</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
            A simple, streamlined process
          </h2>
          <p className="text-zinc-400 font-sans max-w-md mx-auto text-sm md:text-base">
            No endless meetings, no bureaucratic friction. Just pure action and rapid delivery.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[48px] left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-accent/20 via-orange-500/40 to-accent/20 z-0" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="flex flex-col items-center lg:items-start text-center lg:text-left relative z-10 group"
              >
                {/* Number Badge with Icon */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-white/10 group-hover:border-accent/40 flex items-center justify-center text-zinc-300 group-hover:text-accent transition-all duration-300 shadow-xl">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="absolute -top-3.5 -right-3.5 bg-accent text-black font-display font-bold text-[10px] w-6 h-6 rounded-full flex items-center justify-center border-4 border-zinc-950">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-display font-bold text-zinc-100 mb-3 group-hover:text-accent transition-colors duration-200">
                  {step.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
