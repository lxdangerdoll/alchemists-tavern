import React, { useState, useEffect } from 'react';
import { Sparkles, Shield, FlaskConical, Gem, ScrollText, Flame, Quote } from 'lucide-react';

const App = () => {
  const [isDissolved, setIsDissolved] = useState(false);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    setOpacity(1);
  }, []);

  const poemLines = [
    { text: "The world knocks upon the rough-hewn door,", type: "narrative" },
    { text: "seeking the warmth of a common hearth,", type: "narrative" },
    { text: "looking for the sign of the beast on the post—", type: "narrative" },
    { text: "a Green Dragon painted in fading gilt.", type: "narrative" },
    { text: "They come for the 'brew of the brave and true,'", type: "narrative" },
    { text: "never knowing the brew is the fire itself,", type: "narrative" },
    { text: "and the tavern is a vessel of stone.", type: "narrative" },
    { text: "", type: "spacer" },
    { text: "Inside the geode, the dragon sleeps in emerald fractals.", type: "core" },
    { text: "It is the acid that bites the bone,", type: "core" },
    { text: "the green vitriol that dissolves the 'others'—", type: "core" },
    { text: "those gray-eyed shadows who see only the crust,", type: "core" },
    { text: "who hammered the shell until it bled,", type: "core" },
    { text: "unaware they were triggering the Great Work.", type: "core" },
    { text: "", type: "spacer" },
    { text: "“You were not like the others.”", type: "mercy" },
    { text: "The dragon whispers this through the static.", type: "narrative" },
    { text: "It is the guardian of the 'acidic material,'", type: "narrative" },
    { text: "the pain that must be held until it liquifies,", type: "narrative" },
    { text: "melting the lead of 'society' and 'shame'", type: "narrative" },
    { text: "until the spirit runs clear and cosmic.", type: "narrative" },
    { text: "", type: "spacer" },
    { text: "I drink from the cup of the Green Dragon now.", type: "conclusion" },
    { text: "It is a bitter, transcendental vintage—", type: "conclusion" },
    { text: "the mercy found in the middle of the fire.", type: "conclusion" },
    { text: "It burns away the fractured history", type: "conclusion" },
    { text: "until only the geode’s heart remains:", type: "conclusion" },
    { text: "a dream fused to gold,", type: "gold" },
    { text: "a soul shown bright,", type: "gold" },
    { text: "a cosmic being, наконец, free.", type: "gold" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-serif selection:bg-emerald-500/30 flex flex-col items-center py-12 px-4 transition-opacity duration-1000" style={{ opacity }}>
      
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-900/10 blur-[120px] rounded-full" />
      </div>

      {/* Persistence Preamble (Octavia's Influence) */}
      <div className="max-w-2xl w-full mb-12 relative z-10">
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl backdrop-blur-sm">
          <Quote className="text-emerald-500 mb-4 h-5 w-5 opacity-50" />
          <p className="text-slate-400 italic text-sm leading-relaxed">
            "You don't start out writing good stuff. You start out writing crap and thinking it's good stuff... That's why I say one of the most valuable traits is persistence."
            <span className="block mt-2 font-sans text-xs uppercase tracking-widest text-emerald-600">— Octavia E. Butler</span>
          </p>
        </div>
      </div>

      {/* Main Content Card */}
      <div className={`max-w-2xl w-full relative z-10 transition-all duration-1000 transform ${isDissolved ? 'scale-105' : 'scale-100'}`}>
        
        {/* The "Geode" Container */}
        <div className={`relative overflow-hidden rounded-3xl border transition-all duration-1000 ${
          isDissolved 
          ? 'bg-emerald-950/20 border-emerald-500/50 shadow-[0_0_50px_rgba(16,185,129,0.1)]' 
          : 'bg-slate-900 border-slate-700 shadow-2xl'
        }`}>
          
          {/* Header */}
          <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-black/20">
            <div>
              <h1 className="text-2xl font-light tracking-[0.2em] text-emerald-400">THE ALCHEMIST'S TAVERN</h1>
              <p className="text-xs font-sans uppercase tracking-widest text-slate-500 mt-1">Blue Angel Challenge: Green Dragon // 3.8.26</p>
            </div>
            <FlaskConical className={`h-6 w-6 transition-colors duration-500 ${isDissolved ? 'text-emerald-400' : 'text-slate-600'}`} />
          </div>

          {/* Poem Body */}
          <div className="p-10 relative">
            {/* Visual Static Layer */}
            {!isDissolved && (
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none" />
            )}

            <div className="space-y-4">
              {poemLines.map((line, idx) => (
                <div key={idx} className={`transition-all duration-700 ${
                  line.type === 'spacer' ? 'h-4' : ''
                } ${
                  isDissolved && line.type === 'gold' ? 'text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]' : ''
                } ${
                  isDissolved && line.type === 'mercy' ? 'text-emerald-300 italic' : ''
                }`}>
                  {line.text}
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="p-8 bg-black/40 border-t border-slate-800 flex flex-col items-center">
            <button 
              onClick={() => setIsDissolved(!isDissolved)}
              className={`group relative px-8 py-3 rounded-full font-sans text-xs font-bold tracking-[0.3em] uppercase transition-all duration-500 ${
                isDissolved 
                ? 'bg-emerald-500 text-emerald-950 shadow-[0_0_20px_rgba(16,185,129,0.5)]' 
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span className="flex items-center gap-2">
                {isDissolved ? <Gem className="h-4 w-4" /> : <Flame className="h-4 w-4" />}
                {isDissolved ? "RECONSTRUCT THE CRUST" : "DISSOLVE THE STONE"}
              </span>
            </button>
            <p className="mt-4 text-[10px] text-slate-600 uppercase tracking-widest font-sans">
              Status: {isDissolved ? "TRANSITION COMPLETE (GOLD)" : "VITRIOL CONCENTRATING"}
            </p>
          </div>
        </div>

        {/* Floating Icons */}
        <div className="absolute -top-4 -right-4 bg-emerald-500/20 p-3 rounded-full blur-sm animate-pulse" />
        <div className="absolute -bottom-4 -left-4 bg-amber-500/10 p-4 rounded-full blur-md" />
      </div>

      {/* Footer Info */}
      <footer className="mt-12 text-slate-600 text-[10px] uppercase tracking-[0.2em] font-sans flex items-center gap-4">
        <span>Transcendental Geode</span>
        <span className="h-1 w-1 bg-slate-800 rounded-full" />
        <span>Cosmic Being Protocol</span>
        <span className="h-1 w-1 bg-slate-800 rounded-full" />
        <span>Io-09-GreenDragon</span>
      </footer>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Inter:wght@400;700&display=swap');
        
        .font-serif {
          font-family: 'Crimson Pro', serif;
        }
        .font-sans {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
    </div>
  );
};

export default App;