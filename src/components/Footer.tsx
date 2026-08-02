"use client";

import { Mail, Phone, MapPin } from "lucide-react";

// Premium outline brand icons
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: InstagramIcon, href: "https://instagram.com", name: "Instagram" },
    { icon: LinkedInIcon, href: "https://linkedin.com", name: "LinkedIn" },
  ];

  const quickLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Work", href: "#work" },
    { name: "Team", href: "#team" },
    { name: "Process", href: "#process" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  const serviceLinks = [
    { name: "Web Development", href: "#services" },
    { name: "UI/UX Design", href: "#services" },
    { name: "Brand Identity", href: "#services" },
    { name: "Graphic Design", href: "#services" },
    { name: "Video Editing", href: "#services" },
    { name: "Copywriting", href: "#services" },
    { name: "Documentation", href: "#services" },
  ];

  return (
    <footer className="bg-[#090909] text-zinc-500 py-24 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 relative z-10">
        {/* Column 1: Brand & Tagline */}
        <div className="lg:col-span-4 space-y-6">
          <a href="#hero" className="flex items-center space-x-1.5 font-display text-2xl font-bold tracking-tight text-white">
            <span>TaskForge</span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          </a>
          <p className="text-xs md:text-sm leading-relaxed max-w-sm text-zinc-400 font-light">
            We design, develop, and market award-winning digital experiences. A small, focused unit crafted for builders, thinkers, and innovators.
          </p>
          {/* Social Icons */}
          <div className="flex space-x-3 pt-2">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-[#121212] border border-white/5 hover:border-accent/40 text-zinc-500 hover:text-accent flex items-center justify-center transition-all duration-300 hover:scale-105"
                  aria-label={social.name}
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="lg:col-span-2 space-y-6">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-200">
            Navigation
          </h4>
          <ul className="space-y-3 text-xs">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="hover:text-accent transition-colors duration-250 font-light"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Services Links */}
        <div className="lg:col-span-3 space-y-6">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-200">
            Services
          </h4>
          <ul className="space-y-3 text-xs">
            {serviceLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="hover:text-accent transition-colors duration-250 font-light"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact Details */}
        <div className="lg:col-span-3 space-y-6">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-200">
            Contact Info
          </h4>
          <ul className="space-y-4 text-xs font-light">
            <li className="flex items-center space-x-3 text-zinc-400">
              <Mail className="w-4 h-4 text-accent stroke-[1.5]" />
              <a href="mailto:taskforge.co@gmail.com" className="hover:text-accent transition-colors duration-250">
                taskforge.co@gmail.com
              </a>
            </li>
            <li className="flex items-center space-x-3 text-zinc-400">
              <Phone className="w-4 h-4 text-accent stroke-[1.5]" />
              <a href="tel:+15551234567" className="hover:text-accent transition-colors duration-250">
                7559302315 / 9324474812
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Line Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-8 border-t border-white/5 text-center text-[10px] text-zinc-600 font-mono tracking-wider uppercase">
        <p>&copy; {currentYear} TaskForge Studio. All rights reserved. Awwwards Creative Entry.</p>
      </div>
    </footer>
  );
}
