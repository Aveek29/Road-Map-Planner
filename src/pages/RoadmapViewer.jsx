import React, { useState, useMemo } from "react";
import { ArrowLeft, CheckCircle2, Bookmark, ExternalLink, BookOpen, Video } from "lucide-react";
import { roadmapsData } from "../data/roadmapsData";
import { coursesData } from "../data/coursesData";
import { RoadmapSVG } from "../components/RoadmapSVG";
import { NodeDrawer } from "../components/NodeDrawer";

export function RoadmapViewer({ activeRoadmapId, setActivePage, completions, toggleNodeCompletion, notes, saveNodeNote }) {
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const roadmap = useMemo(() => {
    return roadmapsData[activeRoadmapId];
  }, [activeRoadmapId]);

  // Flattened node map for easy node retrieval
  const flatNodes = useMemo(() => {
    if (!roadmap) return {};
    const map = {};
    roadmap.sections.forEach(sec => {
      sec.nodes.forEach(node => {
        map[node.id] = node;
      });
    });
    return map;
  }, [roadmap]);

  if (!roadmap) {
    return (
      <div className="space-y-4 text-center py-16">
        <h2 className="text-xl font-bold text-white">Roadmap not found</h2>
        <button 
          onClick={() => setActivePage("roadmaps")}
          className="px-4 py-2 bg-slate-800 rounded-xl text-xs font-bold accent hover:text-white"
        >
          Back to Catalog
        </button>
      </div>
    );
  }

  // Calculate nodes totals
  const nodeStats = useMemo(() => {
    let total = 0;
    roadmap.sections.forEach(sec => {
      total += sec.nodes.length;
    });
    const completed = completions[activeRoadmapId] ? Object.keys(completions[activeRoadmapId]).length : 0;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percentage };
  }, [roadmap, completions, activeRoadmapId]);

  const handleNodeClick = (nodeId) => {
    setSelectedNodeId(nodeId);
    setIsDrawerOpen(true);
  };

  const activeNodeObject = selectedNodeId ? flatNodes[selectedNodeId] : null;
  const isNodeCompleted = selectedNodeId ? !!(completions[activeRoadmapId] && completions[activeRoadmapId][selectedNodeId]) : false;
  const activeNodeNote = selectedNodeId ? notes[selectedNodeId] || "" : "";

  return (
    <div className="space-y-8 pb-12">
      {/* 1. Sub-Header Navigation */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setActivePage("roadmaps")}
            className="p-3 bg-slate-900/60 border border-slate-800 hover:border-slate-700 rounded-xl text-slate-400 hover:text-white transition-all shadow-inner"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">LEARNING SYSTEM</span>
            <h1 className="text-2xl font-black text-white mt-0.5 leading-tight">{roadmap.title}</h1>
          </div>
        </div>

        {/* Dynamic percentage indicator */}
        <div className="flex items-center gap-4 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 backdrop-blur-xl shrink-0">
          <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="24"
                cy="24"
                r="20"
                className="stroke-slate-800 fill-none"
                strokeWidth="4"
              />
              <circle
                cx="24"
                cy="24"
                r="20"
                className="stroke-cyan-400 fill-none transition-all duration-500"
                strokeWidth="4"
                strokeDasharray={`${2 * Math.PI * 20}`}
                strokeDashoffset={`${2 * Math.PI * 20 * (1 - nodeStats.percentage / 100)}`}
              />
            </svg>
            <span className="absolute text-[10px] font-black text-white">{nodeStats.percentage}%</span>
          </div>

          <div className="flex flex-col">
            <span className="text-xs font-bold text-white">Pathway Complete</span>
            <span className="text-[10px] text-slate-500 font-semibold uppercase mt-0.5 tracking-wider">
              {nodeStats.completed} of {nodeStats.total} Milestones
            </span>
          </div>
        </div>
      </div>

      {/* 2. Visual Skill Tree SVG Canvas */}
      <section className="relative">
        <RoadmapSVG
          roadmapId={activeRoadmapId}
          completions={completions}
          onNodeClick={handleNodeClick}
          activeNodeId={selectedNodeId}
        />
      </section>

      {/* 3. Popular Courses */}
      {coursesData[activeRoadmapId] && (
        <section className="glass-card rounded-2xl p-6 border border-slate-800/80 space-y-4">
          <div className="flex items-center gap-2">
            <Video size={16} className="accent" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Popular Courses</h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {coursesData[activeRoadmapId].map((course, i) => (
              <a
                key={i}
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl border border-slate-800/80 bg-slate-900/40 hover:bg-slate-800/60 hover:border-slate-700/60 transition-all group"
              >
                <div className="w-8 h-8 rounded-lg accent-bg flex items-center justify-center shrink-0">
                  {course.type === "udemy" ? (
                    <BookOpen size={14} className="accent" />
                  ) : (
                    <Video size={14} className="accent" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-200 group-hover:text-white truncate transition-colors">{course.title}</p>
                  <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-wider">{course.type === "udemy" ? "Udemy" : "Free"}</span>
                </div>
                <ExternalLink size={12} className="text-slate-500 ml-auto shrink-0 group-hover-accent transition-colors" />
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 4. Node Drawer Slide out container */}
      <NodeDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        node={activeNodeObject}
        isCompleted={isNodeCompleted}
        onToggleComplete={() => toggleNodeCompletion(activeRoadmapId, selectedNodeId)}
        savedNote={activeNodeNote}
        onSaveNote={saveNodeNote}
      />
    </div>
  );
}
