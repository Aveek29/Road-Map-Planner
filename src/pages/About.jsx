import React from "react";
import { motion } from "framer-motion";
import { Server, Code, Sparkles, Layers } from "lucide-react";


export function About() {
  const steps = [
    { title: "Planning & Architecture", desc: "Formulated robust data standards mapping multi-branch coordinate grids and localStorage schemas.", date: "Phase 1" },
    { title: "Design System Implementation", desc: "Constructed pure custom CSS layout systems including glassmorphism sheets, glowing neon accents, and adaptive vertical timelines.", date: "Phase 2" },
    { title: "Visual SVG Connector Engines", desc: "Engineered curved mathematical vector lines mapping responsive coordinates with animated pulse states.", date: "Phase 3" },
    { title: "Dashboard & Local Synchronization", desc: "Engineered daily learning streak algorithms, notes managers, and unlocked badge arrays.", date: "Phase 4" },
    { title: "Static Build Optimization", desc: "Optimized production builds with code splitting, lazy loading, and minimal bundle size for fast global delivery.", date: "Phase 5" }
  ];

  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.5, ease: "easeOut" }
  };

  return (
    <div className="space-y-12 pb-12">
      <motion.div {...fadeUp}>
        <h1 className="text-3xl font-black text-white tracking-tight">About CloudPath</h1>
        <p className="text-xs text-slate-500 mt-2 font-medium font-sans">Understand the platform mechanics, static architecture, and development process.</p>
      </motion.div>

      <motion.section
        className="grid md:grid-cols-3 gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        {[
          { icon: Server, title: "100% Pure Static", desc: "Built with zero backend dependencies. Designed for high-performance global distribution via any static host or CDN.", color: "text-cyan-400" },
          { icon: Code, title: "Structured Ecosystems", desc: "Integrates 50+ roadmap paths across modern developer ecosystems with detailed node descriptions and curated resources.", color: "text-indigo-400" },
          { icon: Layers, title: "State Persistence", desc: "Synchronizes active completion status, custom study notes, study streak dates, and badges immediately in browser localStorage.", color: "text-pink-400" }
        ].map((item, idx) => (
          <motion.div
            key={idx}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            className="glass-card rounded-2xl p-6 border border-slate-800/80 shadow-md"
          >
            <item.icon className={`${item.color} mb-3`} size={24} />
            <h4 className="text-md font-bold text-white mb-2">{item.title}</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-semibold">{item.desc}</p>
          </motion.div>
        ))}
      </motion.section>

      <motion.section {...fadeUp} className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-white leading-none">Development timeline</h3>
          <p className="text-[10px] text-slate-500 mt-2 font-medium">Tracking milestones in constructing this responsive engineering project.</p>
        </div>

        <div className="relative border-l border-slate-800 ml-4 pl-8 space-y-8">
          {steps.map((s, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="relative group leading-normal"
            >
              <div className="absolute left-[-41px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-slate-800 group-hover-border-accent transition-colors flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-800 group-hover-accent transition-colors" />
              </div>

              <div className="space-y-1">
                <span className="text-[9px] uppercase font-black text-slate-500 tracking-widest">{s.date}</span>
                <h4 className="text-sm font-bold text-white group-hover-accent transition-colors">{s.title}</h4>
                <p className="text-xs text-slate-400 max-w-2xl leading-normal font-semibold">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
