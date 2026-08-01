"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Play, Image as ImageIcon } from "lucide-react";
import initialProjects from "@/data/projects.json";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Web", "Video", "Photo"];

  const filteredProjects = activeFilter === "All"
    ? initialProjects
    : initialProjects.filter(p => p.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <section id="projects" className="relative py-24 bg-zinc-950 border-b border-white/5">
      {/* Glow effect */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 w-72 h-72 bg-accent/5 rounded-full filter blur-[100px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Our Work</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
            Shaping digital products & content
          </h2>
          <p className="text-zinc-400 font-sans max-w-md mx-auto text-sm md:text-base">
            Browse our latest projects including custom full-stack web applications, viral video reels, and editorial photograph retouches.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                activeFilter === cat
                  ? "bg-accent border-accent text-black font-bold shadow-lg shadow-accent/20"
                  : "bg-white/5 border-white/10 text-zinc-400 hover:text-zinc-100 hover:border-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="group relative bg-zinc-900/40 border border-white/5 rounded-2xl overflow-hidden glass-hover flex flex-col h-full"
              >
                {/* Image Container with Actions overlay */}
                <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Dark overlay & Action Trigger on Hover */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-accent text-black flex items-center justify-center font-semibold shadow-lg hover:scale-110 transition-transform duration-200"
                    >
                      {project.category === "Video" ? (
                        <Play className="w-5 h-5 fill-black ml-0.5" />
                      ) : project.category === "Photo" ? (
                        <ImageIcon className="w-5 h-5" />
                      ) : (
                        <ExternalLink className="w-5 h-5" />
                      )}
                    </a>
                  </div>

                  {/* Category Pill Tag */}
                  <span className="absolute top-4 left-4 bg-zinc-950/80 backdrop-blur-md text-zinc-300 border border-white/10 text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded">
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div className="space-y-2">
                    <h3 className="text-xl font-display font-semibold text-white group-hover:text-accent transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom Link indicator */}
                  <div className="pt-6 border-t border-white/5 mt-6 flex items-center justify-between text-xs font-semibold text-zinc-400 group-hover:text-accent transition-colors duration-200">
                    <span className="uppercase tracking-wider">
                      {project.category === "Video" ? "Watch Video" : project.category === "Photo" ? "View Image" : "Visit Project"}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
