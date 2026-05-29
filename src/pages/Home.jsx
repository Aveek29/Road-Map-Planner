import React, { useState } from "react";
import { motion } from "framer-motion";
import { Compass, Zap, Shield, Sparkles, Flame, CheckCircle, ArrowRight, BookOpen, Code, Server, Layers, Smartphone, Network, Terminal, BarChart, Cpu } from "lucide-react";

import { roadmapsData } from "../data/roadmapsData";

const roadmapIcons = {
  frontend: BookOpen, aws: Shield, devops: Server, java: Code,
  python: Code, backend: Server, "system-design": Layers,
  mobile: Smartphone, dsa: Network, go: Code, rust: Terminal,
  cpp: Terminal, typescript: Code, kubernetes: Layers,
  docker: Terminal, linux: Terminal, sql: Server, nodejs: Terminal,
  graphql: Code, machinelearning: Zap, datascience: BarChart,
  aiengineering: Zap, cybersecurity: Shield, blockchain: Layers,
  gamedev: Zap, dotnet: Code, reactdeep: Code, testing: Shield,
  softwaredesign: Layers, kotlin: Code, swift: Code, flutter: Smartphone,
  elixir: Terminal, computernetworks: Server, operating: Terminal,
  compiler: Terminal, computerarchitecture: Cpu, api: Layers,
  techwriting: BookOpen, scala: Code, rlang: BarChart,
  messaging: Layers, webassembly: Terminal, embedded: Cpu,
  unreal: Zap, uxdesign: BookOpen,   productmanagement: Sparkles,
  matlab: BarChart, powershell: Terminal, wordpress: BookOpen,
  lowcode: Zap, sre: Shield
};

export function Home({ setActivePage, setSelectedRoadmapId, streak }) {
  const [demoCompleted, setDemoCompleted] = useState(false);

  const featured = Object.keys(roadmapsData).slice(0, 6);

  return (
    <div className="space-y-16 pb-12">
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative text-center py-8 md:py-16 flex flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full accent-bg accent-border accent text-xs font-bold uppercase tracking-widest mb-6 animate-pulse"
        >
          <Sparkles size={12} />
          <span>Next-Gen Static Roadmap Platform</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-4xl md:text-6xl font-black tracking-tight leading-none text-white max-w-4xl font-sans"
        >
          Navigate Your Tech Horizon with <br className="hidden md:inline" />
          <span className="accent-grad-text drop-shadow-lg">
            CloudPath
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-6 text-sm md:text-md text-slate-400 max-w-xl font-medium leading-relaxed"
        >
          Embark on interactive, visual structured learning pathways. Master 50+ developer topics, track completion status, jot down personal notes, and build deep resume value.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.4 }}
          className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={() => setActivePage("roadmaps")}
            className="px-8 py-4 rounded-xl accent-btn transition-all shadow-lg accent-ring hover:scale-105 flex items-center gap-2"
          >
            <span>Explore Roadmaps</span>
            <ArrowRight size={16} />
          </button>
          
          <button
            onClick={() => setActivePage("about")}
            className="px-8 py-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-white font-bold text-sm tracking-wide transition-all hover:bg-slate-800/50"
          >
            How it Works
          </button>
        </motion.div>
      </motion.section>

      <section className="max-w-3xl mx-auto">
        <div className="glass-card rounded-2xl p-6 md:p-8 border border-slate-800 text-center space-y-6 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-br from-indigo-500/10 to-pink-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-pink-500">LIVE INTERACTIVE ELEMENT</span>
            <h3 className="text-xl font-bold text-white">Try clicking the demo node below</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              CloudPath roadmaps are fully interactive. Mark the demo node complete to see progress tracking update instantly!
            </p>
          </div>

          <div className="flex flex-col items-center py-4">
            <button
              onClick={() => setDemoCompleted(!demoCompleted)}
              className={`w-20 h-20 rounded-3xl border-3 flex items-center justify-center transition-all duration-300 ${
                demoCompleted
                  ? "bg-slate-900 accent-border glow-accent scale-110"
                  : "bg-slate-950 border-slate-800 hover:border-slate-600 hover:scale-105"
              }`}
            >
              {demoCompleted ? (
                <CheckCircle className="accent animate-bounce" size={32} />
              ) : (
                <Zap className="text-slate-500 hover:text-slate-300" size={32} />
              )}
            </button>
            <span className={`text-xs font-bold mt-3 transition-colors ${demoCompleted ? "accent" : "text-slate-500"}`}>
              {demoCompleted ? "Topic Completed!" : "Click to Complete"}
            </span>
          </div>

          {demoCompleted && (
            <p className="text-xs text-emerald-400 font-bold tracking-wide animate-fade-in uppercase">
              🎉 local storage state synced & streak metrics active!
            </p>
          )}
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {[
          { label: "Structured Roadmaps", value: `${Object.keys(roadmapsData).length} Paths`, icon: Compass, color: "accent" },
          { label: "Interactive Topics", value: `${Object.values(roadmapsData).reduce((t, r) => t + r.sections.reduce((s, sec) => s + sec.nodes.length, 0), 0)}+ Nodes`, icon: Zap, color: "accent" },
          { label: "Active Learning", value: streak?.currentStreak > 0 ? `${streak.currentStreak} Day Streak` : "0d Streak", icon: Flame, color: "text-orange-400 animate-pulse" }
        ].map((stat, idx) => (
          <div key={idx} className="glass-card rounded-2xl p-6 border border-slate-800/80 shadow-md">
            <stat.icon className={`${stat.color} mb-3`} size={24} />
            <h4 className="text-xl font-black text-white">{stat.value}</h4>
            <p className="text-[11px] text-slate-500 font-bold uppercase mt-1 tracking-wider">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-black text-white leading-none">Featured Pathways</h2>
            <p className="text-xs text-slate-500 mt-2 font-medium">Kickstart your skill development across modern software environments.</p>
          </div>
          <button
            onClick={() => setActivePage("roadmaps")}
            className="text-xs font-bold accent hover-accent flex items-center gap-1 transition-all"
          >
            <span>View All</span>
            <ArrowRight size={12} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((id, idx) => {
            const path = roadmapsData[id];
            if (!path) return null;
            const Icon = roadmapIcons[id] || Compass;
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                onClick={() => {
                  setSelectedRoadmapId(id);
                  setActivePage("roadmap-viewer");
                }}
                className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800/80 cursor-pointer flex flex-col justify-between h-60 group shadow-lg"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <Icon size={18} className="text-slate-400 group-hover-accent transition-colors" />
                    <span className="text-[10px] text-slate-500 font-bold uppercase">⏱ {path.estimatedTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] uppercase font-bold tracking-widest ${
                      path.difficulty === "Beginner" ? "text-emerald-400" : path.difficulty === "Intermediate" ? "text-amber-400" : "text-rose-400"
                    }`}>
                      {path.difficulty}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover-accent transition-colors leading-tight">
                    {path.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-semibold leading-relaxed line-clamp-3">
                    {path.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold accent mt-4 group-hover:translate-x-1 transition-transform">
                  <span>Start Learning</span>
                  <ArrowRight size={12} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
