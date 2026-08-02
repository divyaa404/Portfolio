"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function Hero() {
  const logos = [
    { name: "Tesla", icon: "TESLA" },
    { name: "Stripe", icon: "STRIPE" },
    { name: "Vercel", icon: "VERCEL" },
    { name: "Apple", icon: "APPLE" },
    { name: "Shopify", icon: "SHOPIFY" },
    { name: "Figma", icon: "FIGMA" }
  ];

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between pt-32 pb-16 overflow-hidden bg-[#090909] wave-bg">
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full filter blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/3 right-1/4 translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] bg-orange-600/5 rounded-full filter blur-[150px] pointer-events-none z-0" />

      {/* Main Grid Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10 w-full flex-grow my-auto">
        {/* Left Side: Copywriting and CTA */}
        <div className="lg:col-span-6 flex flex-col space-y-8 text-left">
          {/* Small Orange Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 bg-accent/10 border border-accent/25 px-4 py-1.5 rounded-full w-fit"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-accent">
              Awwwards Nominated Creative Agency
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.05]"
          >
            We Build Brands <br />
            That <span className="text-accent text-glow">Stand Out</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-muted-gray max-w-xl font-light leading-relaxed"
          >
            We design, engineer, and scale luxury digital products for companies who value high aesthetics, flawless performance, and innovation. We bridge the gap between imagination and execution.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex justify-center items-center space-x-2 bg-accent hover:bg-accent-hover text-black font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-full transition-all duration-300 shadow-lg shadow-accent/10 hover:shadow-accent/25 hover:scale-[1.02]"
            >
              <span>Start A Project</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#work"
              className="inline-flex justify-center items-center space-x-2 bg-transparent hover:bg-white/5 text-white font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-full border border-white/10 transition-colors"
            >
              <span>Explore Portfolio</span>
            </a>
          </motion.div>

          {/* Team Avatars & Projects */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center space-x-4 pt-4 border-t border-white/5 max-w-sm"
          >
            <div className="flex -space-x-3">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80"
                alt="Team member"
                className="w-9 h-9 rounded-full border-2 border-[#090909] object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80"
                alt="Team member"
                className="w-9 h-9 rounded-full border-2 border-[#090909] object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80"
                alt="Team member"
                className="w-9 h-9 rounded-full border-2 border-[#090909] object-cover"
              />
            </div>
            <div className="text-xs">
              <div className="font-bold text-white">7+ Creative Directors</div>
              <div className="text-muted-gray">Over 30+ projects completed globally</div>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Floating Laptop Mockup & Cards */}
        <div className="lg:col-span-6 relative flex justify-center items-center h-[450px]">
          {/* Laptop Mockup Wrapper with float motion */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-[460px] relative z-10"
          >
            {/* Screen Bezel */}
            <div className="rounded-t-2xl border-[6px] border-[#222] bg-[#090909] aspect-video w-full relative overflow-hidden shadow-2xl shadow-black/80">
              {/* Dashboard Content */}
              <div className="absolute inset-0 flex flex-col text-[10px] text-zinc-400 font-sans">
                {/* Dashboard Header */}
                <div className="h-7 border-b border-white/5 bg-zinc-950/80 px-3 flex items-center justify-between">
                  <div className="flex space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500/80" />
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/80" />
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500/80" />
                  </div>
                  <div className="text-[9px] font-mono text-zinc-500">NEXUS.STUDIO/DASHBOARD</div>
                  <div className="w-3 h-3 rounded bg-zinc-800" />
                </div>
                {/* Main Inside Layout */}
                <div className="flex-1 flex bg-[#0c0c0c]">
                  {/* Left Sidebar */}
                  <div className="w-1/4 border-r border-white/5 p-2 space-y-1.5 bg-zinc-950/20">
                    <div className="h-2 bg-accent/20 rounded w-3/4" />
                    <div className="h-1.5 bg-zinc-900 rounded w-5/6" />
                    <div className="h-1.5 bg-zinc-900 rounded w-1/2" />
                    <div className="h-1.5 bg-zinc-900 rounded w-2/3" />
                  </div>
                  {/* Right Dashboard panel */}
                  <div className="flex-1 p-3 space-y-2.5 overflow-hidden">
                    <div className="flex justify-between items-center">
                      <div className="h-2.5 bg-white/10 rounded w-1/3" />
                      <div className="h-2 bg-accent rounded-full w-4" />
                    </div>
                    {/* Tiny visual charts */}
                    <div className="grid grid-cols-3 gap-1.5">
                      <div className="h-10 bg-zinc-900/60 rounded border border-white/5 p-1 flex flex-col justify-between">
                        <span className="text-[6px] text-zinc-600 font-mono">SALES</span>
                        <span className="font-bold text-[8px] text-white">$12.4K</span>
                      </div>
                      <div className="h-10 bg-zinc-900/60 rounded border border-white/5 p-1 flex flex-col justify-between">
                        <span className="text-[6px] text-zinc-600 font-mono">VISITS</span>
                        <span className="font-bold text-[8px] text-accent">88K</span>
                      </div>
                      <div className="h-10 bg-zinc-900/60 rounded border border-white/5 p-1 flex flex-col justify-between">
                        <span className="text-[6px] text-zinc-600 font-mono">BOUNCE</span>
                        <span className="font-bold text-[8px] text-white">12.5%</span>
                      </div>
                    </div>
                    {/* Chart visual representation */}
                    <div className="h-12 bg-zinc-900/30 rounded border border-white/5 p-2 flex items-end justify-between relative overflow-hidden">
                      <div className="absolute top-1 left-2 text-[6px] text-zinc-500 uppercase tracking-widest font-mono">Analytics Graph</div>
                      <div className="w-[10%] h-3 bg-zinc-800 rounded-t" />
                      <div className="w-[10%] h-6 bg-zinc-800 rounded-t" />
                      <div className="w-[10%] h-4 bg-zinc-800 rounded-t" />
                      <div className="w-[10%] h-8 bg-zinc-800 rounded-t" />
                      <div className="w-[10%] h-[12px] bg-accent/80 rounded-t" />
                      <div className="w-[10%] h-7 bg-zinc-800 rounded-t" />
                      <div className="w-[10%] h-9 bg-zinc-800 rounded-t" />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Dark Overlay & Central Floating Play Button */}
              <div className="absolute inset-0 bg-black/35 flex items-center justify-center group cursor-pointer">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-full bg-accent text-black flex items-center justify-center shadow-lg shadow-accent/25 hover:bg-white transition-colors duration-300"
                >
                  <Play className="w-5 h-5 fill-black ml-0.5" />
                </motion.div>
              </div>
            </div>
            {/* Laptop Base */}
            <div className="bg-[#2a2a2a] h-2 w-[108%] -ml-[4%] rounded-b-xl relative shadow-xl shadow-black/80 border-t border-white/10">
              {/* Notch */}
              <div className="w-12 h-[3px] bg-[#121212] mx-auto rounded-b" />
            </div>
          </motion.div>

          {/* Floating Mobile UI card */}
          <motion.div
            animate={{ y: [-15, 10, -15] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-0 top-10 w-28 h-[190px] glass rounded-2xl p-2 border border-white/10 shadow-2xl z-20 hidden sm:flex flex-col justify-between"
          >
            {/* Phone Screen Elements */}
            <div className="flex justify-between items-center text-[7px] text-zinc-500 font-mono">
              <span>9:41</span>
              <div className="w-8 h-2 rounded-full bg-black/40 border border-white/5 flex items-center justify-center"><div className="w-4 h-0.5 bg-zinc-600 rounded" /></div>
              <div className="w-2.5 h-1.5 bg-zinc-700 rounded-sm" />
            </div>
            {/* Phone Body mockup info */}
            <div className="my-auto space-y-1.5 text-center">
              <div className="w-7 h-7 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
              </div>
              <div className="text-[8px] font-bold text-white">App Configured</div>
              <div className="text-[6px] text-muted-gray leading-normal">Fast, light and fully optimized staging.</div>
            </div>
            <div className="h-5 bg-accent hover:bg-accent-hover text-black font-extrabold text-[7px] tracking-widest uppercase rounded-lg flex items-center justify-center cursor-pointer">
              Deploy
            </div>
          </motion.div>

          {/* Floating Glass Dashboard Notification Card */}
          <motion.div
            animate={{ y: [12, -12, 12] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-4 bottom-14 glass px-4 py-3.5 rounded-xl border border-white/10 shadow-2xl z-20 hidden sm:flex items-center space-x-3"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-[10px] font-mono">
              Lighthouse
            </div>
            <div>
              <div className="text-[10px] font-bold text-white">Performance Score</div>
              <div className="text-[8px] text-emerald-400 font-mono">Rank: 100% Mobile Optimized</div>
            </div>
          </motion.div>

          {/* Background Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-accent/10 rounded-full filter blur-3xl pointer-events-none z-0" />
        </div>
      </div>

      {/* Bottom: Trusted By Monochrome Partner Logos */}
      <div className="w-full border-t border-white/5 pt-12 mt-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-gray">
            Trusted by forward-thinking companies worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 md:gap-x-20 opacity-30 grayscale contrast-200">
            {logos.map((logo) => (
              <span
                key={logo.name}
                className="text-sm md:text-base font-display font-extrabold tracking-widest text-white hover:opacity-100 hover:text-accent transition-all duration-300"
              >
                {logo.icon}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
