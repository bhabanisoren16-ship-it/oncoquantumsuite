import React from "react";
import { Activity, Atom, Sparkles, ShieldCheck, Stethoscope } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  threshold: number;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, threshold }) => {
  const tabs = [
    { id: "inference", label: "Patient Inference & AI", icon: Stethoscope },
    { id: "benchmark", label: "Model Benchmarks", icon: Activity },
    { id: "quantum", label: "Quantum Circuit (4-Qubit)", icon: Atom },
    { id: "dataset", label: "Biomarker Dataset & PCA", icon: ShieldCheck },
  ];

  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Brand & Mission */}
          <div className="flex items-center space-x-3">
            <div className="h-11 w-11 shrink-0 rounded-xl bg-[#02040a] flex items-center justify-center shadow-lg shadow-purple-500/25 ring-1 ring-purple-400/40 overflow-hidden">
              <img
                src="/assets/logo-quantumpancreas.jpg"
                alt="QuantumPancreas AI Logo"
                className="h-full w-full object-cover scale-125"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset.fallback) {
                    target.dataset.fallback = "1";
                    target.src = "./assets/logo-quantumpancreas.jpg";
                  }
                }}
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <h1 className="text-base sm:text-lg font-bold text-slate-100 tracking-tight">
                  QuantumPancreas <span className="text-cyan-400 font-mono text-xs px-2 py-0.5 rounded-full bg-cyan-950/70 border border-cyan-800">4-QUBIT QML</span>
                </h1>
                <span className="inline-flex items-center text-xs text-amber-400 bg-amber-950/50 border border-amber-800/60 rounded px-1.5 py-0.5 font-medium">
                  Early Pancreatic Cancer
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Hybrid PennyLane VQC &bull; Debernardi Biomarkers (LYVE1, REG1B, TFF1) &bull; Gemini 3.8 Flash Explainability
              </p>
            </div>
          </div>

          {/* Quick Status & Navigation (Ordered: Status → Metric → Navigation) */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="bg-slate-900/90 border border-emerald-500/30 px-3 py-1.5 rounded-lg flex items-center space-x-2 text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)] shrink-0" />
              <span className="font-medium">Simulator Ready</span>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-lg flex items-center space-x-2">
              <span className="text-slate-400">Decision Threshold:</span>
              <span className="font-mono font-semibold text-cyan-400">{(threshold * 100).toFixed(0)}%</span>
            </div>
            <a
              href="../"
              className="bg-indigo-950/70 hover:bg-indigo-900/90 text-indigo-200 hover:text-white border border-indigo-600/60 px-2.5 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all shadow-sm"
              title="Return to Unified Oncology Suite Portal"
            >
              <span className="font-semibold">⬡ Suite Portal</span>
            </a>
            <a
              href="../oncoscan.html"
              className="bg-slate-900/90 hover:bg-slate-800 text-cyan-300 hover:text-cyan-200 border border-cyan-500/40 px-2.5 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all shadow-sm"
              title="Launch OncoScan AI Genomic Platform"
            >
              <span>⇄ OncoScan AI</span>
            </a>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex space-x-1 sm:space-x-2 mt-3 pt-2 border-t border-slate-900 overflow-x-auto scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-cyan-950 text-cyan-300 border border-cyan-700/60 shadow-sm shadow-cyan-950"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent"
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-cyan-400" : "text-slate-400"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
