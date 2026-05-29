import React, { useState, useEffect, memo } from "react";
import { X, ExternalLink, Video, BookOpen, FileText, CheckCircle2, Bookmark } from "lucide-react";

export const NodeDrawer = memo(function NodeDrawer({ isOpen, onClose, node, isCompleted, onToggleComplete, savedNote, onSaveNote }) {
  const [noteText, setNoteText] = useState("");
  const [isSavedIndicator, setIsSavedIndicator] = useState(false);

  useEffect(() => {
    if (node) {
      setNoteText(savedNote || "");
    }
  }, [node, savedNote]);

  if (!node) return null;

  const handleNoteSave = () => {
    onSaveNote(node.id, noteText);
    setIsSavedIndicator(true);
    setTimeout(() => setIsSavedIndicator(false), 2000);
  };

  const getDifficultyColor = (diff) => {
    switch (diff?.toLowerCase()) {
      case "beginner":
        return "bg-emerald-500/10 border-emerald-500/30 text-emerald-400";
      case "intermediate":
        return "bg-amber-500/10 border-amber-500/30 text-amber-400";
      case "advanced":
        return "bg-rose-500/10 border-rose-500/30 text-rose-400";
      default:
        return "bg-slate-500/10 border-slate-500/30 text-slate-400";
    }
  };

  const getResourceIcon = (type) => {
    switch (type) {
      case "video":
        return <Video size={16} className="text-red-400" />;
      case "documentation":
        return <FileText size={16} className="accent" />;
      default:
        return <BookOpen size={16} className="text-purple-400" />;
    }
  };

  return (
    <>
      {/* Dark Overlay backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Drawer Container */}
      <div 
        className={`fixed top-0 right-0 h-full w-full md:w-[480px] bg-slate-900/90 backdrop-blur-2xl border-l border-slate-800/80 p-6 z-50 flex flex-col shadow-2xl transition-transform duration-300 ease-out transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-start border-b border-slate-800/80 pb-4 mb-6">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest accent">LEARNING TOPIC</span>
            <h2 className="text-xl font-bold text-white mt-1 leading-snug">{node.title}</h2>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-white transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-2">
          {/* Metadata Badges */}
          <div className="flex gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getDifficultyColor(node.difficulty)}`}>
              {node.difficulty}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold border border-slate-800 bg-slate-800/50 text-slate-300">
              ⏱ {node.duration}
            </span>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Overview</h3>
            <p className="text-sm text-slate-400 leading-relaxed font-medium">
              {node.description}
            </p>
          </div>

          {/* Core Status Button */}
          <button
            onClick={onToggleComplete}
            className={`w-full py-4 px-6 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-3 border shadow-lg ${
              isCompleted
                ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/20 shadow-emerald-500/5"
                : "accent-grad border-accent-border text-slate-950 accent-ring"
            }`}
          >
            <CheckCircle2 size={18} className={isCompleted ? "text-emerald-400 animate-bounce" : "text-slate-950"} />
            {isCompleted ? "COMPLETED! (Click to redo)" : "MARK AS COMPLETED"}
          </button>

          {/* Reference Materials */}
          {node.resources && node.resources.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Reference Materials</h3>
              <div className="flex flex-col gap-2">
                {node.resources.map((res, index) => (
                  <a
                    key={index}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-800/30 border border-slate-800/80 hover:bg-slate-800/60 hover:border-slate-700/60 text-slate-300 hover:text-white transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      {getResourceIcon(res.type)}
                      <span className="text-xs font-semibold tracking-wide truncate max-w-[280px]">{res.title}</span>
                    </div>
                    <ExternalLink size={12} className="text-slate-500 group-hover-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* User Custom Notes */}
          <div className="space-y-3 pt-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Bookmark size={14} className="accent" />
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">My Study Notes</h3>
              </div>
              {isSavedIndicator && (
                <span className="text-[10px] text-emerald-400 font-bold tracking-widest uppercase">Saved!</span>
              )}
            </div>
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Jot down concepts, key commands, cheatsheets, or personal study objectives here. Content is auto-saved in local storage..."
              className="w-full h-36 bg-slate-850 border border-slate-800/80 rounded-xl p-3 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus-ring-accent font-medium resize-none transition-all"
            />
            <button
              onClick={handleNoteSave}
              className="px-4 py-2 bg-slate-850 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-300 hover:text-white rounded-lg transition-all"
            >
              Save Note
            </button>
          </div>
        </div>
      </div>
    </>
  );
});
