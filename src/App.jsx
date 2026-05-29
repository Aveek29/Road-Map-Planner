import React, { useState, lazy, Suspense, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { Sidebar } from "./components/Sidebar";
import { ParticlesBackground } from "./components/ParticlesBackground";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Compass } from "lucide-react";

const Home = lazy(() => import("./pages/Home").then(m => ({ default: m.Home })));
const Roadmaps = lazy(() => import("./pages/Roadmaps").then(m => ({ default: m.Roadmaps })));
const RoadmapViewer = lazy(() => import("./pages/RoadmapViewer").then(m => ({ default: m.RoadmapViewer })));
const Dashboard = lazy(() => import("./pages/Dashboard").then(m => ({ default: m.Dashboard })));
const About = lazy(() => import("./pages/About").then(m => ({ default: m.About })));

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [selectedRoadmapId, setSelectedRoadmapId] = useState("frontend");

  const {
    completions,
    notes,
    streak,
    badges,
    allBadges,
    toggleNodeCompletion,
    saveNodeNote,
    getRoadmapProgress,
    getGlobalStats,
    recordVisit
  } = useLocalStorage();

  const globalStats = getGlobalStats();

  useEffect(() => { recordVisit(); }, []);

  const PageLoader = () => (
    <div className="flex items-center justify-center py-32">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-xl accent-grad animate-pulse flex items-center justify-center">
          <Compass size={22} className="text-slate-950" />
        </div>
        <p className="text-xs text-slate-500 font-bold tracking-widest uppercase animate-pulse">Loading...</p>
      </div>
    </div>
  );

  const renderPage = () => {
    switch (activePage) {
      case "home":
        return (
          <Home
            setActivePage={setActivePage}
            setSelectedRoadmapId={setSelectedRoadmapId}
            streak={globalStats.streak}
          />
        );
      case "roadmaps":
        return (
          <Roadmaps
            setActivePage={setActivePage}
            setSelectedRoadmapId={setSelectedRoadmapId}
            getRoadmapProgress={getRoadmapProgress}
          />
        );
      case "roadmap-viewer":
        return (
          <RoadmapViewer
            activeRoadmapId={selectedRoadmapId}
            setActivePage={setActivePage}
            completions={completions}
            toggleNodeCompletion={toggleNodeCompletion}
            notes={notes}
            saveNodeNote={saveNodeNote}
          />
        );
      case "dashboard":
        return (
          <Dashboard
            completions={completions}
            notes={notes}
            streak={globalStats.streak}
            badges={badges}
            allBadges={allBadges}
            getRoadmapProgress={getRoadmapProgress}
            setActivePage={setActivePage}
            setSelectedRoadmapId={setSelectedRoadmapId}
          />
        );
      case "about":
        return <About />;
      default:
        return <Home setActivePage={setActivePage} setSelectedRoadmapId={setSelectedRoadmapId} streak={globalStats.streak} />;
    }
  };

  return (
    <ThemeProvider>
    <div className="relative min-h-screen bg-[var(--bg-primary)] font-sans text-[var(--text-primary)]">
      <ParticlesBackground />
 
      <div className="relative z-10 flex min-h-screen">
        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
          streak={globalStats.streak}
          setSelectedRoadmapId={setSelectedRoadmapId}
        />

        <main className="flex-1 w-full px-4 md:px-8 py-6 md:py-10 transition-all duration-300 md:pl-[288px] pt-24 md:pt-10 pb-24 md:pb-10 min-w-0">
          <div className="max-w-6xl mx-auto">
              <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                <Suspense fallback={<PageLoader />}>
                  {renderPage()}
                </Suspense>
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      <footer className="relative z-10 text-center py-4 md:pl-[288px]">
        <p className="text-[10px] text-slate-500 font-semibold tracking-wider">
          Made by <a href="https://github.com/aveek29" target="_blank" rel="noopener noreferrer" className="hover-accent transition-colors">aveek29</a>
        </p>
      </footer>
    </div>
    </ThemeProvider>
  );
}
