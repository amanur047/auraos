/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SplineScene } from "@/components/ui/splite";
import { Battery, Heart, Flame, Wind, Timer as TimerIcon, Activity, Apple, Watch } from 'lucide-react';
import { cn } from "@/lib/utils";

// --- Types ---
type Mode = 'time' | 'fitness' | 'weather';

interface ModeProps {
  onInteract?: () => void;
}

// --- Sub-components ---

const TimeDisplay = () => {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours().toString().padStart(2, '0');
  const minutes = time.getMinutes().toString().padStart(2, '0');

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-7xl font-light tracking-tighter text-white/90 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
      >
        {hours}
        <motion.span 
          animate={{ opacity: [1, 0, 1] }} 
          transition={{ duration: 1, repeat: Infinity }}
          className="mx-[-2px]"
        >
          :
        </motion.span>
        {minutes}
      </motion.div>
      <div className="text-[10px] uppercase tracking-[0.2em] font-medium text-amber-500/80 mt-1">
        Aura OS High
      </div>
    </div>
  );
};

const FitnessStats = () => (
  <div className="flex flex-col items-center justify-center h-full space-y-3 px-6 mt-6">
    <div className="relative w-24 h-24 mb-2 flex items-center justify-center">
      {/* Activity Rings (SVG) */}
      <svg className="absolute inset-0 w-full h-full -rotate-90">
        <circle cx="48" cy="48" r="40" className="stroke-white/5 fill-none stroke-[8]" />
        <motion.circle 
          cx="48" cy="48" r="40" 
          className="stroke-rose-500 fill-none stroke-[8] stroke-round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 0.85 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        <circle cx="48" cy="48" r="30" className="stroke-white/5 fill-none stroke-[8]" />
        <motion.circle 
          cx="48" cy="48" r="30" 
          className="stroke-emerald-500 fill-none stroke-[8] stroke-round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 0.65 }}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
        />
      </svg>
      <div className="text-center z-10 translate-y-1">
         <div className="text-xl font-bold text-white leading-none">85</div>
         <div className="text-[7px] uppercase tracking-tighter text-white/40">Points</div>
      </div>
    </div>
    
    <div className="grid grid-cols-2 gap-2 w-full">
      <div className="bg-white/5 backdrop-blur-md rounded-xl p-2 border border-white/10 flex flex-col items-center">
        <Heart className="w-3 h-3 text-rose-500 mb-0.5" />
        <span className="text-sm font-medium text-white">72</span>
      </div>
      <div className="bg-white/5 backdrop-blur-md rounded-xl p-2 border border-white/10 flex flex-col items-center">
        <Flame className="w-3 h-3 text-orange-500 mb-0.5" />
        <span className="text-sm font-medium text-white">420</span>
      </div>
    </div>
  </div>
);

const WeatherDisplay = () => (
  <div className="flex flex-col items-center justify-center h-full space-y-2">
    <motion.div
      animate={{ 
        y: [0, -5, 0],
        rotate: [0, 5, -5, 0]
      }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <Wind className="w-16 h-16 text-blue-300 drop-shadow-[0_0_15px_rgba(147,197,253,0.5)]" />
    </motion.div>
    <div className="text-center">
      <div className="text-5xl font-light text-white tracking-tighter">24°</div>
      <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-blue-400 mt-1">SF - Mostly Clear</div>
    </div>
  </div>
);

// --- Main Component ---

export default function SmartwatchOS() {
  const [mode, setMode] = useState<Mode>('time');
  const [isHovered, setIsHovered] = useState(false);

  const nextMode = () => {
    const modes: Mode[] = ['time', 'fitness', 'weather'];
    const idx = modes.indexOf(mode);
    setMode(modes[(idx + 1) % modes.length]);
  };

  const prevMode = () => {
    const modes: Mode[] = ['time', 'fitness', 'weather'];
    const idx = modes.indexOf(mode);
    setMode(modes[(idx - 1 + modes.length) % modes.length]);
  };

  return (
    <div className="flex items-center justify-center min-h-[600px] w-full p-4">
      {/* Outer Watch Chassis */}
      <div className="relative group">
        {/* Subtle Ambient Glow */}
        <div className="absolute -inset-10 bg-amber-500/10 blur-[100px] rounded-full group-hover:bg-amber-500/20 transition-colors duration-700" />
        
        {/* Physical Case */}
        <div className="relative w-[320px] h-[380px] bg-[#1a1a1a] rounded-[55px] p-[10px] shadow-[0_0_50px_rgba(0,0,0,0.8),inset_0_0_2px_rgba(255,255,255,0.1)] border-[0.5px] border-white/5 overflow-hidden">
          
          {/* Bezel */}
          <div className="absolute inset-0 border-[6px] border-black/40 rounded-[55px] pointer-events-none z-50 ring-1 ring-white/5 ring-inset" />

          {/* Screen Content Container */}
          <div className="relative w-full h-full bg-black rounded-[45px] overflow-hidden">
            
            {/* 3D Background Layer */}
            <div className="absolute inset-0 z-0">
               <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black z-10" />
               {/* 
                 Temporarily disabled to prevent GPU crashes. 
                 Loading a full WebGL 3D scene alongside an HD video can exceed GPU memory limits.
               */}
               <div className="w-full h-full bg-gradient-to-br from-indigo-900/50 via-[#111] to-black" />
               {/* <SplineScene 
                scene="https://prod.spline.design/kZDDjXCnr9CZ9vqz/scene.splinecode" 
                className="w-full h-full"
              /> */}
            </div>

            {/* UI Overlays */}
            <div className="relative h-full w-full z-20 flex flex-col">
              
              {/* Top Status Bar */}
              <div className="flex justify-between items-center px-8 pt-6 pb-2 text-[10px] font-bold text-white/40">
                <div className="flex items-center gap-1">
                  <Battery className="w-3 h-3 text-emerald-500" />
                  <span>88%</span>
                </div>
                <div className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded-full backdrop-blur-sm border border-white/10 uppercase tracking-tighter">
                   <Activity className="w-2.5 h-2.5" />
                   Aura OS
                </div>
              </div>

              {/* Mode Content (Display Area) */}
              <div className="flex-1 relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={mode}
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.1, y: -10 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                    className="h-full w-full"
                  >
                    {mode === 'time' && <TimeDisplay />}
                    {mode === 'fitness' && <FitnessStats />}
                    {mode === 'weather' && <WeatherDisplay />}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Quick Select */}
              <div className="px-8 pb-10 pt-2 flex justify-center gap-2">
                <button 
                  onClick={prevMode}
                  className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/5 active:scale-95"
                >
                  <motion.div whileTap={{ x: -2 }}>
                    <Wind className="w-4 h-4 text-white/20" />
                  </motion.div>
                </button>
                <div className="flex items-center gap-1.5 px-3">
                  {['time', 'fitness', 'weather'].map((m) => (
                    <div 
                      key={m}
                      className={cn(
                        "h-1 rounded-full transition-all duration-300",
                        mode === m ? "w-4 bg-amber-500" : "w-1 bg-white/20"
                      )}
                    />
                  ))}
                </div>
                <button 
                  onClick={nextMode}
                  className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/5 active:scale-95"
                >
                  <motion.div whileTap={{ x: 2 }}>
                    <Activity className="w-4 h-4 text-white/20" />
                  </motion.div>
                </button>
              </div>
            </div>

            {/* Glass Overlay Shine */}
            <div className="absolute inset-0 pointer-events-none z-40 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-30 skew-x-12 translate-x-1/2" />
          </div>

          {/* Physical Buttons (Side) */}
          <div className="absolute -right-[2px] top-24 w-1 h-14 bg-white/5 rounded-l-md border border-white/10 shadow-lg" />
          <div className="absolute -right-[4px] top-44 w-1.5 h-8 bg-amber-500/40 rounded-l-md border border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.2)]" />
        </div>

        {/* Digital Crown Mockup */}
        <div className="absolute left-[330px] top-[140px] z-50">
           <div className="w-3 h-10 bg-gradient-to-r from-[#1a1a1a] to-[#2a2a2a] rounded-r-lg border-[0.5px] border-white/10 shadow-xl" />
        </div>
      </div>
    </div>
  );
}
