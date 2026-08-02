"use client";

import { motion } from "framer-motion";
import { Search, Map, Layers, Terminal, Sparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    description: "Align on target objectives, requirements, project assets, aesthetic direction, and milestones.",
  },
  {
    number: "02",
    icon: Map,
    title: "Plan",
    description: "Scope visual architectures, wireframes, code frameworks, and edit checklists.",
  },
  {
    number: "03",
    icon: Layers,
    title: "Design",
    description: "Rebuild visual guides, construct Awwwards-level design layouts, and color grade assets.",
  },
  {
    number: "04",
    icon: Terminal,
    title: "Develop",
    description: "Engineer premium Next.js full-stack systems and execute pixel-perfect content editing.",
  },
  {
    number: "05",
    icon: Sparkles,
    title: "Deliver",
    description: "Perform visual audits, test pages on mobile, optimize speed parameters, and launch.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-32 bg-white text-black overflow-hidden border-b border-zinc-100">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full filter blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            Workflow Logic
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-black leading-none">
            Our Blueprint.
          </h2>
          <p className="text-muted-gray font-sans max-w-md mx-auto text-sm md:text-base leading-relaxed font-light">
            No bureaucratic delays or endless cycles. Just a highly transparent, linear process towards production files.
          </p>
        </div>

        {/* Timeline Steps */}
        <div className="relative">
          {/* Horizontal connecting line for Desktop (lg and up) */}
          <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-[1px] border-t border-dashed border-zinc-200 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="flex flex-col items-center text-center group cursor-default"
                >
                  {/* Circle Icon Badge */}
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-full bg-white border border-zinc-200 text-zinc-800 flex items-center justify-center shadow-sm relative z-10 transition-all duration-500 group-hover:scale-110 group-hover:border-accent group-hover:text-accent group-hover:shadow-md group-hover:shadow-accent/5">
                      <Icon className="w-5 h-5 stroke-[1.5] transition-transform duration-500 group-hover:rotate-12" />
                    </div>

                    {/* Step Number circular tag overlay */}
                    <span className="absolute -top-1 -right-1 bg-accent text-black font-display font-bold text-[9px] w-6 h-6 rounded-full flex items-center justify-center shadow-md">
                      {step.number}
                    </span>
                  </div>

                  {/* Step Title */}
                  <h3 className="text-lg font-display font-bold text-black mb-2 transition-colors duration-300 group-hover:text-accent">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-muted-gray text-xs leading-relaxed max-w-[190px] font-light">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
