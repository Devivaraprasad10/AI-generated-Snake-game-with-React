import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, VolumeX, Music } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "DATA_DRIFT.MP3",
    artist: "PROTOCOL_SYNTH",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#00ffff"
  },
  {
    id: 2,
    title: "VOID_NIGHTS.EXE",
    artist: "CORE_ELECTRO",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#ff00ff"
  },
  {
    id: 3,
    title: "PULSE_WAVE.SYS",
    artist: "TECHNO_LOGIC",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#39ff14"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("RELAY_FAILURE:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = (parseFloat(e.target.value) / 100) * (audioRef.current?.duration || 0);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  return (
    <div className="terminal-border p-6 bg-black/60 relative overflow-hidden group">
      {/* Glitch Bars decorative */}
      <div className="absolute top-0 right-0 w-1/2 h-px bg-cyan-500 opacity-20 animate-tear" />
      <div className="absolute bottom-0 left-0 w-1/2 h-px bg-pink-500 opacity-20 animate-tear" />

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />

      <div className="flex items-center gap-6 mb-8">
        <div 
          className="w-20 h-20 bg-black flex items-center justify-center relative ring-1 ring-white/10"
          style={{ boxShadow: isPlaying ? `0 0 30px ${currentTrack.color}33` : 'none' }}
        >
          <Music className="text-white/20" size={32} />
          {isPlaying && (
            <motion.div 
              className="absolute inset-0 flex justify-around items-end h-full p-3 opacity-60"
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-white"
                  animate={{ height: ['10%', '60%', '20%', '90%', '10%'] }}
                  transition={{ 
                    duration: 0.6, 
                    repeat: Infinity, 
                    delay: i * 0.1,
                    ease: "linear"
                  }}
                  style={{ backgroundColor: currentTrack.color }}
                />
              ))}
            </motion.div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <p className="text-lg font-bold truncate text-white uppercase tracking-[0.2em] glitch-text">
            {currentTrack.title}
          </p>
          <p className="text-[12px] text-pink-500/70 truncate font-mono uppercase tracking-widest mt-1">
             // ORIGIN: {currentTrack.artist}
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="relative h-2 bg-cyan-950 flex items-center">
          <input
            type="range"
            value={progress}
            onChange={handleSeek}
            className="w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div 
            className="absolute top-0 left-0 h-full transition-all duration-100"
            style={{ width: `${progress}%`, backgroundColor: currentTrack.color }}
          />
          <div className="absolute -top-3 left-0 text-[9px] font-mono text-cyan-900">DATA_RECOVERY_PTR</div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button 
              onClick={handlePrev}
              className="text-cyan-600 hover:text-cyan-400 transition-colors uppercase font-bold text-xs"
            >
              [PREV]
            </button>
            
            <button 
              onClick={togglePlay}
              className="w-14 h-14 bg-black terminal-border flex items-center justify-center group active:scale-95 transition-transform"
            >
              {isPlaying ? (
                <Pause className="text-pink-500 fill-pink-500" size={24} />
              ) : (
                <Play className="text-cyan-400 fill-cyan-400 ml-1" size={24} />
              )}
            </button>

            <button 
              onClick={handleNext}
              className="text-cyan-600 hover:text-cyan-400 transition-colors uppercase font-bold text-xs"
            >
              [NEXT]
            </button>
          </div>

          <div className="flex items-center gap-2 text-white/20">
            <VolumeX size={16} />
            <span className="text-[9px] font-mono tracking-tighter uppercase">RELAY_ON</span>
          </div>
        </div>
      </div>
    </div>
  );
}
