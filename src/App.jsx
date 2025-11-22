import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Trophy, Activity, Users, Home, BarChart2,
  Calendar, ChevronRight, Bell, Search,
  MoreHorizontal, Zap, ArrowUpRight, Layers,
  TrendingUp, Globe, Shield, RefreshCw
} from 'lucide-react';

// --- BRAND TOKENS ---
// Brand Name: VANTAGE
// Primary Color: Electric Teal (#2dd4bf)
// Secondary: Cool Gray
// Background: Deep Void (#020617)

// --- API CONFIGURATION ---
// Using CricAPI for real-time cricket data
// Free tier: 100 requests/day
// Get your API key from: https://www.cricapi.com
const CRICKET_API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your API key
const API_BASE_URL = 'https://api.cricapi.com/v1';

// Fallback demo data for when API is not configured
const DEMO_MATCH_DATA = {
  id: 1,
  series: "The Ashes • 3rd Test",
  status: "Live",
  venue: "Headingley, Leeds",
  teams: {
    home: { name: "England", short: "ENG", score: "254/3", overs: "52.0", color: "text-white" },
    away: { name: "Australia", short: "AUS", score: "263", overs: "All Out", color: "text-yellow-400" }
  },
  batters: [
    { name: "J. Root", runs: 84, balls: 92, strikeRate: 91.3, onStrike: true },
    { name: "H. Brook", runs: 32, balls: 24, strikeRate: 133.3, onStrike: false }
  ],
  bowler: { name: "M. Starc", overs: 12.0, runs: 45, wickets: 1 },
  stats: { crr: "4.88", winProb: "62%" }
};

const DEMO_TICKER_DATA = [
  "IND vs WI: Match Delayed (Rain)",
  "Market Update: IPL Media Rights up 12%",
  "Breaking: Williamson ruled out for season",
  "SA20: Auction begins in 2h 30m",
];

const DEMO_MARKET_MOVERS = [
  { id: 1, name: "V. Kohli", metric: "Fantasy Val", value: "9.8 Cr", change: "+2.4%", up: true },
  { id: 2, name: "B. Stokes", metric: "Impact Idx", value: "94.2", change: "+1.1%", up: true },
  { id: 3, name: "S. Afridi", metric: "Pace Avg", value: "142kph", change: "-0.5%", up: false },
];

// --- UI PRIMITIVES ---
const Badge = ({ children, variant = 'neutral' }) => {
  const variants = {
    live: "bg-red-500/10 text-red-400 border-red-500/20 animate-pulse",
    neutral: "bg-slate-800 text-slate-400 border-slate-700",
    teal: "bg-teal-500/10 text-teal-400 border-teal-500/20",
    demo: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
  };
  return (
    <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest border rounded ${variants[variant]}`}>
      {children}
    </span>
  );
};

// --- FEATURE COMPONENTS ---
const TickerTape = ({ tickerData }) => (
  <div className="relative h-8 bg-slate-900/50 border-y border-slate-800 overflow-hidden">
    <div className="absolute flex items-center gap-8 animate-[scroll_30s_linear_infinite] whitespace-nowrap py-2 px-4">
      {tickerData.map((item, i) => (
        <span key={i} className="text-slate-400 text-xs font-medium">
          ● {item}
        </span>
      ))}
      {tickerData.map((item, i) => (
        <span key={`dup-${i}`} className="text-slate-400 text-xs font-medium">
          ● {item}
        </span>
      ))}
    </div>
    {/* Gradient Masks for Fade Effect */}
    <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-slate-950 to-transparent pointer-events-none z-10" />
    <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-slate-950 to-transparent pointer-events-none z-10" />
  </div>
);

const Header = ({ onRefresh, isLoading }) => (
  <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
    <div className="flex items-center gap-3">
      {/* Abstract Logo */}
      <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-600 rounded-lg flex items-center justify-center">
        <Layers size={18} className="text-white" />
      </div>
      <span className="text-lg font-bold text-white tracking-tight">
        Sports Intelligence
      </span>
    </div>
    <div className="flex items-center gap-3">
      <button 
        onClick={onRefresh}
        disabled={isLoading}
        className="p-2 hover:bg-slate-800 rounded-lg transition-colors disabled:opacity-50"
      >
        <RefreshCw size={18} className={`text-slate-400 ${isLoading ? 'animate-spin' : ''}`} />
      </button>
      <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
        <Search size={18} className="text-slate-400" />
      </button>
      <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors relative">
        <Bell size={18} className="text-slate-400" />
        <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
      </button>
    </div>
  </div>
);

const HeroScorecard = ({ matchData, isDemo }) => (
  <div className="relative bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-6 mx-4 mt-4 rounded-2xl border border-slate-700 overflow-hidden">
    {/* Decorative Background Blobs */}
    <div className="absolute top-0 right-0 w-48 h-48 bg-teal-500/5 rounded-full blur-3xl" />
    <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
    
    <div className="relative z-10">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Badge variant={isDemo ? "demo" : "live"}>
            {isDemo ? "Demo Mode" : "Live Action"}
          </Badge>
          <span className="text-xs text-slate-500">{matchData.venue}</span>
        </div>
        <ChevronRight size={16} className="text-slate-600" />
      </div>
      
      <h3 className="text-sm font-semibold text-teal-400 mb-3">{matchData.series}</h3>
      
      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className={`text-sm font-bold ${matchData.teams.away.color}`}>
              {matchData.teams.away.short}
            </span>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-white">{matchData.teams.away.score}</div>
            <div className="text-xs text-slate-500">{matchData.teams.away.overs}</div>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className={`text-sm font-bold ${matchData.teams.home.color}`}>
              {matchData.teams.home.short}
            </span>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-white">{matchData.teams.home.score}</div>
            <div className="text-xs text-slate-500">{matchData.teams.home.overs}</div>
          </div>
        </div>
      </div>
      
      {/* Micro Stats Grid */}
      {matchData.batters && matchData.batters.length > 0 && (
        <div className="grid grid-cols-2 gap-2 p-3 bg-slate-800/40 rounded-lg border border-slate-700/50">
          {matchData.batters.map((b, i) => (
            <div key={i} className="flex items-center justify-between">
              <span className="text-xs text-slate-400">
                {b.name} {b.onStrike && '*'}
              </span>
              <span className="text-xs font-bold text-white">{b.runs}</span>
            </div>
          ))}
        </div>
      )}
      
      {/* Progress Bar (Fake 'Over' Progress) */}
      <div className="mt-3 h-1 bg-slate-800 rounded-full overflow-hidden">
        <div className="h-full w-3/5 bg-teal-500 rounded-full" />
      </div>
    </div>
  </div>
);

const AnalyticsModule = ({ matchData }) => {
  const winProb = matchData?.stats?.winProb || "62%";
  const expectedScore = matchData?.stats?.expectedScore || "287";
  
  return (
    <div className="grid grid-cols-2 gap-3 px-4 mt-4">
      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp size={16} className="text-teal-400" />
          <span className="text-xs font-medium text-slate-400">Win Probability</span>
        </div>
        <div className="text-2xl font-bold text-white">{winProb}</div>
        <div className="text-xs text-slate-500 mt-1">Current Match</div>
      </div>
      
      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
        <div className="flex items-center gap-2 mb-2">
          <Zap size={16} className="text-yellow-400" />
          <span className="text-xs font-medium text-slate-400">Expected</span>
        </div>
        <div className="text-2xl font-bold text-white">{expectedScore}</div>
        <div className="text-xs text-slate-500 mt-1">Final Score</div>
      </div>
    </div>
  );
};

const MarketList = ({ marketData }) => (
  <div className="px-4 mt-6">
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-sm font-bold text-white">Market Movers</h3>
      <button className="text-xs text-teal-400 font-medium">View All</button>
    </div>
    
    <div className="space-y-2">
      {marketData.map((item, i) => (
        <div key={item.id} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center gap-4">
          <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center text-xs font-bold text-slate-400">
            0{item.id}
          </div>
          <div className="flex-1">
            <div className="text-sm font-semibold text-white">{item.name}</div>
            <div className="text-xs text-slate-500">{item.metric}</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-white">{item.value}</div>
            <div className={`text-xs font-medium ${item.up ? 'text-green-400' : 'text-red-400'}`}>
              {item.change}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ApiSetupBanner = () => (
  <div className="mx-4 mt-4 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 p-4 rounded-xl border border-yellow-500/20">
    <div className="flex items-start gap-3">
      <Shield size={20} className="text-yellow-400 flex-shrink-0 mt-0.5" />
      <div>
        <h4 className="text-sm font-bold text-white mb-1">API Setup Required</h4>
        <p className="text-xs text-slate-400 mb-2">
          To enable real-time cricket scores, add your CricAPI key in src/App.jsx
        </p>
        <a 
          href="https://www.cricapi.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs text-teal-400 hover:text-teal-300 font-medium"
        >
          Get Free API Key →
        </a>
      </div>
    </div>
  </div>
);

// --- MAIN APP ---
export default function VantageApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [matchData, setMatchData] = useState(DEMO_MATCH_DATA);
  const [tickerData, setTickerData] = useState(DEMO_TICKER_DATA);
  const [marketData, setMarketData] = useState(DEMO_MARKET_MOVERS);
  const [isLoading, setIsLoading] = useState(false);
  const [isDemo, setIsDemo] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Fetch live cricket data
  const fetchLiveMatches = async () => {
    // Check if API key is configured
    if (CRICKET_API_KEY === 'YOUR_API_KEY_HERE') {
      console.log('⚠️ API key not configured. Using demo data.');
      setIsDemo(true);
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/currentMatches`, {
        params: {
          apikey: CRICKET_API_KEY,
          offset: 0
        }
      });

      if (response.data && response.data.data && response.data.data.length > 0) {
        // Get the first live match
        const liveMatch = response.data.data.find(m => m.matchType === 'test' || m.matchType === 'odi' || m.matchType === 't20');
        
        if (liveMatch) {
          // Transform API data to our format
          const transformedData = {
            id: liveMatch.id,
            series: liveMatch.series || "Live Match",
            status: liveMatch.status || "Live",
            venue: liveMatch.venue || "Stadium",
            teams: {
              home: {
                name: liveMatch.teams[0] || "Team 1",
                short: liveMatch.teamInfo?.[0]?.shortname || "TM1",
                score: liveMatch.score?.[0]?.r ? `${liveMatch.score[0].r}/${liveMatch.score[0].w}` : "0/0",
                overs: liveMatch.score?.[0]?.o || "0.0",
                color: "text-white"
              },
              away: {
                name: liveMatch.teams[1] || "Team 2",
                short: liveMatch.teamInfo?.[1]?.shortname || "TM2",
                score: liveMatch.score?.[1]?.r ? `${liveMatch.score[1].r}/${liveMatch.score[1].w}` : "0/0",
                overs: liveMatch.score?.[1]?.o || "0.0",
                color: "text-yellow-400"
              }
            },
            batters: [], // Would need detailed match API for this
            stats: {
              crr: "calculating...",
              winProb: "analyzing..."
            }
          };

          setMatchData(transformedData);
          setIsDemo(false);
          setLastUpdate(new Date());
        }
      }
    } catch (error) {
      console.error('Error fetching cricket data:', error);
      setIsDemo(true);
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-refresh every 30 seconds
  useEffect(() => {
    fetchLiveMatches();
    
    const interval = setInterval(() => {
      fetchLiveMatches();
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    fetchLiveMatches();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      <TickerTape tickerData={tickerData} />
      <Header onRefresh={handleRefresh} isLoading={isLoading} />
      
      {isDemo && <ApiSetupBanner />}
      
      {/* Hero Section */}
      <HeroScorecard matchData={matchData} isDemo={isDemo} />
      
      {/* Quick Stats */}
      <AnalyticsModule matchData={matchData} />
      
      {/* Market List */}
      <MarketList marketData={marketData} />
      
      {/* "Explore" Teaser */}
      <div className="px-4 mt-8 mb-6">
        <div className="bg-gradient-to-r from-teal-500/10 to-cyan-500/10 p-6 rounded-2xl border border-teal-500/20">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Shield size={20} className="text-teal-400" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-white mb-1">Unlock Premium Analytics</h4>
              <p className="text-xs text-slate-400 mb-3">
                Get AI-powered predictions, real-time alerts, and exclusive insights
              </p>
              <button className="w-full bg-teal-500 hover:bg-teal-600 text-white text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                Start Free Trial
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Last Update Time */}
      {!isDemo && (
        <div className="text-center text-xs text-slate-500 mb-4">
          Last updated: {lastUpdate.toLocaleTimeString()}
        </div>
      )}
      
      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800 px-4 py-2 safe-bottom">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {[
            { id: 'home', icon: Layers, label: 'Hub' },
            { id: 'matches', icon: Calendar, label: 'Fix' },
            { id: 'stats', icon: Activity, label: 'Data' },
            { id: 'news', icon: Globe, label: 'News' }
          ].map(item => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center gap-1 p-2 transition-all ${
                  isActive ? 'text-teal-400' : 'text-slate-600 hover:text-slate-400'
                }`}
              >
                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-medium">{item.label}</span>
                {isActive && <div className="w-4 h-0.5 bg-teal-400 rounded-full mt-0.5" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
