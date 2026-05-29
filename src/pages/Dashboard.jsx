import React, { useMemo } from "react";
import { Award, Flame, Target, BookOpen, Clock, Activity, ArrowRight, Zap, CheckCircle2, Bookmark } from "lucide-react";
import { roadmapsData } from "../data/roadmapsData";

export function Dashboard({ completions, notes, streak, badges, allBadges, getRoadmapProgress, setActivePage, setSelectedRoadmapId }) {
  
  // Calculate aggregate stats
  const globalStats = useMemo(() => {
    let totalNodes = 0;
    let completedCount = 0;

    Object.values(roadmapsData).forEach(roadmap => {
      roadmap.sections.forEach(sec => {
        totalNodes += sec.nodes.length;
      });
      if (completions[roadmap.id]) {
        completedCount += Object.keys(completions[roadmap.id]).length;
      }
    });

    const completionRate = totalNodes > 0 ? Math.round((completedCount / totalNodes) * 100) : 0;
    const notesCount = Object.keys(notes).length;

    return { totalNodes, completedCount, completionRate, notesCount };
  }, [completions, notes]);

  // Determine the next logical pending node to learn (smart "Continue Learning" feature)
  const nextUp = useMemo(() => {
    // Look through roadmaps, find the first roadmap that is partially completed but not 100% complete
    const roadmaps = Object.values(roadmapsData);
    let bestRoadmap = null;
    let bestNode = null;

    // First try to find a roadmap that is partially started
    for (let r of roadmaps) {
      const progress = getRoadmapProgress(r.id);
      if (progress > 0 && progress < 100) {
        // Find the first incomplete node in this roadmap
        for (let sec of r.sections) {
          for (let node of sec.nodes) {
            const completed = completions[r.id] && completions[r.id][node.id];
            if (!completed) {
              bestRoadmap = r;
              bestNode = node;
              break;
            }
          }
          if (bestNode) break;
        }
      }
      if (bestNode) break;
    }

    // If no partially complete roadmap, find the first completely unstarted roadmap
    if (!bestNode) {
      for (let r of roadmaps) {
        const progress = getRoadmapProgress(r.id);
        if (progress === 0) {
          bestRoadmap = r;
          bestNode = r.sections[0].nodes[0];
          break;
        }
      }
    }

    return bestNode && bestRoadmap ? { node: bestNode, roadmap: bestRoadmap } : null;
  }, [completions, getRoadmapProgress]);

  // Generate logs of completed items
  const recentActivities = useMemo(() => {
    const list = [];
    Object.keys(completions).forEach(roadmapId => {
      const r = roadmapsData[roadmapId];
      if (!r) return;
      
      Object.keys(completions[roadmapId]).forEach(nodeId => {
        let foundNode = null;
        r.sections.forEach(sec => {
          const n = sec.nodes.find(x => x.id === nodeId);
          if (n) foundNode = n;
        });

        if (foundNode) {
          list.push({
            nodeId,
            nodeTitle: foundNode.title,
            roadmapId,
            roadmapTitle: r.title,
            completedAt: "Topic Completed"
          });
        }
      });
    });
    // Return last 4 completed items
    return list.slice(-4).reverse();
  }, [completions]);

  return (
    <div className="space-y-10 pb-12">
      {/* 1. Page Header */}
      <div>
        <h1 className="text-3xl font-black text-white tracking-tight">Scholar Dashboard</h1>
        <p className="text-xs text-slate-500 mt-2 font-medium font-sans">Analyze study statistics, track active daily streaks, and showcase earned badges.</p>
      </div>

      {/* 2. Aggregate Stats Cards Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Overall Progress", value: `${globalStats.completionRate}%`, sub: `${globalStats.completedCount} of ${globalStats.totalNodes} Nodes`, icon: Target, color: "accent" },
          { label: "Study Streak", value: `${streak?.currentStreak || 0} Days`, sub: `Max Streak: ${streak?.maxStreak || 0}d`, icon: Flame, color: "text-orange-400 animate-pulse" },
          { label: "Saved Notes", value: `${globalStats.notesCount}`, sub: "Study references", icon: Bookmark, color: "text-amber-400" },
          { label: "Badges Earned", value: `${badges.length}`, sub: `of ${allBadges.length} available`, icon: Award, color: "text-purple-400" }
        ].map((item, idx) => (
          <div key={idx} className="glass-card rounded-2xl p-6 border border-slate-800/80 shadow-md">
            <div className="flex justify-between items-start mb-3">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider leading-none">{item.label}</span>
              <item.icon className={item.color} size={20} />
            </div>
            <h4 className="text-2xl font-black text-white">{item.value}</h4>
            <p className="text-[10px] text-slate-500 font-semibold mt-1 tracking-wider uppercase">{item.sub}</p>
          </div>
        ))}
      </section>

      {/* 3. Continue Learning Smart Widget */}
      {nextUp && (
        <section className="glass-card rounded-2xl p-6 border border-slate-800/80 bg-gradient-to-r from-cyan-950/20 via-slate-900/40 to-indigo-950/20 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-widest accent flex items-center gap-1.5 leading-none">
                <Zap size={10} className="animate-bounce" /> Smart Study Assistant
              </span>
              <h3 className="text-lg font-bold text-white">Ready to resume your progress?</h3>
              <p className="text-xs text-slate-400 max-w-xl font-medium leading-normal">
                Pick up where you left off: <strong className="accent">{nextUp.node.title}</strong> in the <span className="text-white underline decoration-[var(--a-4)]/50 underline-offset-4 font-bold">{nextUp.roadmap.title}</span>.
              </p>
            </div>
            <button
              onClick={() => {
                setSelectedRoadmapId(nextUp.roadmap.id);
                setActivePage("roadmap-viewer");
              }}
              className="px-6 py-3 rounded-xl accent-grad accent-btn text-slate-950 font-black text-xs tracking-wide shrink-0 transition-all hover:scale-105 flex items-center gap-2 shadow-lg"
            >
              <span>Study Topic</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </section>
      )}

      {/* 4. Two Column Layout: Roadmap Breakdown vs Recent Actions */}
      <section className="grid lg:grid-cols-2 gap-8">
        {/* Roadmap Progress meters */}
        <div className="glass-card rounded-2xl p-6 border border-slate-800/80 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white leading-none">Pathway breakdown</h3>
            <p className="text-[10px] text-slate-500 mt-2 font-medium">Completion metrics map for individual technology tracks.</p>
          </div>

          <div className="space-y-4">
            {Object.values(roadmapsData).map(roadmap => {
              const progress = getRoadmapProgress(roadmap.id);
              return (
                <div
                  key={roadmap.id}
                  onClick={() => {
                    setSelectedRoadmapId(roadmap.id);
                    setActivePage("roadmap-viewer");
                  }}
                  className="p-3 rounded-xl hover:bg-slate-800/20 border border-transparent hover:border-slate-800/40 cursor-pointer transition-all space-y-2 group"
                >
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-slate-300 group-hover-accent transition-colors">{roadmap.title}</span>
                    <span className="text-slate-500">{progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${
                        progress === 100 ? "from-emerald-500 to-teal-400" : "accent-grad"
                      }`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Completion logs */}
        <div className="glass-card rounded-2xl p-6 border border-slate-800/80 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white leading-none">Recent activity log</h3>
            <p className="text-[10px] text-slate-500 mt-2 font-medium">Your historical study records stored locally.</p>
          </div>

          {recentActivities.length > 0 ? (
            <div className="flex flex-col gap-3">
              {recentActivities.map((act, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-950 border border-slate-900 leading-normal">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={16} className="text-emerald-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-white truncate">{act.nodeTitle}</h4>
                    <p className="text-[10px] text-slate-500 truncate uppercase mt-0.5 tracking-wider">{act.roadmapTitle}</p>
                  </div>
                  <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/20 shrink-0 uppercase tracking-widest leading-none">
                    {act.completedAt}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-slate-950 border border-slate-900 rounded-xl">
              <Activity size={24} className="mx-auto text-slate-700 mb-2" />
              <p className="text-xs text-slate-500">No study completions logged yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* 5. Achievement Showcase: Unlocked Badges */}
      <section className="glass-card rounded-2xl p-6 border border-slate-800/80 space-y-6">
        <div>
          <h3 className="text-lg font-bold text-white leading-none"> unlocked achievements</h3>
          <p className="text-[10px] text-slate-500 mt-2 font-medium">Earn glowing medals by progressing through pathways and saving notes!</p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {allBadges.map(badge => {
            const isUnlocked = badges.some(b => b.id === badge.id);
            return (
              <div
                key={badge.id}
                className={`relative rounded-xl p-4 border transition-all duration-300 flex flex-col justify-between h-40 ${
                  isUnlocked
                    ? "bg-slate-900 border-purple-500/40 glow-accent shadow-lg"
                    : "bg-slate-950/60 border-slate-900 opacity-40 select-none"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <span 
                      className={`text-[9px] uppercase font-black px-2 py-0.5 rounded tracking-widest ${
                        isUnlocked ? "bg-purple-500/10 text-purple-400 border border-purple-500/20" : "bg-slate-900 text-slate-600"
                      }`}
                    >
                      {isUnlocked ? "UNLOCKED" : "LOCKED"}
                    </span>
                    <Award size={18} className={isUnlocked ? "text-purple-400" : "text-slate-700"} />
                  </div>
                  <h4 className={`text-sm font-bold ${isUnlocked ? "text-white" : "text-slate-500"}`}>{badge.title}</h4>
                  <p className="text-[10px] text-slate-400 font-medium leading-normal line-clamp-3">{badge.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
