"use client";

import { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { FolderGit2, Smile, Users2, Award } from "lucide-react";

interface CountUpProps {
  end: number;
  suffix: string;
  duration?: number;
}

function CountUp({ end, suffix, duration = 1.5 }: CountUpProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

const stats = [
  {
    icon: FolderGit2,
    value: 30,
    suffix: "+",
    label: "Projects",
    description: "Successfully shipped web & media builds.",
  },
  {
    icon: Smile,
    value: 15,
    suffix: "+",
    label: "Happy Clients",
    description: "Collaborative corporate & indie partners.",
  },
  {
    icon: Users2,
    value: 7,
    suffix: "",
    label: "Team Members",
    description: "Engineers, editors & directors.",
  },
  {
    icon: Award,
    value: 100,
    suffix: "%",
    label: "Client Satisfaction",
    description: "Peak feedback on speed & execution.",
  },
];

export default function Stats() {
  return (
    <section id="stats" className="relative py-24 bg-[#090909] text-white overflow-hidden border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Horizontal grid with vertical dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 sm:gap-y-16 gap-x-8 divide-y lg:divide-y-0 lg:divide-x divide-white/5">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`flex flex-col items-center lg:items-start text-center lg:text-left ${
                  idx > 0 ? "lg:pl-10" : ""
                } ${idx > 0 && idx % 2 === 0 ? "sm:border-t-0" : ""} pt-8 sm:pt-0`}
              >
                {/* Minimal Outline Icon */}
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 mb-6 text-accent">
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                </div>

                {/* Big Number */}
                <span className="text-5xl md:text-6xl font-display font-extrabold text-white tracking-tight mb-2">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </span>

                {/* Title */}
                <span className="text-xs font-bold uppercase tracking-widest text-white mb-1">
                  {stat.label}
                </span>

                {/* Description */}
                <span className="text-xs text-muted-gray leading-relaxed font-light max-w-[200px]">
                  {stat.description}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
