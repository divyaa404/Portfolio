"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Globe, Video, Clock } from "lucide-react";

const stats = [
  {
    icon: CheckCircle2,
    value: "6+",
    label: "Projects Delivered",
    description: "Successfully shipped client work",
  },
  {
    icon: Globe,
    value: "4",
    label: "Websites Built",
    description: "Next.js & Tailwind apps",
  },
  {
    icon: Video,
    value: "18+",
    label: "Videos Edited",
    description: "Reels & commercial ads",
  },
  {
    icon: Clock,
    value: "100%",
    label: "On-Time Delivery",
    description: "Avg 5-day delivery turnaround",
  },
];

export default function Stats() {
  return (
    <section id="stats" className="relative py-20 bg-zinc-950/60 border-t border-b border-white/5 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/5 rounded-full filter blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-6 bg-zinc-900/20 border border-white/5 rounded-2xl backdrop-blur-sm"
              >
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl mb-4 text-accent">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight mb-2 text-glow">
                  {stat.value}
                </span>
                <span className="text-sm font-semibold text-zinc-100 mb-1">
                  {stat.label}
                </span>
                <span className="text-xs text-zinc-400 font-light">
                  {stat.description}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Pricing Subtitle Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center max-w-2xl mx-auto pt-6 border-t border-white/5"
        >
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed italic">
            "Pricing is flexible and scoped to your project — <a href="#contact" className="text-accent hover:underline font-semibold not-italic">get a free quote</a>."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
