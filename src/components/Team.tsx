"use client";

import { motion } from "framer-motion";
import initialTeam from "@/data/team.json";

export default function Team() {
  return (
    <section id="team" className="relative py-24 bg-zinc-950 border-b border-white/5 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-80 h-80 bg-accent/5 rounded-full filter blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">Who We Are</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
              Meet our small <br />
              <span className="text-zinc-500">creative unit.</span>
            </h2>
          </div>
          <p className="text-zinc-400 max-w-md font-sans text-sm md:text-base">
            We are a compact, fast-paced team of full-stack engineers and creative editors who work closely together to build experiences.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {initialTeam.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-zinc-900/40 border border-white/5 rounded-2xl overflow-hidden glass-hover flex flex-col items-center p-6 text-center"
            >
              {/* Profile Image with subtle accent ring */}
              <div className="relative w-32 h-32 rounded-full p-1 border border-white/10 group-hover:border-accent/40 transition-colors duration-300 mb-6 overflow-hidden">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
              </div>

              {/* Identity */}
              <h3 className="text-xl font-display font-semibold text-white mb-1 group-hover:text-accent transition-colors duration-200">
                {member.name}
              </h3>
              <p className="text-xs font-semibold text-zinc-300 uppercase tracking-widest mb-4">
                {member.role}
              </p>
              
              {/* Specialty */}
              <p className="text-zinc-400 text-sm font-light italic leading-relaxed">
                "{member.specialty}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
