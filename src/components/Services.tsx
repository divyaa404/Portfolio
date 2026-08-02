"use client";

import { motion } from "framer-motion";
import { Code2, Layout, Sparkles, Palette, Video, PenTool, BookOpen, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description: "High-performance full-stack web applications. Built using Next.js, React, and Tailwind CSS. Fully responsive, SEO-optimized, and lightning fast.",
  },
  {
    icon: Layout,
    title: "UI/UX Design",
    description: "Immersive digital interfaces crafted with detailed precision. We design user journeys, high-fidelity prototypes, and sleek modern layouts.",
  },
  {
    icon: Sparkles,
    title: "Brand Identity",
    description: "Cohesive brand identities that resonate with premium luxury. We construct visual stories, design guidelines, unique logos, and color architectures.",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    description: "Stunning visual assets, digital branding collateral, and custom vector assets crafted to elevate your business presentation.",
  },
  {
    icon: Video,
    title: "Video Editing",
    description: "Cinematic, high-impact video edits optimized for social reels, promotional campaigns, and advertisements. Sound design and color grading included.",
  },
  {
    icon: PenTool,
    title: "Copywriting",
    description: "Persuasive, conversion-driven copy for websites, newsletters, and marketing materials that speaks your brand's unique language.",
  },
  {
    icon: BookOpen,
    title: "Documentation",
    description: "Clear, detailed, and structure-driven developer guides, API documentations, and manuals ensuring knowledge transfer is clean and seamless.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-32 bg-white text-[#090909] overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full filter blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-0 right-0 translate-x-1/3 w-80 h-80 bg-orange-200/20 rounded-full filter blur-[100px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Core Capabilities
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-black leading-none">
              Services We <span className="text-zinc-400">Perfect.</span>
            </h2>
          </div>
          <p className="text-muted-gray max-w-md font-sans text-sm md:text-base leading-relaxed">
            We are built to execute from design system formulation to live production and high-impact marketing assets. Everything you need, streamlined.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative bg-white border border-zinc-100 rounded-[24px] p-8 card-hover-light shadow-sm flex flex-col justify-between"
              >
                <div>
                  {/* Service Icon */}
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-zinc-50 border border-zinc-100 mb-8 text-[#090909] group-hover:bg-accent/10 group-hover:border-accent/20 group-hover:text-accent transition-all duration-500">
                    <Icon className="w-6 h-6 stroke-[1.5] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-display font-bold text-black mb-3">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-gray text-xs md:text-sm leading-relaxed mb-6 font-light">
                    {service.description}
                  </p>
                </div>

                {/* Arrow indicator */}
                <div className="inline-flex items-center space-x-1 text-xs font-bold uppercase tracking-widest text-[#090909] group-hover:text-accent transition-colors duration-300 pt-2 border-t border-zinc-50 mt-4">
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-20 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center space-x-2 bg-[#090909] hover:bg-accent text-white hover:text-black font-bold uppercase tracking-widest text-xs px-8 py-4.5 rounded-full transition-all duration-300 shadow-xl shadow-black/10 hover:shadow-accent/20 hover:scale-[1.02]"
            >
              <span>Discuss Your Scope</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
