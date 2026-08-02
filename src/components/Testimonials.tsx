"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "David Vance",
    role: "VP of Engineering, Veloce Shop",
    review: "The level of engineering and clean layout that TaskForge delivered was beyond standard. Our site speed went from sluggish to instant. An absolute 10/10 creative partner.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
  },
  {
    name: "Elena Rostova",
    role: "Head of Marketing, Neon Apparel",
    review: "Marcus Chen and the editing crew directed a visual campaign that instantly captured our brand identity. Our TikTok and Reels campaigns reached over 1.2M views in three weeks.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
  },
  {
    name: "Liam Thorne",
    role: "Founder, Aethera Agency",
    review: "Absolute professionals. TaskForge took our visual wireframes and turned them into a gorgeous, high-performance Next.js application. Their attention to detail was exceptional.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-32 bg-white text-black overflow-hidden border-b border-zinc-100">
      {/* Background decoration elements */}
      <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent/5 rounded-full filter blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Client Feedback
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-black leading-none">
              Client Reviews.
            </h2>
          </div>
          <p className="text-muted-gray max-w-md font-sans text-sm md:text-base leading-relaxed font-light">
            Read comments from our launch partners about how we've helped them scale content and speed up products.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-white border border-zinc-100 rounded-[24px] p-8 card-hover-light shadow-sm flex flex-col justify-between h-full"
            >
              <div className="space-y-6">
                {/* Stars and Quote */}
                <div className="flex justify-between items-center">
                  <div className="flex space-x-0.5">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                    ))}
                  </div>
                  <div className="text-accent/20 group-hover:text-accent transition-colors duration-300">
                    <Quote className="w-6 h-6 fill-current" />
                  </div>
                </div>

                {/* Review Copy */}
                <p className="text-muted-gray text-xs md:text-sm leading-relaxed font-light italic">
                  "{test.review}"
                </p>
              </div>

              {/* Client Info details */}
              <div className="flex items-center space-x-3.5 pt-6 border-t border-zinc-50 mt-8">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-10 h-10 rounded-full object-cover border border-zinc-100 shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-sm text-[#090909]">
                    {test.name}
                  </h4>
                  <p className="text-[10px] text-zinc-500 font-medium">
                    {test.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
