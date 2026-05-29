import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Compass, BookOpen, Clock, BarChart2 } from "lucide-react";
import { roadmapsData } from "../data/roadmapsData";

export function Roadmaps({ setActivePage, setSelectedRoadmapId, getRoadmapProgress }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("all");

  const roadmapsList = useMemo(() => {
    return Object.values(roadmapsData);
  }, []);

  const filteredRoadmaps = useMemo(() => {
    return roadmapsList.filter((roadmap) => {
      // Check title, description, and nested node names
      const matchSearch = 
        roadmap.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        roadmap.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        roadmap.sections.some(sec => 
          sec.nodes.some(n => n.title.toLowerCase().includes(searchQuery.toLowerCase()))
        );

      const matchDifficulty = 
        difficultyFilter === "all" || 
        roadmap.difficulty.toLowerCase() === difficultyFilter.toLowerCase();

      return matchSearch && matchDifficulty;
    });
  }, [roadmapsList, searchQuery, difficultyFilter]);

  return (
    <div className="space-y-10 pb-12">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-black text-white tracking-tight">Ecosystem Roadmaps</h1>
        <p className="text-xs text-slate-500 mt-2 font-medium">Select a pathway, track your milestones, and complete targeted reference curricula.</p>
      </div>

      {/* Search & Filter Dock */}
      <div className="flex flex-col md:flex-row gap-4 bg-slate-900/40 p-4 border border-slate-800/80 rounded-2xl backdrop-blur-xl">
        {/* Search input */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500" size={18} />
          <input
            type="text"
            placeholder="Search roadmaps, topics, tools (e.g. OOP, EC2, Git)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800/80 rounded-xl py-3.5 pl-12 pr-4 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus-ring-accent font-medium transition-all"
          />
        </div>

        {/* Filter select */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Difficulty:</span>
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800/80 rounded-xl px-4 py-3 text-xs font-bold text-slate-400 focus:outline-none focus-ring-accent cursor-pointer"
          >
            <option value="all">ALL LEVELS</option>
            <option value="beginner">BEGINNER</option>
            <option value="intermediate">INTERMEDIATE</option>
            <option value="advanced">ADVANCED</option>
          </select>
        </div>
      </div>

      {/* Roadmaps Grid */}
      {filteredRoadmaps.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRoadmaps.map((roadmap, idx) => {
            const progress = getRoadmapProgress(roadmap.id);
            const isFinished = progress === 100;

            return (
              <motion.div
                key={roadmap.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.35 }}
                onClick={() => {
                  setSelectedRoadmapId(roadmap.id);
                  setActivePage("roadmap-viewer");
                }}
                className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800/80 cursor-pointer flex flex-col justify-between h-[280px] relative overflow-hidden group shadow-lg"
              >
                {/* Glow accent */}
                <div 
                  className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ backgroundColor: roadmap.glowColor }}
                />

                <div className="space-y-4">
                  {/* Top Stats */}
                  <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-500">
                    <span className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-400">
                      {roadmap.difficulty}
                    </span>
                    <div className="flex items-center gap-1">
                      <Clock size={10} />
                      <span>{roadmap.estimatedTime}</span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white group-hover-accent transition-colors leading-tight">
                      {roadmap.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-semibold leading-relaxed line-clamp-3">
                      {roadmap.description}
                    </p>
                  </div>
                </div>

                {/* Progress Stats Section */}
                <div className="space-y-3 pt-4 border-t border-slate-800/60 mt-4 z-10">
                  <div className="flex justify-between text-xs font-bold text-slate-400">
                    <span>Learning Progress</span>
                    <span className={isFinished ? "text-emerald-400" : "accent"}>{progress}%</span>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full h-2 bg-slate-950 border border-slate-900 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 rounded-full bg-gradient-to-r ${
                        isFinished ? "from-emerald-500 to-teal-400" : "accent-grad"
                      }`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-slate-900/20 border border-slate-900 rounded-2xl">
          <BookOpen className="mx-auto text-slate-600 mb-4" size={40} />
          <h3 className="text-lg font-bold text-white">No roadmaps matched your filter</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">Try refining your text search query or adjusting your difficulty selection criteria.</p>
        </div>
      )}
    </div>
  );
}
