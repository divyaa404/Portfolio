"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import initialTeam from "@/data/team.json";

// Custom SVG Icons because lucide-react brand icons are not available in v1.x
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
  </svg>
);

// Dynamic mapping of team descriptions and socials for premium look
const teamExtra: { [key: string]: { bio: string; socials: { icon: any; url: string }[] } } = {
  "1": {
    bio: "Ex-software architect building robust user platforms.",
    socials: [
      { icon: LinkedInIcon, url: "https://linkedin.com" },
      { icon: TwitterIcon, url: "https://twitter.com" },
      { icon: InstagramIcon, url: "https://instagram.com" },
    ],
  },
  "2": {
    bio: "Award-winning commercial director shaping cinematic brands.",
    socials: [
      { icon: LinkedInIcon, url: "https://linkedin.com" },
      { icon: InstagramIcon, url: "https://instagram.com" },
    ],
  },
  "3": {
    bio: "High-end visual retoucher editing editorial lookbooks.",
    socials: [
      { icon: LinkedInIcon, url: "https://linkedin.com" },
      { icon: InstagramIcon, url: "https://instagram.com" },
    ],
  },
};

export default function Team() {
  return (
    <section id="team" className="relative py-32 bg-[#090909] text-white overflow-hidden border-b border-white/5">
      {/* Background visual flourishes */}
      <div className="absolute top-1/2 right-0 translate-x-1/2 w-80 h-80 bg-accent/5 rounded-full filter blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Creative Minds
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-white leading-none">
              Meet The Team.
            </h2>
          </div>
          <p className="text-muted-gray max-w-md font-sans text-sm md:text-base leading-relaxed font-light">
            We are a highly integrated team of developers, editors, and directors committed to engineering beautiful products.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {initialTeam.map((member, index) => {
            const extra = teamExtra[member.id] || { bio: "", socials: [] };
            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-[#121212]/80 border border-white/5 rounded-[24px] overflow-hidden card-hover-dark shadow-sm flex flex-col h-full hover:border-accent/40"
              >
                {/* Portrait Image container */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-950">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />

                  {/* Dark overlay showing socials on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <div className="flex space-x-3">
                      {extra.socials.map((soc, idx) => {
                        const Icon = soc.icon;
                        return (
                          <motion.a
                            key={idx}
                            href={soc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: idx * 0.05 }}
                            className="w-9 h-9 rounded-full bg-white/10 hover:bg-accent text-white hover:text-black flex items-center justify-center backdrop-blur-sm border border-white/10 transition-colors duration-250"
                          >
                            <Icon className="w-4.5 h-4.5" />
                          </motion.a>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Identity & Bio */}
                <div className="p-6 space-y-2 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-display font-bold text-white">
                        {member.name}
                      </h3>
                      <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
                        {member.role.split(" & ").pop()}
                      </span>
                    </div>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1 mb-3">
                      {member.role}
                    </p>
                    <p className="text-xs text-muted-gray leading-relaxed font-light">
                      {extra.bio}
                    </p>
                  </div>
                  
                  {/* Subtle decorative quote */}
                  <p className="text-[11px] text-zinc-400 italic pt-3 border-t border-white/5 mt-4 leading-normal">
                    "{member.specialty}"
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
