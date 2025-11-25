import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  TrendingUp, Calendar, Activity, Globe, Search, Layers, Shield
} from 'lucide-react';

// --- API CONFIGURATION ---
const CRICKET_API_KEY = 'dae1c94e-287a-4601-b3c1-461abedbeffa';
const API_BASE_URL = 'https://api.cricapi.com/v1';

// Demo data
const DEMO_MATCH = {
  series: "THE ASHES",
  team1: { name: "AUS", score: "263", isAllOut: true },
  team2: { name: "ENG", score: "254/3", overs: "52.0", isBatting: true },
  trail: "Trail by 9 runs",
  winProb: "62%",
  batters: [
    { name: "J. Root", runs: 84, balls: 92, sr: 91.3, onStrike: true },
    { name: "H. Brook", runs: 32, balls: 24, sr: 133.3, onStrike: false }
  ]
};

// --- MAIN APP ---
export default function VantageApp() {
  const [activeTab, setActiveTab] = useState('hub');
  const [matchData, setMatchData] = useState(DEMO_MATCH);
  const [isLive, setIsLive] = useState(true);

  return (
    <div className="min-h-screen bg-[#0a1628] text-white font-sans">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center">
            <Activity size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wide text-white">VANTAGE</h1>
            <p className="text-[11px] text-slate-400 tracking-[0.2em] uppercase">Sports Intelligence</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-11 h-11 bg-slate-800/60 rounded-full flex items-center justify-center hover:bg-slate-700/60 transition-colors">
            <Search size={20} className="text-slate-400" />
          </button>
          <div className="w-11 h-11 bg-slate-700 rounded-full flex items-center justify-center text-sm font-semibold text-white">
            JD
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-5 pb-28">
        {/* Live Match Card */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/90 rounded-3xl p-6 border border-slate-700/50 shadow-2xl">
          {/* Header Row */}
          <div className="flex items-center justify-between mb-5">
            <span className="px-4 py-1.5 bg-[#ff6b6b]/20 text-[#ff6b6b] text-xs font-bold uppercase tracking-wider rounded-full border border-[#ff6b6b]/30">
              Live Action
            </span>
            <span className="text-slate-400 text-sm font-medium tracking-wide">{matchData.series}</span>
          </div>

          {/* Scores */}
          <div className="mb-4">
            <div className="text-slate-500 text-2xl font-semibold mb-1">
              {matchData.team1.name} <span className="text-slate-400">{matchData.team1.score}</span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-slate-400 text-4xl font-bold">{matchData.team2.name}</span>
              <span className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">
                {matchData.team2.score}
              </span>
            </div>
            <p className="text-slate-400 text-sm mt-2">
              {matchData.trail} • <span className="text-teal-400 font-medium">Win Prob {matchData.winProb}</span>
            </p>
          </div>

          {/* Batters */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            {matchData.batters.map((batter, i) => (
              <div key={i} className="bg-slate-800/60 rounded-2xl p-4 border border-slate-700/40">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-white font-semibold text-base">
                    {batter.name} {batter.onStrike && <span className="text-teal-400">*</span>}
                  </span>
                  <span className="text-3xl font-bold text-white">{batter.runs}</span>
                </div>
                <div className="flex items-center justify-between text-slate-500 text-sm">
                  <span>SR: {batter.sr}</span>
                  <span className="text-slate-400">({batter.balls})</span>
                </div>
              </div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-teal-500 to-teal-400 rounded-full transition-all duration-500"
              style={{ width: '62%' }}
            />
          </div>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-2 gap-4 mt-5">
          {/* Trend Card */}
          <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700/40">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center">
                <TrendingUp size={24} className="text-teal-400" />
              </div>
              <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Trend</span>
            </div>
            <div className="text-3xl font-bold text-white mb-1">8.4 Cr</div>
            <p className="text-slate-500 text-sm">Daily Volume</p>
          </div>

          {/* Prediction Card */}
          <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700/40">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <Shield size={24} className="text-purple-400" />
              </div>
              <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Prediction</span>
            </div>
            <div className="text-3xl font-bold text-white mb-1">ENG</div>
            <p className="text-slate-500 text-sm">Projected Winner</p>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#0a1628]/95 backdrop-blur-xl border-t border-slate-800/50 px-8 py-4 safe-bottom">
        <div className="flex items-center justify-around max-w-lg mx-auto">
          {[
            { id: 'hub', icon: Layers, label: 'HUB' },
            { id: 'fix', icon: Calendar, label: 'FIX' },
            { id: 'data', icon: Activity, label: 'DATA' },
            { id: 'news', icon: Globe, label: 'NEWS' }
          ].map(item => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="flex flex-col items-center gap-1.5 min-w-[60px]"
              >
                <item.icon 
                  size={24} 
                  className={isActive ? 'text-teal-400' : 'text-slate-600'}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span className={`text-xs font-semibold tracking-wide ${isActive ? 'text-teal-400' : 'text-slate-600'}`}>
                  {item.label}
                </span>
                {isActive && (
                  <div className="w-1.5 h-1.5 bg-teal-400 rounded-full shadow-lg shadow-teal-400/50" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
