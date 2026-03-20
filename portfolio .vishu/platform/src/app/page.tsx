// @ts-nocheck
"use client";

import { Brain, Search, Clock, Bot, Cpu } from "lucide-react";
import { useState } from "react";

export default function CoreAgentDashboard() {
  const [messages, setMessages] = useState([
    { role: "agent", content: "AI Multi-Agent System initializing... Connection to Postgres & Pinecone established. Ready for cross-module task execution." }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if(!input.trim()) return;
    setMessages(prev => [...prev, { role: "user", content: input }]);
    const userMessage = input;
    setInput("");
    
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "agent", content: `Executing Planner Sub-Agent... Synthesizing response based on context for: "${userMessage}". Verified Crypto trading bounds and eCommerce inventory.` }]);
    }, 1000);
  };

  return (
    <div className="p-10 text-white min-h-screen">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2 flex items-center gap-4">
            <Brain className="text-secondary" size={36} /> Core System <span className="text-slate-500 font-light hidden md:inline">| AI Agent Layer</span>
          </h1>
          <p className="text-slate-400">Multi-agent collaboration hub (Planner, Executor, Analyst)</p>
        </div>
        <div className="px-5 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary font-bold text-sm tracking-widest flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_#4ade80]" />
          LLM ACTIVE
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Execution Logs */}
        <div className="bg-surface border border-border rounded-xl p-6 flex flex-col h-[600px] col-span-1">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-border pb-4"><Clock size={20} className="text-orange-400" /> Vector Memory Logs</h2>
          <div className="font-mono text-xs text-slate-400 flex-1 overflow-y-auto space-y-3">
            <div className="p-2 bg-black/40 rounded text-green-400">[INFO] Loaded FAISS indexes.</div>
            <div className="p-2 bg-black/40 rounded text-cyan-400">[MEMORY] Retrieved short-term context: {`{"user_intent":"portfolio check"}`}</div>
            <div className="p-2 bg-black/40 rounded text-purple-400">[AGENT] Analyst invoked. Fetching Stripe metrics...</div>
            <div className="p-2 bg-black/40 rounded">[TASK] Executing workflow #9A8X...</div>
            <div className="p-2 bg-black/40 rounded text-red-400">[WARNING] Pinecone quota approaching limit.</div>
          </div>
        </div>

        {/* Global Chat Interface */}
        <div className="bg-surface border border-border rounded-xl p-6 flex flex-col h-[600px] col-span-2 shadow-2xl relative">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-3 border-b border-border pb-4">
            <Bot size={24} className="text-secondary" /> Master AI Terminal
            <span className="text-xs font-normal text-slate-500 ml-auto bg-black px-3 py-1 rounded">Model: GPT-4-Turbo</span>
          </h2>
          
          <div className="flex-1 overflow-y-auto py-4 space-y-6 flex flex-col">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-xl ${m.role === 'user' ? 'bg-gradient-to-br from-primary to-secondary text-white' : 'bg-black/40 border border-border text-slate-200'} text-sm leading-relaxed`}>
                  {m.role === 'agent' && <Cpu size={14} className="mb-2 text-secondary" />}
                  {m.content}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex gap-3">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Command the multi-agent system..." 
              className="flex-1 bg-black/50 border border-border p-4 rounded-xl focus:border-secondary outline-none text-white transition-colors"
            />
            <button onClick={handleSend} className="bg-white text-black px-8 rounded-xl font-bold hover:bg-slate-200 transition-transform hover:scale-105 active:scale-95">Execute</button>
          </div>
        </div>

      </div>
    </div>
  );
}
