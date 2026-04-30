import React from 'react';
import SnakeGame from './SnakeGame';
import MusicPlayer from './MusicPlayer';
import { motion } from 'motion/react';
import { Zap, Activity, Terminal as TerminalIcon } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#030303] text-cyan-400 flex flex-col font-sans selection:bg-pink-500 selection:text-white crt overflow-hidden">
      {/* Header / System Info */}
      <header className="border-b-2 border-cyan-500/50 p-4 flex justify-between items-center bg-[#050505] relative z-50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-black flex items-center justify-center terminal-border">
            <Zap className="text-pink-500 animate-pulse" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-[0.2em] uppercase glitch-text leading-none">
              NEON_PULSE_OS
            </h1>
            <p className="text-[10px] text-pink-500 font-mono tracking-[0.5em] uppercase opacity-80 mt-1">
              KERNEL_VERSION: 1.0.42_STABLE
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-12 text-[12px] font-mono uppercase tracking-[0.2em]">
          <div className="flex items-center gap-2 text-green-500 animate-tear">
            <Activity size={14} />
            <span>LINK_ESTABLISHED</span>
          </div>
          <div className="flex items-center gap-2 text-white/40">
            <TerminalIcon size={14} />
            <span>USER: PLAYER_VOID</span>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-10 flex flex-col lg:flex-row gap-12 items-center lg:items-start justify-center overflow-auto">
        
        {/* System Diagnostics (Left Decors) */}
        <div className="hidden xl:flex flex-col gap-8 w-56 pt-10">
          <div className="terminal-border p-4 bg-black/40">
            <p className="text-[10px] font-mono text-cyan-300/60 uppercase mb-4 tracking-tighter">
              - ANALYZING_STREAM -
              <br/>- BUFFER: 4096KB -
              <br/>- STATUS: OPTIMAL -
            </p>
            <div className="space-y-1">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-1 bg-pink-500/30" style={{ width: `${Math.random() * 100}%` }} />
              ))}
            </div>
          </div>
          
          <div className="text-[11px] font-mono text-white/20 uppercase space-y-2">
            <p className="animate-pulse">_FRAGMENTED_DATA_RECOVERY...</p>
            <p>_ENCRYPTING_NEURAL_SNARE...</p>
            <p className="text-pink-500/40">!_OVERFLOW_DETECTED_!</p>
          </div>
        </div>

        {/* Neural Sink (Game) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 flex flex-col items-center"
        >
          <div className="relative group">
             {/* Glitch Overlay behind game */}
             <div className="absolute -inset-20 bg-pink-500/5 blur-[120px] rounded-full mix-blend-screen animate-pulse" />
             <div className="absolute -inset-20 bg-cyan-500/5 blur-[120px] rounded-full mix-blend-screen translate-x-20 animate-pulse delay-100" />
             
             <div className="relative z-10">
               <SnakeGame />
             </div>
          </div>
        </motion.div>

        {/* Audio Relay (Music) */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "circOut" }}
          className="w-full lg:w-96 space-y-8"
        >
          <div className="flex items-center gap-3">
             <div className="h-[2px] flex-1 bg-cyan-900" />
             <h2 className="text-sm font-bold uppercase tracking-[0.5em] text-pink-500 glitch-text whitespace-nowrap">
               AUDIO_RELAY
             </h2>
             <div className="h-[2px] flex-1 bg-cyan-900" />
          </div>
          
          <MusicPlayer />

          {/* Machine Instructions */}
          <div className="terminal-border p-6 bg-black/60 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-2 text-[8px] text-pink-500/50 font-mono">ID: INSTR_404</div>
             <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-6 flex items-center gap-2">
               &gt; PROTOCOL_CMDS
             </h3>
             <ul className="space-y-4 font-mono text-[14px]">
                {[
                  ['NAV_UP', '↑'],
                  ['NAV_DOWN', '↓'],
                  ['NAV_LEFT', '←'],
                  ['NAV_RIGHT', '→'],
                  ['HALT_STATE', 'SPACE']
                ].map(([label, key]) => (
                  <li key={label} className="flex justify-between items-center text-cyan-300/80">
                    <span className="opacity-50"># {label}</span>
                    <span className="px-3 py-0.5 bg-cyan-950 border border-cyan-500/50 text-cyan-400 font-bold">
                      {key}
                    </span>
                  </li>
                ))}
             </ul>
          </div>
        </motion.div>
      </main>

      {/* Footer / System Log */}
      <footer className="p-2 border-t-2 border-cyan-900 text-[10px] font-mono text-cyan-900 uppercase tracking-[0.5em] flex justify-between items-center px-6">
        <p>SYSTEM_RESERVED_VOID // NO_EXT_ACCESS</p>
        <p className="animate-pulse">_STREAMING_NODE_09XF</p>
      </footer>
    </div>
  );
}
