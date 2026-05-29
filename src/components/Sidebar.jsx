import React, { useState, useEffect, memo } from "react";
import { Home, Compass, LayoutDashboard, Info, Flame, Search, Globe } from "lucide-react";
import { SearchModal } from "./SearchModal";
import { ThemePicker } from "./ThemePicker";


export const Sidebar = memo(function Sidebar({ activePage, setActivePage, streak, setSelectedRoadmapId }) {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(p => !p);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);
  const menuItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "roadmaps", label: "Roadmaps", icon: Compass },
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "about", label: "About", icon: Info }
  ];

  return (
    <>
      <aside className="hidden md:flex flex-col fixed top-4 left-4 bottom-4 w-64 bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 z-40 justify-between shadow-2xl">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActivePage("home")}>
            <div className="w-10 h-10 rounded-xl accent-grad flex items-center justify-center shadow-lg accent-ring">
              <Compass size={22} className="text-slate-950" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-wider">CloudPath</h1>
              <span className="text-xs font-semibold accent tracking-widest uppercase">Platform</span>
            </div>
          </div>

          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-4 px-4 py-3 rounded-xl border border-slate-800/60 bg-slate-900/40 text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all duration-300 group mb-2"
          >
            <Search size={18} className="group-hover:scale-110 transition-transform text-slate-500 hover-accent" />
            <span className="font-semibold text-sm tracking-wide flex-1 text-left">Search topics...</span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-500 font-bold uppercase tracking-wider">⌘K</span>
          </button>

          <nav className="flex flex-col gap-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id || (item.id === "roadmaps" && activePage === "roadmap-viewer");
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group ${
                    isActive
                      ? "accent-bg accent-border text-white shadow-inner"
                      : "border border-transparent text-slate-400 hover:text-white hover:bg-slate-800/50"
                  }`}
                >
                  <Icon 
                    size={20} 
                    className={`transition-transform duration-300 group-hover:scale-110 ${
                      isActive ? "accent drop-shadow-[0_0_8px_rgba(var(--a-4r),0.5)]" : "text-slate-400"
                    }`}
                  />
                  <span className="font-semibold text-sm tracking-wide">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-6">
          <ThemePicker />
          <div className="flex items-center justify-center gap-3 px-2">
            <a
              href="https://github.com/aveek29"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 hover:text-white transition-colors tracking-wider uppercase"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              GitHub
            </a>
            <span className="text-slate-700 select-none">|</span>
            <a
              href="https://aveekcloud-tech.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 hover:text-white transition-colors tracking-wider uppercase"
            >
              <Globe size={12} />
              Portfolio
            </a>
          </div>
          {streak && streak.currentStreak > 0 && (
            <div className="bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/30 rounded-xl p-3 flex items-center justify-between shadow-lg">
              <div className="flex items-center gap-2">
                <Flame className="text-orange-500 animate-pulse" size={20} />
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Learning Streak</span>
              </div>
              <span className="text-sm font-black text-orange-400">{streak.currentStreak} Days</span>
            </div>
          )}
        </div>
      </aside>

      <div className="md:hidden">
        <header className="fixed top-0 left-0 right-0 h-16 bg-slate-950/80 backdrop-blur-xl border-b border-slate-900 z-40 px-4 flex items-center justify-between">
          <div className="flex items-center gap-2" onClick={() => setActivePage("home")}>
            <div className="w-8 h-8 rounded-lg accent-grad flex items-center justify-center shadow-md">
              <Compass size={16} className="text-slate-950" />
            </div>
            <h1 className="text-md font-bold text-white tracking-wider">CloudPath</h1>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setSearchOpen(true)} className="text-slate-400 hover-accent">
              <Search size={18} />
            </button>

            {streak && streak.currentStreak > 0 && (
              <div className="flex items-center gap-1 bg-orange-500/10 border border-orange-500/30 rounded-full px-3 py-1">
                <Flame className="text-orange-500 animate-pulse" size={14} />
                <span className="text-xs font-bold text-orange-400">{streak.currentStreak}d</span>
              </div>
            )}
          </div>
        </header>

        <nav className="fixed bottom-0 left-0 right-0 h-16 bg-slate-900/90 backdrop-blur-2xl border-t border-slate-800/80 z-40 px-2 flex justify-around items-center">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id || (item.id === "roadmaps" && activePage === "roadmap-viewer");
            return (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={`flex flex-col items-center justify-center w-16 h-12 rounded-xl transition-all duration-300 ${
                  isActive ? "accent" : "text-slate-400"
                }`}
              >
                <Icon 
                  size={20} 
                  className={`transition-transform duration-200 ${
                    isActive ? "scale-110 drop-shadow-[0_0_8px_rgba(var(--a-4r),0.5)]" : "text-slate-400"
                  }`}
                />
                <span className="text-[10px] font-semibold mt-1 tracking-wide">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        setActivePage={setActivePage}
        setSelectedRoadmapId={setSelectedRoadmapId}
      />
    </>
  );
});
