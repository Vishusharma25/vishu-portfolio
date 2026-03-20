// @ts-nocheck
"use client";

import { Brain, CodeSquare, Image as ImageIcon, MessageSquareText, Workflow, Plus, Settings } from "lucide-react";

export default function AIHubPlatform() {
  const tools = [
    { title: "LLM Text Generation", desc: "GPT-4 / Llama 3 API Integration", icon: MessageSquareText, color: "text-blue-400", bg: "bg-blue-400/10", tag: "Active" },
    { title: "Stable Diffusion XL", desc: "Generate ultra-realistic images", icon: ImageIcon, color: "text-emerald-400", bg: "bg-emerald-400/10", tag: "Active" },
    { title: "Copilot Code Gen", desc: "Fine-tuned StarCoder model for React", icon: CodeSquare, color: "text-purple-400", bg: "bg-purple-400/10", tag: "Warming Up" },
  ];

  return (
    <div className="p-10 text-white min-h-screen">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2 flex items-center gap-4">
            <Brain className="text-secondary" size={36} /> AI Tool Hub 
          </h1>
          <p className="text-slate-400">Modular Toolkit, Dynamic Prompt Chains & Reusable Workflows</p>
        </div>
        
        <button className="flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-lg font-bold shadow-2xl shadow-primary/30 hover:scale-105 transition-transform">
          <Workflow size={18} /> Create Custom Workflow
        </button>
      </div>

      {/* Tools System */}
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Settings size={20} className="text-slate-500" /> Integrated Modules</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {tools.map((t, i) => (
          <div key={i} className="bg-surface border border-border p-6 rounded-2xl hover:border-slate-500 transition-colors cursor-pointer group relative overflow-hidden">
             <div className="flex justify-between items-start mb-6 relative z-10">
               <div className={`p-4 rounded-xl ${t.bg} ${t.color} shadow-inner`}>
                  <t.icon size={28} />
               </div>
               <span className={`px-3 py-1 text-xs font-bold rounded-full ${t.tag === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'}`}>
                 {t.tag}
               </span>
             </div>
             <h3 className="text-xl font-bold mb-2 relative z-10">{t.title}</h3>
             <p className="text-sm text-slate-400 relative z-10">{t.desc}</p>
             
             <div className="mt-8 flex items-center justify-between text-xs font-mono text-slate-500 relative z-10">
               <span>Pushed by Core Agent</span>
               <span className="group-hover:text-white transition-colors">Launch Module →</span>
             </div>
             
             <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        ))}

        <div className="border border-dashed border-slate-700 bg-surface/30 p-6 rounded-2xl flex flex-col items-center justify-center text-slate-500 hover:text-white hover:border-slate-500 hover:bg-surface transition-all cursor-pointer">
          <div className="p-4 rounded-full bg-slate-800 mb-4"><Plus size={24} /></div>
          <span className="font-bold">Register New Agent Tool</span>
        </div>
      </div>

      {/* Custom Workflows Box */}
      <div className="bg-background border border-border rounded-xl p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-[aibtnGradient_3s_linear_infinite]" />
        
        <h2 className="text-xl font-bold mb-4 flex items-center gap-3">
          <Workflow className="text-primary" /> Visual Prompt Chaining
        </h2>
        <p className="text-slate-400 max-w-2xl text-sm mb-8 leading-relaxed">
          Connect nodes to pipe the output of the Image Generation model directly into the Analyzer Agent, 
          then automatically draft blog posts for the E-Commerce store using the Text Generation module.
        </p>

        <div className="border border-white/10 rounded-lg h-64 bg-[#0a0f1c] flex items-center justify-center text-slate-600 font-mono shadow-inner relative overflow-hidden">
          {/* Simulated node lines */}
          <div className="absolute top-1/2 left-20 w-32 h-0.5 bg-primary/40 -translate-y-1/2" />
          <div className="absolute top-1/2 left-[200px] w-32 h-0.5 bg-secondary/40 -translate-y-1/2" />
          
          <div className="z-10 bg-surface border border-primary/50 text-primary px-6 py-3 rounded-lg shadow-xl shadow-primary/10">Image Gen Node</div>
          <div className="z-10 bg-surface border border-secondary/50 text-secondary px-6 py-3 rounded-lg ml-10 shadow-xl shadow-secondary/10">VLM Analysis Node</div>
          <div className="z-10 bg-surface border border-emerald-500/50 text-emerald-400 px-6 py-3 rounded-lg ml-10 shadow-xl shadow-emerald-500/10">Post Content Node</div>
        </div>
      </div>
    </div>
  );
}
