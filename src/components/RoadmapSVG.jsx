import React, { memo } from "react";
import { CheckCircle2, Lock, Flame, Award, BookOpen, AlertCircle } from "lucide-react";

// Spatial mapping of coordinates (x, y as percentages) for each node per roadmap
const spatialLayouts = {
  java: {
    "java-basics": { x: 50, y: 12 },
    "java-oop": { x: 50, y: 32 },
    "java-collections": { x: 30, y: 56 },
    "java-multithreading": { x: 70, y: 56 },
    "spring-boot": { x: 50, y: 84 },
    connections: [
      { from: "java-basics", to: "java-oop" },
      { from: "java-oop", to: "java-collections" },
      { from: "java-oop", to: "java-multithreading" },
      { from: "java-collections", to: "spring-boot" },
      { from: "java-multithreading", to: "spring-boot" }
    ]
  },
  aws: {
    "cloud-basics": { x: 50, y: 12 },
    "aws-iam": { x: 50, y: 28 },
    "aws-ec2": { x: 30, y: 50 },
    "aws-s3": { x: 70, y: 50 },
    "aws-vpc": { x: 30, y: 76 },
    "aws-lambda": { x: 70, y: 76 },
    connections: [
      { from: "cloud-basics", to: "aws-iam" },
      { from: "aws-iam", to: "aws-ec2" },
      { from: "aws-iam", to: "aws-s3" },
      { from: "aws-ec2", to: "aws-vpc" },
      { from: "aws-s3", to: "aws-lambda" }
    ]
  },
  frontend: {
    "fe-html-css": { x: 50, y: 12 },
    "fe-js": { x: 50, y: 28 },
    "fe-git": { x: 30, y: 50 },
    "fe-tailwind": { x: 70, y: 50 },
    "fe-react": { x: 50, y: 72 },
    "fe-hosting": { x: 50, y: 88 },
    connections: [
      { from: "fe-html-css", to: "fe-js" },
      { from: "fe-js", to: "fe-git" },
      { from: "fe-js", to: "fe-tailwind" },
      { from: "fe-git", to: "fe-react" },
      { from: "fe-tailwind", to: "fe-react" },
      { from: "fe-react", to: "fe-hosting" }
    ]
  },
  devops: {
    "devops-linux": { x: 50, y: 12 },
    "devops-git": { x: 50, y: 28 },
    "devops-cicd": { x: 30, y: 50 },
    "devops-docker": { x: 70, y: 50 },
    "devops-kubernetes": { x: 30, y: 76 },
    "devops-monitoring": { x: 70, y: 76 },
    connections: [
      { from: "devops-linux", to: "devops-git" },
      { from: "devops-git", to: "devops-cicd" },
      { from: "devops-git", to: "devops-docker" },
      { from: "devops-cicd", to: "devops-kubernetes" },
      { from: "devops-docker", to: "devops-monitoring" }
    ]
  },
  python: {
    "py-syntax": { x: 50, y: 12 },
    "py-control": { x: 50, y: 28 },
    "py-dsa": { x: 30, y: 50 },
    "py-oop": { x: 70, y: 50 },
    "py-frameworks": { x: 30, y: 76 },
    "py-data-science": { x: 70, y: 76 },
    connections: [
      { from: "py-syntax", to: "py-control" },
      { from: "py-control", to: "py-dsa" },
      { from: "py-control", to: "py-oop" },
      { from: "py-dsa", to: "py-frameworks" },
      { from: "py-oop", to: "py-data-science" }
    ]
  },
  backend: {
    "be-http": { x: 50, y: 12 },
    "be-node": { x: 50, y: 28 },
    "be-sql": { x: 30, y: 50 },
    "be-orm": { x: 70, y: 50 },
    "be-auth": { x: 30, y: 76 },
    "be-deploy": { x: 70, y: 76 },
    connections: [
      { from: "be-http", to: "be-node" },
      { from: "be-node", to: "be-sql" },
      { from: "be-node", to: "be-orm" },
      { from: "be-sql", to: "be-auth" },
      { from: "be-orm", to: "be-deploy" }
    ]
  },
  "system-design": {
    "sd-basics": { x: 50, y: 12 },
    "sd-loadbalancers": { x: 50, y: 28 },
    "sd-caching": { x: 30, y: 50 },
    "sd-databases": { x: 70, y: 50 },
    "sd-microservices": { x: 30, y: 76 },
    "sd-case-studies": { x: 70, y: 76 },
    connections: [
      { from: "sd-basics", to: "sd-loadbalancers" },
      { from: "sd-loadbalancers", to: "sd-caching" },
      { from: "sd-loadbalancers", to: "sd-databases" },
      { from: "sd-caching", to: "sd-microservices" },
      { from: "sd-databases", to: "sd-case-studies" }
    ]
  },
  mobile: {
    "mobile-js-ts": { x: 50, y: 12 },
    "mobile-rn-basics": { x: 50, y: 28 },
    "mobile-state": { x: 30, y: 50 },
    "mobile-api": { x: 70, y: 50 },
    "mobile-push": { x: 30, y: 76 },
    "mobile-deploy": { x: 70, y: 76 },
    connections: [
      { from: "mobile-js-ts", to: "mobile-rn-basics" },
      { from: "mobile-rn-basics", to: "mobile-state" },
      { from: "mobile-rn-basics", to: "mobile-api" },
      { from: "mobile-state", to: "mobile-push" },
      { from: "mobile-api", to: "mobile-deploy" }
    ]
  },
  go: {
    "go-syntax": { x: 50, y: 14 }, "go-concurrency": { x: 50, y: 32 },
    "go-http": { x: 30, y: 58 }, "go-cli": { x: 70, y: 58 },
    connections: [
      { from: "go-syntax", to: "go-concurrency" },
      { from: "go-concurrency", to: "go-http" },
      { from: "go-concurrency", to: "go-cli" }
    ]
  },
  rust: {
    "rust-ownership": { x: 50, y: 14 }, "rust-types": { x: 50, y: 32 },
    "rust-unsafe": { x: 30, y: 58 }, "rust-async": { x: 70, y: 58 },
    connections: [
      { from: "rust-ownership", to: "rust-types" },
      { from: "rust-types", to: "rust-unsafe" },
      { from: "rust-types", to: "rust-async" }
    ]
  },
  cpp: {
    "c-syntax": { x: 50, y: 14 }, "c-memory": { x: 50, y: 32 },
    "cpp-basics": { x: 30, y: 58 }, "cpp-modern": { x: 70, y: 58 },
    connections: [
      { from: "c-syntax", to: "c-memory" },
      { from: "c-memory", to: "cpp-basics" },
      { from: "c-memory", to: "cpp-modern" }
    ]
  },
  typescript: {
    "ts-types": { x: 50, y: 14 }, "ts-advanced": { x: 50, y: 32 },
    "ts-config": { x: 30, y: 58 }, "ts-ecosystem": { x: 70, y: 58 },
    connections: [
      { from: "ts-types", to: "ts-advanced" },
      { from: "ts-advanced", to: "ts-config" },
      { from: "ts-advanced", to: "ts-ecosystem" }
    ]
  },
  kubernetes: {
    "k8s-concepts": { x: 50, y: 14 }, "k8s-config": { x: 50, y: 32 },
    "k8s-networking": { x: 30, y: 58 }, "k8s-monitoring": { x: 70, y: 58 },
    connections: [
      { from: "k8s-concepts", to: "k8s-config" },
      { from: "k8s-config", to: "k8s-networking" },
      { from: "k8s-config", to: "k8s-monitoring" }
    ]
  },
  docker: {
    "docker-core": { x: 50, y: 14 }, "docker-compose": { x: 50, y: 32 },
    "docker-registry": { x: 30, y: 58 }, "docker-orch": { x: 70, y: 58 },
    connections: [
      { from: "docker-core", to: "docker-compose" },
      { from: "docker-compose", to: "docker-registry" },
      { from: "docker-compose", to: "docker-orch" }
    ]
  },
  linux: {
    "linux-cli": { x: 50, y: 14 }, "linux-shell": { x: 50, y: 32 },
    "linux-services": { x: 30, y: 58 }, "linux-security": { x: 70, y: 58 },
    connections: [
      { from: "linux-cli", to: "linux-shell" },
      { from: "linux-shell", to: "linux-services" },
      { from: "linux-shell", to: "linux-security" }
    ]
  },
  sql: {
    "sql-queries": { x: 50, y: 14 }, "sql-design": { x: 50, y: 32 },
    "sql-perf": { x: 30, y: 58 }, "sql-transactions": { x: 70, y: 58 },
    connections: [
      { from: "sql-queries", to: "sql-design" },
      { from: "sql-design", to: "sql-perf" },
      { from: "sql-design", to: "sql-transactions" }
    ]
  },
  nodejs: {
    "node-event": { x: 50, y: 14 }, "node-streams": { x: 50, y: 32 },
    "node-express": { x: 30, y: 58 }, "node-scale": { x: 70, y: 58 },
    connections: [
      { from: "node-event", to: "node-streams" },
      { from: "node-streams", to: "node-express" },
      { from: "node-streams", to: "node-scale" }
    ]
  },
  graphql: {
    "gql-schema": { x: 50, y: 14 }, "gql-resolvers": { x: 50, y: 32 },
    "gql-auth": { x: 30, y: 58 }, "gql-tools": { x: 70, y: 58 },
    connections: [
      { from: "gql-schema", to: "gql-resolvers" },
      { from: "gql-resolvers", to: "gql-auth" },
      { from: "gql-resolvers", to: "gql-tools" }
    ]
  },
  machinelearning: {
    "ml-math": { x: 50, y: 14 }, "ml-supervised": { x: 50, y: 32 },
    "ml-unsupervised": { x: 30, y: 58 }, "ml-nn": { x: 70, y: 58 },
    connections: [
      { from: "ml-math", to: "ml-supervised" },
      { from: "ml-supervised", to: "ml-unsupervised" },
      { from: "ml-supervised", to: "ml-nn" }
    ]
  },
  datascience: {
    "ds-pandas": { x: 50, y: 14 }, "ds-viz": { x: 50, y: 32 },
    "ds-statistics": { x: 30, y: 58 }, "ds-bigdata": { x: 70, y: 58 },
    connections: [
      { from: "ds-pandas", to: "ds-viz" },
      { from: "ds-viz", to: "ds-statistics" },
      { from: "ds-viz", to: "ds-bigdata" }
    ]
  },
  aiengineering: {
    "ai-prompt": { x: 50, y: 14 }, "ai-langchain": { x: 50, y: 32 },
    "ai-llmops": { x: 30, y: 58 }, "ai-ethics": { x: 70, y: 58 },
    connections: [
      { from: "ai-prompt", to: "ai-langchain" },
      { from: "ai-langchain", to: "ai-llmops" },
      { from: "ai-langchain", to: "ai-ethics" }
    ]
  },
  cybersecurity: {
    "sec-networks": { x: 50, y: 14 }, "sec-web": { x: 50, y: 32 },
    "sec-ethical": { x: 30, y: 58 }, "sec-cloud": { x: 70, y: 58 },
    connections: [
      { from: "sec-networks", to: "sec-web" },
      { from: "sec-web", to: "sec-ethical" },
      { from: "sec-web", to: "sec-cloud" }
    ]
  },
  blockchain: {
    "bc-concepts": { x: 50, y: 14 }, "bc-ethereum": { x: 50, y: 32 },
    "bc-dapps": { x: 30, y: 58 }, "bc-security": { x: 70, y: 58 },
    connections: [
      { from: "bc-concepts", to: "bc-ethereum" },
      { from: "bc-ethereum", to: "bc-dapps" },
      { from: "bc-ethereum", to: "bc-security" }
    ]
  },
  gamedev: {
    "game-math": { x: 50, y: 14 }, "game-unity": { x: 50, y: 32 },
    "game-graphics": { x: 30, y: 58 }, "game-multiplayer": { x: 70, y: 58 },
    connections: [
      { from: "game-math", to: "game-unity" },
      { from: "game-unity", to: "game-graphics" },
      { from: "game-unity", to: "game-multiplayer" }
    ]
  },
  dotnet: {
    "dotnet-csharp": { x: 50, y: 14 }, "dotnet-asp": { x: 50, y: 32 },
    "dotnet-ef": { x: 30, y: 58 }, "dotnet-cloud": { x: 70, y: 58 },
    connections: [
      { from: "dotnet-csharp", to: "dotnet-asp" },
      { from: "dotnet-asp", to: "dotnet-ef" },
      { from: "dotnet-asp", to: "dotnet-cloud" }
    ]
  },
  reactdeep: {
    "react-rendering": { x: 50, y: 14 }, "react-performance": { x: 50, y: 32 },
    "react-state": { x: 30, y: 58 }, "react-ssr": { x: 70, y: 58 },
    connections: [
      { from: "react-rendering", to: "react-performance" },
      { from: "react-performance", to: "react-state" },
      { from: "react-performance", to: "react-ssr" }
    ]
  },
  testing: {
    "test-types": { x: 50, y: 14 }, "test-unit": { x: 50, y: 32 },
    "test-e2e": { x: 30, y: 58 }, "test-perf": { x: 70, y: 58 },
    connections: [
      { from: "test-types", to: "test-unit" },
      { from: "test-unit", to: "test-e2e" },
      { from: "test-unit", to: "test-perf" }
    ]
  },
  softwaredesign: {
    "sd-solid": { x: 50, y: 14 }, "sd-patterns": { x: 50, y: 32 },
    "sd-architectures": { x: 30, y: 58 }, "sd-agile": { x: 70, y: 58 },
    connections: [
      { from: "sd-solid", to: "sd-patterns" },
      { from: "sd-patterns", to: "sd-architectures" },
      { from: "sd-patterns", to: "sd-agile" }
    ]
  },
  kotlin: {
    "kt-syntax": { x: 50, y: 14 }, "kt-android": { x: 50, y: 32 },
    connections: [{ from: "kt-syntax", to: "kt-android" }]
  },
  swift: {
    "sw-syntax": { x: 50, y: 14 }, "swift-ui": { x: 50, y: 32 },
    connections: [{ from: "sw-syntax", to: "swift-ui" }]
  },
  flutter: {
    "fl-dart": { x: 50, y: 14 }, "fl-widgets": { x: 50, y: 32 },
    connections: [{ from: "fl-dart", to: "fl-widgets" }]
  },
  elixir: {
    "ex-syntax": { x: 50, y: 14 }, "ex-otp": { x: 50, y: 32 },
    connections: [{ from: "ex-syntax", to: "ex-otp" }]
  },
  computernetworks: {
    "net-layers": { x: 50, y: 14 }, "net-protocols": { x: 50, y: 32 },
    connections: [{ from: "net-layers", to: "net-protocols" }]
  },
  operating: {
    "os-process": { x: 50, y: 14 }, "os-memory": { x: 50, y: 32 },
    connections: [{ from: "os-process", to: "os-memory" }]
  },
  compiler: {
    "comp-lex": { x: 50, y: 14 }, "comp-sem": { x: 50, y: 32 },
    connections: [{ from: "comp-lex", to: "comp-sem" }]
  },
  computerarchitecture: {
    "arch-cpu": { x: 50, y: 14 }, "arch-memory": { x: 50, y: 32 },
    connections: [{ from: "arch-cpu", to: "arch-memory" }]
  },
  api: {
    "api-rest": { x: 50, y: 14 }, "api-gateway": { x: 50, y: 32 },
    connections: [{ from: "api-rest", to: "api-gateway" }]
  },
  techwriting: {
    "tw-docs": { x: 50, y: 14 }, "tw-tools": { x: 50, y: 32 },
    connections: [{ from: "tw-docs", to: "tw-tools" }]
  },
  scala: {
    "sc-syntax": { x: 50, y: 14 }, "sc-ecosystem": { x: 50, y: 32 },
    connections: [{ from: "sc-syntax", to: "sc-ecosystem" }]
  },
  rlang: {
    "r-syntax": { x: 50, y: 14 }, "r-stats": { x: 50, y: 32 },
    connections: [{ from: "r-syntax", to: "r-stats" }]
  },
  messaging: {
    "mq-concepts": { x: 50, y: 14 }, "mq-tech": { x: 50, y: 32 },
    connections: [{ from: "mq-concepts", to: "mq-tech" }]
  },
  webassembly: {
    "wasm-concepts": { x: 50, y: 14 }, "wasm-wasi": { x: 50, y: 32 },
    connections: [{ from: "wasm-concepts", to: "wasm-wasi" }]
  },
  embedded: {
    "emb-c": { x: 50, y: 14 }, "emb-rtos": { x: 50, y: 32 },
    connections: [{ from: "emb-c", to: "emb-rtos" }]
  },
  unreal: {
    "ure-blueprints": { x: 50, y: 14 }, "ure-rendering": { x: 50, y: 32 },
    connections: [{ from: "ure-blueprints", to: "ure-rendering" }]
  },
  uxdesign: {
    "ux-research": { x: 50, y: 14 }, "ux-prototype": { x: 50, y: 32 },
    connections: [{ from: "ux-research", to: "ux-prototype" }]
  },
  productmanagement: {
    "pm-strategy": { x: 50, y: 14 }, "pm-delivery": { x: 50, y: 32 },
    connections: [{ from: "pm-strategy", to: "pm-delivery" }]
  },
  matlab: {
    "mat-num": { x: 50, y: 14 }, "mat-simulink": { x: 50, y: 32 },
    connections: [{ from: "mat-num", to: "mat-simulink" }]
  },
  powershell: {
    "ps-bash": { x: 50, y: 14 }, "ps-adv": { x: 50, y: 32 },
    connections: [{ from: "ps-bash", to: "ps-adv" }]
  },
  wordpress: {
    "wp-themes": { x: 50, y: 14 }, "wp-headless": { x: 50, y: 32 },
    connections: [{ from: "wp-themes", to: "wp-headless" }]
  },
  lowcode: {
    "lc-platforms": { x: 50, y: 14 }, "lc-automation": { x: 50, y: 32 },
    connections: [{ from: "lc-platforms", to: "lc-automation" }]
  },
  sre: {
    "sre-principles": { x: 50, y: 14 }, "sre-practices": { x: 50, y: 32 },
    connections: [{ from: "sre-principles", to: "sre-practices" }]
  },
  dsa: {
    "dsa-complexity": { x: 50, y: 14 },
    "dsa-arrays": { x: 30, y: 44 },
    "dsa-lists": { x: 70, y: 44 },
    "dsa-trees": { x: 30, y: 76 },
    "dsa-dp": { x: 70, y: 76 },
    connections: [
      { from: "dsa-complexity", to: "dsa-arrays" },
      { from: "dsa-complexity", to: "dsa-lists" },
      { from: "dsa-arrays", to: "dsa-trees" },
      { from: "dsa-lists", to: "dsa-dp" }
    ]
  }
};

export const RoadmapSVG = memo(function RoadmapSVG({ roadmapId, completions, onNodeClick, activeNodeId }) {
  const layout = spatialLayouts[roadmapId];
  if (!layout) return <div className="text-center p-8 text-slate-500">Layout not found</div>;

  // Flattened ordered node list for mobile fallback (sequential flow)
  const mobileNodeSequence = Object.keys(layout).filter(k => k !== "connections");

  const isNodeCompleted = (nodeId) => {
    return completions[roadmapId] && completions[roadmapId][nodeId];
  };

  const getDifficultyColor = (diff) => {
    switch (diff?.toLowerCase()) {
      case "beginner": return "text-emerald-400 border-emerald-500/30 bg-emerald-500/5";
      case "intermediate": return "text-amber-400 border-amber-500/30 bg-amber-500/5";
      case "advanced": return "text-rose-400 border-rose-500/30 bg-rose-500/5";
      default: return "text-slate-400 border-slate-500/30 bg-slate-500/5";
    }
  };

  return (
    <div className="w-full relative min-h-[640px] md:min-h-[800px] bg-slate-950/40 border border-slate-800/80 rounded-2xl p-4 md:p-8 backdrop-blur-xl">
      {/* 1. Desktop Canvas Layout (>=768px) */}
      <div className="hidden md:block absolute inset-0">
        {/* SVG Drawing Layer */}
        <svg className="w-full h-full pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cyan-indigo" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
            <linearGradient id="grey-line" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>
          {layout.connections.map((c, i) => {
            const fromNode = layout[c.from];
            const toNode = layout[c.to];
            if (!fromNode || !toNode) return null;

            const fromCompleted = isNodeCompleted(c.from);
            const toCompleted = isNodeCompleted(c.to);
            const isConnectionActive = fromCompleted && toCompleted;

            // Draw beautiful cubic bezier curved lines
            const fromX = `${fromNode.x}%`;
            const fromY = `${fromNode.y}%`;
            const toX = `${toNode.x}%`;
            const toY = `${toNode.y}%`;

            // Calculate control points for smooth S-curves
            const xDelta = toNode.x - fromNode.x;
            const yDelta = toNode.y - fromNode.y;

            // If drawing horizontal curve
            const controlOffset = yDelta * 0.4;
            const pathData = `M ${fromNode.x} ${fromNode.y} C ${fromNode.x} ${fromNode.y + controlOffset}, ${toNode.x} ${toNode.y - controlOffset}, ${toNode.x} ${toNode.y}`;

            return (
              <g key={i}>
                {/* Background Shadow line */}
                <path
                  d={pathData}
                  fill="none"
                  stroke={isConnectionActive ? "rgba(34,211,238,0.15)" : "#0f172a"}
                  strokeWidth="8"
                  style={{ vectorEffect: "non-scaling-stroke" }}
                  className="transition-all duration-300"
                />
                {/* Visual Connection line */}
                <path
                  d={pathData}
                  fill="none"
                  stroke={isConnectionActive ? "url(#cyan-indigo)" : "#334155"}
                  strokeWidth={isConnectionActive ? "3.5" : "2.5"}
                  style={{ vectorEffect: "non-scaling-stroke" }}
                  className={`transition-all duration-300 ${
                    isConnectionActive ? "active-pulse-path accent glow-complete drop-shadow-[0_0_8px_rgba(var(--a-4r),0.6)]" : "svg-connection-line"
                  }`}
                />
              </g>
            );
          })}
        </svg>

        {/* HTML Node Elements layered absolute position */}
        {Object.keys(layout).map((nodeId) => {
          if (nodeId === "connections") return null;
          const nodeCoord = layout[nodeId];
          const completed = isNodeCompleted(nodeId);
          const active = activeNodeId === nodeId;

          // Find node object
          return (
            <div
              key={nodeId}
              style={{
                left: `${nodeCoord.x}%`,
                top: `${nodeCoord.y}%`,
                transform: "translate(-50%, -50%)"
              }}
              onClick={() => onNodeClick(nodeId)}
              className="absolute z-10 cursor-pointer group"
            >
              {/* Pulsing ring outer shell */}
              <div 
                className={`absolute inset-0 rounded-full transition-all duration-500 scale-125 ${
                    completed
                      ? "accent-complete-bg animate-ping"
                      : active
                      ? "accent-active-bg animate-pulse border accent-active-border"
                    : "group-hover:bg-slate-800/40 border border-transparent"
                }`}
              />

              {/* Node Card Core */}
              <div 
                className={`relative flex items-center justify-center w-16 h-16 rounded-2xl border-2 transition-all duration-300 ${
                    completed
                      ? "bg-slate-900 accent-complete-border glow-complete"
                      : active
                      ? "bg-slate-800 accent-active-border shadow-xl accent-ring scale-105"
                    : "bg-slate-950 border-slate-800 group-hover:border-slate-600 hover:scale-105"
                }`}
              >
                {completed ? (
                  <CheckCircle2 className="accent animate-pulse" size={26} />
                ) : active ? (
                  <Flame className="accent-active" size={26} />
                ) : (
                  <BookOpen className="text-slate-400 group-hover:text-slate-200" size={22} />
                )}
              </div>

              {/* Floating label */}
              <div className="absolute top-[72px] left-1/2 transform -translate-x-1/2 w-48 text-center pointer-events-none">
                <span 
                  className={`text-xs font-bold block transition-colors duration-200 ${
                    completed
                      ? "accent font-semibold"
                      : active
                      ? "accent-active font-extrabold"
                      : "text-slate-300 group-hover:text-white"
                  }`}
                >
                  {nodeId.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. Mobile Responsive Fallback Layout (<768px) */}
      <div className="md:hidden flex flex-col gap-6">
        <div className="flex items-center gap-2 mb-2 bg-slate-900/50 border border-slate-800/80 rounded-xl p-3">
          <AlertCircle size={16} className="accent" />
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Tap nodes below to view guides & track</span>
        </div>

        {mobileNodeSequence.map((nodeId, index) => {
          const completed = isNodeCompleted(nodeId);
          const active = activeNodeId === nodeId;
          const label = nodeId.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

          return (
            <div key={nodeId} className="relative flex items-center">
              {/* Connector line between mobile items */}
              {index < mobileNodeSequence.length - 1 && (
                <div 
                  className={`absolute left-6 top-12 bottom-[-16px] w-[2px] z-0 ${
                    completed && isNodeCompleted(mobileNodeSequence[index + 1])
                      ? "accent-grad glow-accent"
                      : "bg-slate-800"
                  }`}
                />
              )}

              {/* Mobile Timeline Row */}
              <div 
                onClick={() => onNodeClick(nodeId)}
                className={`relative flex items-center gap-4 p-4 w-full rounded-2xl border transition-all duration-300 z-10 ${
                  completed
                    ? "bg-slate-900/80 accent-border glow-accent"
                    : active
                    ? "bg-slate-800 accent-active-border shadow-md accent-ring"
                    : "bg-slate-950 border-slate-900 hover:border-slate-800"
                }`}
              >
                {/* Node icon circle */}
                <div 
                  className={`flex items-center justify-center w-12 h-12 rounded-xl border-2 shrink-0 ${
                    completed
                      ? "bg-slate-950 accent-border accent"
                      : active
                      ? "bg-slate-900 accent-active-border accent-active"
                      : "bg-slate-950 border-slate-800 text-slate-500"
                  }`}
                >
                  {completed ? (
                    <CheckCircle2 size={20} />
                  ) : active ? (
                    <Flame size={20} />
                  ) : (
                    <BookOpen size={18} />
                  )}
                </div>

                {/* Node Label & Stats */}
                <div className="flex flex-col min-w-0">
                  <span 
                    className={`text-sm font-bold truncate tracking-wide ${
                      completed ? "accent" : active ? "accent-active" : "text-white"
                    }`}
                  >
                    {label}
                  </span>
                  <span className="text-[10px] text-slate-500 font-semibold uppercase mt-0.5 tracking-wider">
                    {completed ? "Completed" : active ? "Active Study Node" : "Incomplete"}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});
