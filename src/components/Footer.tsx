"use client";

import { Mail, Phone, MapPin } from "lucide-react";

// Inline SVG brand icons since lucide-react v1.x no longer ships them
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterXIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: InstagramIcon, href: "https://instagram.com", name: "Instagram" },
    { icon: LinkedInIcon, href: "https://linkedin.com", name: "LinkedIn" },
    { icon: TwitterXIcon, href: "https://twitter.com", name: "Twitter / X" },
    { icon: GitHubIcon, href: "https://github.com", name: "GitHub" },
  ];

  const quickLinks = [
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Team", href: "#team" },
    { name: "Stats", href: "#stats" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-zinc-950 text-zinc-400 py-16 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10">
        {/* Left Column: Brand & Tagline */}
        <div className="md:col-span-5 space-y-6">
          <a href="#" className="flex items-center space-x-2 font-display text-2xl font-bold tracking-tight text-white">
            <span>NEXUS</span>
            <span className="text-accent">.</span>
          </a>
          <p className="text-sm leading-relaxed max-w-sm text-zinc-400">
            A small full-stack agency engineering high-performance websites and crafting scroll-stopping video and photo content.
          </p>
          {/* Social Icons */}
          <div className="flex space-x-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 hover:border-accent/40 text-zinc-400 hover:text-accent flex items-center justify-center transition-all duration-200"
                  aria-label={social.name}
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>

        {/* Center Column: Quick Navigation Links */}
        <div className="md:col-span-3 space-y-6">
          <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-200">
            Navigation
          </h4>
          <ul className="space-y-3 text-sm">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="hover:text-accent transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Contact details */}
        <div className="md:col-span-4 space-y-6">
          <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-200">
            Contact
          </h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-accent" />
              <a href="mailto:hello@nexusagency.com" className="hover:text-accent transition-colors duration-200">
                hello@nexusagency.com
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-accent" />
              <a href="tel:+15551234567" className="hover:text-accent transition-colors duration-200">
                +1 (555) 123-4567
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <MapPin className="w-4 h-4 text-accent" />
              <span>San Francisco, CA / Remote</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright line */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 space-y-4 sm:space-y-0">
        <p>&copy; {currentYear} Nexus Agency. All rights reserved.</p>
        <p>Built with Next.js, Tailwind CSS & Resend</p>
      </div>
    </footer>
  );
}
