"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, CheckCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/15 rounded-full filter blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-1/3 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-orange-600/10 rounded-full filter blur-[120px] pointer-events-none z-0" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left: Taglines & Actions */}
        <div className="lg:col-span-7 flex flex-col text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Open for Projects — Fast Turnaround
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-white leading-tight"
          >
            We build & edit — <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-amber-500 text-glow">
              websites, reels, ads.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-400 max-w-xl font-sans font-light"
          >
            High-performance full-stack web development and high-engagement video/photo editing tailored for businesses and creators. Affordable, professional, and delivered fast.
          </motion.p>

          {/* Quick value propositions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-4 pt-2 max-w-md"
          >
            <div className="flex items-center space-x-2 text-sm text-zinc-300">
              <CheckCircle className="w-4 h-4 text-accent" />
              <span>Full-Stack Development</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-zinc-300">
              <CheckCircle className="w-4 h-4 text-accent" />
              <span>Cinematic Reels & Ads</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-zinc-300">
              <CheckCircle className="w-4 h-4 text-accent" />
              <span>Pro Retouching & Design</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-zinc-300">
              <CheckCircle className="w-4 h-4 text-accent" />
              <span>Flexible Budget-Friendly</span>
            </div>
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4"
          >
            <a
              href="#contact"
              className="inline-flex justify-center items-center space-x-2 bg-accent hover:bg-accent-hover text-black font-bold px-8 py-4 rounded-xl transition-all duration-200 glow-orange text-center"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#projects"
              className="inline-flex justify-center items-center space-x-2 bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl border border-white/10 transition-colors text-center"
            >
              <span>View Portfolio</span>
            </a>
          </motion.div>
        </div>

        {/* Right: Immersive Mockup with Loop Video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative glass rounded-2xl overflow-hidden shadow-2xl p-2 glow-orange">
            {/* Top Bar decoration */}
            <div className="flex justify-between items-center px-4 py-2 border-b border-white/5 bg-black/45">
              <div className="flex space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
              <div className="text-[10px] text-zinc-500 font-mono tracking-wider uppercase">
                showcase.mp4
              </div>
            </div>

            {/* Video container */}
            <div className="relative aspect-video w-full bg-black flex items-center justify-center group overflow-hidden">
              {/* Loop stock video */}
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
              >
                <source
                  src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-and-numbers-31919-large.mp4"
                  type="video/mp4"
                />
                {/* Fallback image */}
                <img
                  src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80"
                  alt="Creative Design Showcase"
                  className="w-full h-full object-cover"
                />
              </video>

              {/* Overlay graphics */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
              
              {/* Play Badge */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-accent/20 border border-accent/40 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-6 h-6 text-accent fill-accent ml-0.5" />
                </div>
              </div>

              {/* Floating tags */}
              <div className="absolute bottom-4 left-4 flex space-x-2">
                <span className="text-[10px] font-semibold bg-accent text-black px-2 py-0.5 rounded uppercase">
                  Reel Edit
                </span>
                <span className="text-[10px] font-semibold bg-black/60 text-white px-2 py-0.5 rounded uppercase border border-white/10">
                  Color Graded
                </span>
              </div>
            </div>
          </div>

          {/* Abstract floating card decoration */}
          <div className="absolute -bottom-6 -left-6 glass px-5 py-4 rounded-xl shadow-xl hidden sm:flex items-center space-x-3 border border-white/10 animate-bounce" style={{ animationDuration: '6s' }}>
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-mono font-bold border border-emerald-500/20 text-xs">
              &lt;/&gt;
            </div>
            <div>
              <div className="text-xs font-semibold text-white">Next.js Web App</div>
              <div className="text-[10px] text-emerald-400 font-mono">Status: Live & Fast</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
