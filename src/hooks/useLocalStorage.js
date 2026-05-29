import { useState, useEffect } from "react";
import { roadmapsData } from "../data/roadmapsData";

const BADGES_LIST = [
  { id: "first-step", title: "First Step", desc: "Complete your first topic!", icon: "Target", color: "from-blue-500 to-indigo-600" },
  { id: "note-taker", title: "Note Taker", desc: "Save 3+ personal study notes.", icon: "BookOpen", color: "from-amber-400 to-orange-500" },
  { id: "completionist-10", title: "Getting Started", desc: "Complete 10 topics.", icon: "Zap", color: "from-cyan-400 to-teal-500" },
  { id: "completionist-25", title: "Dedicated Learner", desc: "Complete 25 topics.", icon: "Award", color: "from-purple-400 to-pink-500" },
  { id: "completionist-50", title: "Halfway Hero", desc: "Complete 50 topics.", icon: "Flame", color: "from-amber-400 to-red-500" },
  { id: "completionist-100", title: "Century Club", desc: "Complete 100 topics.", icon: "Trophy", color: "from-yellow-400 to-orange-600" },
  { id: "streak-7", title: "Week Warrior", desc: "Maintain a 7-day streak.", icon: "Flame", color: "from-orange-400 to-red-500" },
  { id: "streak-30", title: "Monthly Master", desc: "Maintain a 30-day streak.", icon: "Flame", color: "from-red-500 to-purple-600" },
  { id: "explorer-3", title: "Path Explorer", desc: "Start 3 different roadmaps.", icon: "Compass", color: "from-green-400 to-emerald-600" },
  { id: "explorer-5", title: "Pathfinder", desc: "Start 5 different roadmaps.", icon: "Map", color: "from-sky-400 to-indigo-600" },
  { id: "explorer-10", title: "Boundless Explorer", desc: "Start 10 different roadmaps.", icon: "Globe", color: "from-violet-400 to-fuchsia-600" },
  { id: "polymath", title: "Polymath", desc: "Complete topics in 15+ roadmaps.", icon: "BookOpen", color: "from-teal-400 to-cyan-600" }
];

export function useLocalStorage() {
  const [completions, setCompletions] = useState(() => {
    const saved = localStorage.getItem("cloudpath_completions");
    return saved ? JSON.parse(saved) : {};
  });

  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("cloudpath_notes");
    return saved ? JSON.parse(saved) : {};
  });

  const [streak, setStreak] = useState(() => {
    const saved = localStorage.getItem("cloudpath_streak");
    return saved ? JSON.parse(saved) : { currentStreak: 0, maxStreak: 0, lastActiveDate: null };
  });

  const [badges, setBadges] = useState([]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("cloudpath_completions", JSON.stringify(completions));
    checkBadges();
  }, [completions]);

  useEffect(() => {
    localStorage.setItem("cloudpath_notes", JSON.stringify(notes));
    checkBadges();
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("cloudpath_streak", JSON.stringify(streak));
  }, [streak]);

  // Dynamically verify active streak (e.g., has the streak expired because they didn't study yesterday?)
  useEffect(() => {
    if (streak.lastActiveDate) {
      const today = new Date().toDateString();
      const lastActive = new Date(streak.lastActiveDate).toDateString();
      if (today !== lastActive) {
        const timeDiff = new Date(today).getTime() - new Date(lastActive).getTime();
        const dayDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        if (dayDiff > 1) {
          // Reset current streak to 0 but keep maxStreak
          setStreak(prev => ({
            ...prev,
            currentStreak: 0
          }));
        }
      }
    }
  }, []);

  // Call on any app visit (not just completions) to maintain streak
  const recordVisit = () => {
    const today = new Date().toDateString();
    setStreak(prev => {
      let currentStreak = prev.currentStreak;
      let maxStreak = prev.maxStreak;
      const lastActiveDate = prev.lastActiveDate;

      if (!lastActiveDate) {
        currentStreak = 1;
      } else {
        const lastActive = new Date(lastActiveDate).toDateString();
        if (today === lastActive) {
          return prev;
        }
        const dayDiff = Math.floor((new Date(today).getTime() - new Date(lastActive).getTime()) / (1000 * 60 * 60 * 24));
        if (dayDiff === 1) {
          currentStreak += 1;
        } else {
          currentStreak = 1;
        }
      }

      if (currentStreak > maxStreak) maxStreak = currentStreak;
      return { currentStreak, maxStreak, lastActiveDate: new Date().toISOString() };
    });
  };

  // Update learning streak logic
  const recordActivity = () => {
    const today = new Date().toDateString();
    
    setStreak(prev => {
      let currentStreak = prev.currentStreak;
      let maxStreak = prev.maxStreak;
      const lastActiveDate = prev.lastActiveDate;

      if (!lastActiveDate) {
        currentStreak = 1;
      } else {
        const lastActive = new Date(lastActiveDate).toDateString();
        if (today === lastActive) {
          // Already logged active today
          return prev;
        }

        const timeDiff = new Date(today).getTime() - new Date(lastActive).getTime();
        const dayDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

        if (dayDiff === 1) {
          // Active consecutive day
          currentStreak += 1;
        } else {
          // Streak broken
          currentStreak = 1;
        }
      }

      if (currentStreak > maxStreak) {
        maxStreak = currentStreak;
      }

      return {
        currentStreak,
        maxStreak,
        lastActiveDate: new Date().toISOString()
      };
    });
  };

  // Mark a node as complete/incomplete
  const toggleNodeCompletion = (roadmapId, nodeId) => {
    setCompletions(prev => {
      const roadmapCompletions = prev[roadmapId] ? { ...prev[roadmapId] } : {};
      
      if (roadmapCompletions[nodeId]) {
        delete roadmapCompletions[nodeId];
      } else {
        roadmapCompletions[nodeId] = true;
        // Only record active streak on completion
        recordActivity();
      }

      return {
        ...prev,
        [roadmapId]: roadmapCompletions
      };
    });
  };

  // Save a custom study note
  const saveNodeNote = (nodeId, noteContent) => {
    setNotes(prev => {
      const updated = { ...prev };
      if (!noteContent || noteContent.trim() === "") {
        delete updated[nodeId];
      } else {
        updated[nodeId] = noteContent;
      }
      return updated;
    });
  };

  // Get percentage completion for a single roadmap
  const getRoadmapProgress = (roadmapId) => {
    const roadmap = roadmapsData[roadmapId];
    if (!roadmap) return 0;
    
    let totalNodes = 0;
    roadmap.sections.forEach(sec => {
      totalNodes += sec.nodes.length;
    });

    if (totalNodes === 0) return 0;

    const completedCount = completions[roadmapId] ? Object.keys(completions[roadmapId]).length : 0;
    return Math.round((completedCount / totalNodes) * 100);
  };

  // Helper stats for dashboard
  const getGlobalStats = () => {
    let totalNodes = 0;
    let completedNodes = 0;

    Object.keys(roadmapsData).forEach(roadmapId => {
      const roadmap = roadmapsData[roadmapId];
      roadmap.sections.forEach(sec => {
        totalNodes += sec.nodes.length;
      });
      if (completions[roadmapId]) {
        completedNodes += Object.keys(completions[roadmapId]).length;
      }
    });

    const overallPercentage = totalNodes > 0 ? Math.round((completedNodes / totalNodes) * 100) : 0;

    // Recently completed (nodes list)
    const recentActivity = [];
    Object.keys(completions).forEach(roadmapId => {
      const rId = roadmapsData[roadmapId];
      if (!rId) return;
      Object.keys(completions[roadmapId]).forEach(nodeId => {
        // Find node name
        let foundNode = null;
        rId.sections.forEach(sec => {
          const n = sec.nodes.find(x => x.id === nodeId);
          if (n) foundNode = n;
        });

        if (foundNode) {
          recentActivity.push({
            nodeId,
            nodeTitle: foundNode.title,
            roadmapId,
            roadmapTitle: rId.title,
            completedAt: new Date().toDateString() // approximate
          });
        }
      });
    });

    return {
      totalNodes,
      completedNodes,
      overallPercentage,
      recentActivity: recentActivity.slice(-5).reverse(), // last 5 items
      streak
    };
  };

  // Award achievements based on rules
  const checkBadges = () => {
    const unlocked = [];
    
    let totalCompleted = 0;
    const roadmapsStarted = new Set();

    Object.keys(completions).forEach(rId => {
      const keys = Object.keys(completions[rId] || {});
      if (keys.length > 0) {
        totalCompleted += keys.length;
        roadmapsStarted.add(rId);
      }
    });

    if (totalCompleted >= 1) unlocked.push("first-step");
    if (Object.keys(notes).length >= 3) unlocked.push("note-taker");
    if (totalCompleted >= 10) unlocked.push("completionist-10");
    if (totalCompleted >= 25) unlocked.push("completionist-25");
    if (totalCompleted >= 50) unlocked.push("completionist-50");
    if (totalCompleted >= 100) unlocked.push("completionist-100");
    if (streak.currentStreak >= 7) unlocked.push("streak-7");
    if (streak.currentStreak >= 30) unlocked.push("streak-30");
    if (roadmapsStarted.size >= 3) unlocked.push("explorer-3");
    if (roadmapsStarted.size >= 5) unlocked.push("explorer-5");
    if (roadmapsStarted.size >= 10) unlocked.push("explorer-10");
    if (roadmapsStarted.size >= 15) unlocked.push("polymath");

    const finalBadges = BADGES_LIST.filter(b => unlocked.includes(b.id));
    setBadges(finalBadges);
  };

  return {
    completions,
    notes,
    streak,
    badges,
    allBadges: BADGES_LIST,
    toggleNodeCompletion,
    saveNodeNote,
    getRoadmapProgress,
    getGlobalStats,
    recordVisit
  };
}
