// @ts-nocheck
"use client";

import { Activity, TrendingUp, ShieldCheck, Wallet, ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function CryptoPlatform() {
  return (
    <div className="p-10 text-white min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2 flex items-center gap-4">
            <Activity className="text-secondary" size={36} /> Crypto Platform 
          </h1>
          <p className="text-slate-400">Live Crypto Prices, Paper Trading & AI Predictions</p>
        </div>
        <button className="bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-all">
          <Wallet size={18} /> Connect Vault
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {[
          { label: "Total Balance", value: "$124,592.40", icon: Wallet, trend: "+12.4%", up: true },
          { label: "Bitcoin (BTC)", value: "$67,230.12", icon: TrendingUp, trend: "+2.1%", up: true },
          { label: "Ethereum (ETH)", value: "$3,450.90", icon: TrendingUp, trend: "-0.5%", up: false },
          { label: "Agent Sentiment", value: "BULLISH", icon: ShieldCheck, trend: "98% Conf.", up: true },
        ].map((stat, i) => (
          <div key={i} className="bg-surface border border-border rounded-xl p-6 relative overflow-hidden group hover:border-primary/50 transition-colors cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-white/5 rounded-lg text-secondary">
                <stat.icon size={22} />
              </div>
              <span className={`flex items-center gap-1 text-sm font-bold ${stat.up ? 'text-green-400 bg-green-400/10' : 'text-red-400 bg-red-400/10'} px-2 py-1 rounded-md`}>
                {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {stat.trend}
              </span>
            </div>
            <p className="text-3xl font-bold font-mono tracking-tighter mb-1">{stat.value}</p>
            <p className="text-sm text-slate-400 font-medium">{stat.label}</p>
            {/* Hover bottom border glow */}
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-secondary w-0 group-hover:w-full transition-all duration-500" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-8">
        {/* TradingView / Chart Mock */}
        <div className="col-span-2 bg-surface border border-border rounded-xl p-6 flex flex-col min-h-[500px]">
          <h2 className="text-lg font-bold mb-6 flex justify-between items-center">
            BTC/USD <span className="text-xs bg-slate-800 px-3 py-1 rounded-full text-slate-300">Live API</span>
          </h2>
          <div className="flex-1 border border-white/5 rounded-lg bg-[#131722] flex items-center justify-center text-slate-500 font-mono text-sm relative overflow-hidden">
             {/* Simulated Chart Bars */}
             <div className="absolute bottom-0 left-10 w-4 h-32 bg-green-500/50" />
             <div className="absolute bottom-10 left-20 w-4 h-48 bg-green-500/50" />
             <div className="absolute bottom-[80px] left-[120px] w-4 h-[200px] bg-red-500/50" />
             <div className="absolute bottom-[40px] left-[160px] w-4 h-[300px] bg-green-500/50" />
             <span className="z-10 bg-black/50 px-4 py-2 rounded shadow-2xl backdrop-blur-md text-white font-bold border border-white/10">TradingView Chart Render Instance</span>
          </div>
        </div>

        {/* AI Trading Box */}
        <div className="bg-surface border border-border rounded-xl p-6 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 blur-3xl rounded-full" />
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2 relative z-10"><Activity className="text-secondary" size={20}/> Trade Simulator</h2>
          
          <div className="space-y-4 relative z-10 flex-1">
            <div className="bg-black/30 p-4 rounded-lg border border-border">
              <p className="text-xs text-slate-400 mb-2 uppercase tracking-widest">Order Type</p>
              <select className="w-full bg-transparent outline-none font-bold">
                <option>Market Buy</option>
                <option>Limit Buy</option>
                <option>Trailing Stop</option>
              </select>
            </div>
            <div className="bg-black/30 p-4 rounded-lg border border-border">
              <p className="text-xs text-slate-400 mb-2 uppercase tracking-widest">Amount (USDT)</p>
              <input type="text" className="w-full bg-transparent outline-none font-mono text-xl" defaultValue="10,000" />
            </div>

            <div className="mt-6 p-4 rounded-lg bg-secondary/10 border border-secondary/20">
              <p className="text-sm font-bold text-secondary mb-2 flex items-center gap-2"><Brain size={16}/> AI Agent Suggestion</p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Aggregated sentiment indicates a 85% probability of a short-term breakout. Recommend placing Limit Buy at $66,950 to capture momentum.
              </p>
            </div>
          </div>
          
          <button className="w-full bg-green-500 hover:bg-green-400 text-black font-extrabold py-4 rounded-xl mt-6 transition-all uppercase tracking-wider relative z-10">
            Execute Paper Trade
          </button>
        </div>
      </div>
    </div>
  );
}
