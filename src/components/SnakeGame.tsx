import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, RefreshCw } from 'lucide-react';

const GRID_SIZE = 24;
const INITIAL_SNAKE = [{ x: 12, y: 12 }, { x: 12, y: 13 }, { x: 12, y: 14 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 120;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setFood(generateFood());
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 1);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, score, highScore, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y !== 1) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y !== -1) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x !== 1) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x !== -1) setDirection({ x: 1, y: 0 }); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, INITIAL_SPEED);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;
    ctx.fillStyle = '#030303';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Matrix-style faint grid
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath(); ctx.moveTo(i * size, 0); ctx.lineTo(i * size, canvas.height); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i * size); ctx.lineTo(canvas.width, i * size); ctx.stroke();
    }

    // Target Data Packet (Food)
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 15; ctx.shadowColor = '#ff00ff';
    ctx.fillRect(food.x * size + 2, food.y * size + 2, size - 4, size - 4);
    ctx.shadowBlur = 0;

    // Neural Chain (Snake)
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#00ffff' : 'rgba(0, 255, 255, 0.4)';
      if (index === 0) {
        ctx.shadowBlur = 10; ctx.shadowColor = '#00ffff';
      }
      ctx.fillRect(segment.x * size + 1, segment.y * size + 1, size - 2, size - 2);
      ctx.shadowBlur = 0;
    });
  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center">
      <div className="mb-10 flex gap-12 items-center">
        <div className="text-center">
          <p className="text-[12px] uppercase tracking-[0.4em] text-cyan-700 font-mono mb-2">RAW_SCORE</p>
          <p className="text-7xl font-bold font-sans text-cyan-400 glitch-text leading-none">
            {score.toString().padStart(3, '0')}
          </p>
        </div>
        <div className="text-center opacity-40">
          <p className="text-[12px] uppercase tracking-[0.4em] text-pink-900 font-mono mb-2">RECORD_VAL</p>
          <p className="text-7xl font-bold font-sans text-pink-700 leading-none">
            {highScore.toString().padStart(3, '0')}
          </p>
        </div>
      </div>

      <div className="relative p-1 terminal-border bg-black">
        <canvas ref={canvasRef} width={480} height={480} className="block group-hover:opacity-80 transition-opacity" />
        
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md z-30"
            >
              <h2 className={`text-5xl font-bold uppercase tracking-[0.2em] mb-8 glitch-text ${isGameOver ? 'text-pink-500' : 'text-cyan-400'}`}>
                {isGameOver ? 'CORE_CRASHED' : 'PROCESS_HALTED'}
              </h2>
              
              {isGameOver && (
                <div className="flex items-center gap-4 text-white/40 mb-12 font-mono text-xl">
                   <Terminal size={24} />
                   <span>RECOVERY_PTS: {score}</span>
                </div>
              )}

              <button
                onClick={isGameOver ? resetGame : () => setIsPaused(false)}
                className="btn-glitch text-lg"
              >
                <div className="flex items-center gap-3">
                  <RefreshCw size={20} className={isGameOver ? 'animate-spin' : ''} />
                  <span>{isGameOver ? 'REINITIAL_LOAD' : 'RESUME_STREAM'}</span>
                </div>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex gap-8 text-[11px] text-cyan-900 font-mono uppercase tracking-[0.3em] overflow-hidden whitespace-nowrap">
        <span>&gt; INTERFACE_READY</span>
        <span className="hidden md:inline animate-tear">&gt; NEURAL_LINK_SECURED</span>
        <span>&gt; DATA_SYNC_ACTIVE</span>
      </div>
    </div>
  );
}
