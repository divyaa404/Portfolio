"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Play, Eye } from "lucide-react";
import initialProjects from "@/data/projects.json";

// Mapping custom services list to projects for premium portfolio presentation
const servicesMap: { [key: string]: string[] } = {
  "1": ["Next.js", "Tailwind CSS", "Framer Motion"],
  "2": ["After Effects", "Cinematic Cut", "Sound Design"],
  "3": ["Photoshop", "Color Grading", "Lighting Retouch"],
  "4": ["React", "Shopify API", "Tailwind CSS"],
  "5": ["Premiere Pro", "DaVinci Resolve", "Sound FX"],
  "6": ["High-End Retouching", "Studio Edit", "Lightroom"],
};

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Web", "Video", "Photo"];

  const filteredProjects = activeFilter === "All"
    ? initialProjects
    : initialProjects.filter(p => p.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <section id="work" className="relative py-32 bg-[#090909] text-white overflow-hidden border-b border-white/5">
      {/* Background visual flourishes */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 w-80 h-80 bg-accent/5 rounded-full filter blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/3 right-1/4 translate-x-1/2 w-96 h-96 bg-orange-950/10 rounded-full filter blur-[150px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Featured Work
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-white leading-none">
              Crafted Projects.
            </h2>
          </div>
          <div>
            <a
              href="#contact"
              className="group inline-flex items-center space-x-2 bg-transparent hover:bg-white text-white hover:text-black font-bold uppercase tracking-widest text-xs px-6 py-3.5 rounded-full border border-white/10 hover:border-white transition-all duration-300"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-12 border-b border-white/5 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              suppressHydrationWarning
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeFilter === cat
                  ? "bg-white text-black shadow-md shadow-white/5"
                  : "bg-white/5 border border-white/10 text-muted-gray hover:text-white hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Responsive Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const servicesUsed = servicesMap[project.id] || ["Digital Art"];
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                  key={project.id}
                  className="group relative bg-[#121212]/80 border border-white/5 rounded-[24px] overflow-hidden card-hover-dark shadow-sm flex flex-col h-full"
                >
                  {/* Image Area with Zoom & Hover Actions */}
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Mask overlay on hover */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-full bg-accent text-black flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 hover:bg-white hover:text-black"
                      >
                        {project.category === "Video" ? (
                          <Play className="w-5 h-5 fill-black ml-0.5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </a>
                    </div>

                    {/* Category Label Overlay */}
                    <span className="absolute top-4 left-4 bg-black/80 backdrop-blur-md text-white border border-white/10 text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full shadow-sm">
                      {project.category}
                    </span>
                  </div>

                  {/* Text Details Area */}
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-display font-bold text-white group-hover:text-accent transition-colors duration-250 leading-snug">
                          {project.title}
                        </h3>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white opacity-0 group-hover:opacity-100 hover:text-accent transition-all duration-300"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                      <p className="text-muted-gray text-xs leading-relaxed font-light">
                        {project.description}
                      </p>
                    </div>

                    {/* Services Tags */}
                    <div className="pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
                      {servicesUsed.map((svc) => (
                        <span
                          key={svc}
                          className="text-[9px] font-semibold text-zinc-400 bg-white/5 px-2 py-0.5 rounded-full border border-white/5"
                        >
                          {svc}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
