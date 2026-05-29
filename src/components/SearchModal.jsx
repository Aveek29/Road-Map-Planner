import React, { useState, useMemo, useEffect, useRef } from "react";
import { Search, X, BookOpen, ArrowRight, Compass } from "lucide-react";
import { roadmapsData } from "../data/roadmapsData";

export function SearchModal({ isOpen, onClose, setActivePage, setSelectedRoadmapId }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    const hits = [];

    Object.values(roadmapsData).forEach(r => {
      if (r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q)) {
        hits.push({ type: "roadmap", roadmapId: r.id, title: r.title, desc: r.description, difficulty: r.difficulty });
      }
      r.sections.forEach(sec => {
        sec.nodes.forEach(n => {
          if (n.title.toLowerCase().includes(q) || n.description.toLowerCase().includes(q) || n.difficulty.toLowerCase().includes(q)) {
            hits.push({ type: "node", roadmapId: r.id, roadmapTitle: r.title, nodeId: n.id, title: n.title, difficulty: n.difficulty, desc: n.description });
          }
        });
      });
    });

    return hits.slice(0, 20);
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); onClose(); }
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSelect = (item) => {
    setSelectedRoadmapId(item.roadmapId);
    setActivePage("roadmap-viewer");
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50" onClick={onClose} />
      <div className="fixed top-[10%] left-1/2 -translate-x-1/2 w-full max-w-2xl z-50 px-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
          <div className="flex items-center gap-3 p-4 border-b border-slate-800">
            <Search size={18} className="text-slate-500 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search all roadmaps, topics, and tools..."
              className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 focus:outline-none font-medium"
            />
            <div className="flex items-center gap-2">
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-500 font-bold uppercase">⌘K</span>
              <button onClick={onClose} className="p-1 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-white transition-colors">
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="max-h-96 overflow-y-auto p-2">
            {query.trim() && results.length === 0 && (
              <div className="text-center py-10">
                <BookOpen size={24} className="mx-auto text-slate-700 mb-2" />
                <p className="text-xs text-slate-500 font-medium">No results for "{query}"</p>
              </div>
            )}

            {results.length > 0 && (
              <div className="space-y-0.5">
                {results.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelect(item)}
                    className="w-full flex items-start gap-3 p-3 rounded-xl hover:bg-slate-800/60 transition-all text-left group"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      item.type === "roadmap" ? "accent-bg accent" : "accent-active-bg accent-active"
                    }`}>
                      {item.type === "roadmap" ? <Compass size={14} /> : <BookOpen size={14} />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white truncate">{item.title}</span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${
                          item.difficulty === "Beginner" ? "text-emerald-400 bg-emerald-500/10" :
                          item.difficulty === "Intermediate" ? "text-amber-400 bg-amber-500/10" :
                          "text-rose-400 bg-rose-500/10"
                        }`}>{item.difficulty}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 truncate font-medium">
                        {item.type === "roadmap" ? item.desc : `${item.roadmapTitle} — ${item.desc}`}
                      </p>
                    </div>
                    <ArrowRight size={14} className="text-slate-600 group-hover-accent shrink-0 mt-1 transition-colors" />
                  </button>
                ))}
              </div>
            )}

            {!query.trim() && (
              <div className="p-6 text-center">
                <Search size={28} className="mx-auto text-slate-700 mb-3" />
                <p className="text-xs text-slate-500 font-medium">Search across all {Object.keys(roadmapsData).length} roadmaps and 100+ topics</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
