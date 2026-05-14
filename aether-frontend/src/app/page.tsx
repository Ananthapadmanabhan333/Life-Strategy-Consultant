"use client";

import React, { useState, useEffect } from "react";
import { 
  TrendingUp, 
  Shield, 
  Zap, 
  Heart, 
  Brain, 
  Target, 
  Clock, 
  ArrowRight,
  Sparkles,
  Activity,
  DollarSign,
  Compass
} from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");
  const [simulationData, setSimulationData] = useState<any>(null);

  useEffect(() => {
    // Mock simulation data fetch - in reality, this calls our FastAPI backend
    fetch("http://localhost:8000/simulate_wealth")
      .then(res => res.json())
      .then(data => setSimulationData(data))
      .catch(err => console.error("Backend connection failed:", err));
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 md:p-8">
      {/* Header */}
      <header className="flex justify-between items-center mb-12 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center animate-glow">
            <Compass className="text-black w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tighter gradient-text">AETHER</span>
        </div>
        
        <nav className="hidden md:flex glass px-6 py-2 gap-8 text-sm font-medium">
          <button className="hover:text-accent transition-colors">Strategy</button>
          <button className="hover:text-accent transition-colors">Simulation</button>
          <button className="hover:text-accent transition-colors">Behavior</button>
          <button className="hover:text-accent transition-colors">Advisor</button>
        </nav>

        <div className="flex items-center gap-4">
          <div className="glass px-4 py-2 text-xs flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            System Aligned
          </div>
          <div className="w-10 h-10 rounded-full bg-surface border border-border" />
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Trajectory & Stats */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Hero / Trajectory Summary */}
          <section className="glass-card p-8 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-zinc-400 text-sm font-medium mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent" />
                Strategic Trajectory
              </h2>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Optimizing for <span className="gradient-text">Long-Term Fulfillment</span>
              </h1>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <span className="text-zinc-500 text-xs">Projected Net Worth (P50)</span>
                  <p className="text-2xl font-mono text-accent">
                    ${simulationData ? (simulationData.p50 / 1000000).toFixed(2) + "M" : "---"}
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="text-zinc-500 text-xs">Biological Age Delta</span>
                  <p className="text-2xl font-mono text-green-400">-4.2 Years</p>
                </div>
                <div className="space-y-1">
                  <span className="text-zinc-500 text-xs">Strategic Resilience</span>
                  <p className="text-2xl font-mono text-purple-400">88%</p>
                </div>
              </div>
            </div>
            
            {/* Visual background element */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-accent/10 to-transparent pointer-events-none" />
          </section>

          {/* Grid of Life Domains */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6 flex flex-col justify-between h-48">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-blue-500/10 rounded-xl">
                  <TrendingUp className="text-blue-400 w-6 h-6" />
                </div>
                <span className="text-xs text-blue-400 font-medium">Wealth</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold">Compounding Wealth</h3>
                <p className="text-zinc-400 text-sm">Path to financial autonomy is 84% secure.</p>
              </div>
            </div>

            <div className="glass-card p-6 flex flex-col justify-between h-48">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-red-500/10 rounded-xl">
                  <Heart className="text-red-400 w-6 h-6" />
                </div>
                <span className="text-xs text-red-400 font-medium">Health</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold">Vitals & Energy</h3>
                <p className="text-zinc-400 text-sm">Sleep debt detected. Predicted crash in 48h.</p>
              </div>
            </div>

            <div className="glass-card p-6 flex flex-col justify-between h-48">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-purple-500/10 rounded-xl">
                  <Brain className="text-purple-400 w-6 h-6" />
                </div>
                <span className="text-xs text-purple-400 font-medium">Growth</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold">Skill Compounding</h3>
                <p className="text-zinc-400 text-sm">Learning 'System Design' adds 12% to equity value.</p>
              </div>
            </div>

            <div className="glass-card p-6 flex flex-col justify-between h-48">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-accent/10 rounded-xl">
                  <Target className="text-accent w-6 h-6" />
                </div>
                <span className="text-xs text-accent font-medium">Purpose</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold">Core Mission</h3>
                <p className="text-zinc-400 text-sm">Action alignment: 92%. You are on path.</p>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: AI Advisor & Live Feed */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* AI Advisor Chat (Placeholder UI) */}
          <section className="glass flex flex-col h-[500px] p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
                <Brain className="text-accent w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Strategic Advisor</h3>
                <p className="text-[10px] text-accent">ACTIVE | CALIBRATING</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
              <div className="bg-surface p-3 rounded-2xl rounded-tl-none text-sm border border-border">
                Your current workload density is 15% above your sustainable baseline. Should I architect a recovery sprint?
              </div>
              <div className="bg-accent/10 p-3 rounded-2xl rounded-tr-none text-sm border border-accent/20 ml-auto max-w-[80%]">
                Yes, optimize for next Tuesday.
              </div>
              <div className="bg-surface p-3 rounded-2xl rounded-tl-none text-sm border border-border">
                Understood. Recalculating trajectory... Recovery sprint initiated.
              </div>
            </div>

            <div className="relative">
              <input 
                type="text" 
                placeholder="Ask AETHER..."
                className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-accent">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>

          {/* Lead Domino / Priority */}
          <section className="glass-card p-6 border-l-4 border-l-accent">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
              <Zap className="text-accent w-4 h-4" />
              THE LEAD DOMINO
            </h3>
            <p className="text-lg font-semibold mb-2">Resolve the 'Insurance Bot' technical debt.</p>
            <p className="text-xs text-zinc-500 mb-4">
              Completing this task unlocks 20% more focus bandwidth for the AETHER platform design.
            </p>
            <button className="w-full bg-white text-black py-2 rounded-lg text-sm font-bold hover:bg-accent transition-colors">
              Execute Now
            </button>
          </section>

          {/* Memento Mori Placeholder */}
          <section className="glass p-6 text-center">
            <div className="flex justify-center gap-1 mb-2">
              {[...Array(12)].map((_, i) => (
                <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < 4 ? 'bg-accent' : 'bg-zinc-800'}`} />
              ))}
            </div>
            <p className="text-[10px] uppercase tracking-widest text-zinc-500">
              Week 1,245 of 4,000 | 31.1% Complete
            </p>
          </section>

        </div>
      </main>

      {/* Footer / Status Bar */}
      <footer className="max-w-7xl mx-auto mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center text-[10px] text-zinc-600 gap-4">
        <div className="flex gap-6 uppercase tracking-widest">
          <span>Latency: 24ms</span>
          <span>Entropy: Low</span>
          <span>Privacy: Encrypted</span>
        </div>
        <div className="uppercase tracking-widest">
          AETHER OS © 2026 | HUMAN POTENTIAL OPTIMIZED
        </div>
      </footer>
    </div>
  );
}

