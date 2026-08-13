import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles, TrendingUp, Activity, BarChart2, Zap } from 'lucide-react';
import { IndexData } from '../types';
import { TrendingHeadlines } from './TrendingHeadlines';

interface HeroProps {
  niftyIndex: IndexData;
  sensexIndex: IndexData;
  onExploreClick: () => void;
  onAiCopilotClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  niftyIndex,
  sensexIndex,
  onExploreClick,
  onAiCopilotClick,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '1Y' | '5Y'>('1D');
  const [hoverData, setHoverData] = useState<{ price: number; change: string } | null>(null);

  // Canvas drawing logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let w = 0;
    let h = 0;
    let points: { x: number; y: number }[] = [];
    let offset = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * 2;
      canvas.height = h * 2;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.scale(2, 2);
      generatePoints();
    };

    const generatePoints = () => {
      points = [];
      let y = h * 0.6;
      const step = 3;
      const tfMultiplier = timeframe === '1D' ? 1 : timeframe === '1W' ? 1.5 : 2;

      for (let x = 0; x <= w + 30; x += step) {
        y += (Math.random() - 0.48) * (4 * tfMultiplier);
        y = Math.max(h * 0.25, Math.min(h * 0.82, y));
        points.push({ x, y });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Grid lines
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.15)';
      ctx.lineWidth = 0.5;
      for (let i = 1; i < 5; i++) {
        const y = (h / 5) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      if (points.length < 2) return;

      // Gradient Fill
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, 'rgba(16, 185, 129, 0.25)');
      grad.addColorStop(1, 'rgba(16, 185, 129, 0.01)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let i = 0; i < points.length; i++) {
        ctx.lineTo(points[i].x - offset, points[i].y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Main line
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.5;
      ctx.lineJoin = 'round';
      ctx.beginPath();

      for (let i = 0; i < points.length; i++) {
        const px = points[i].x - offset;
        if (px >= -5 && px <= w + 5) {
          if (i === 0 || points[i - 1].x - offset < -5) {
            ctx.moveTo(px, points[i].y);
          } else {
            ctx.lineTo(px, points[i].y);
          }
        }
      }
      ctx.stroke();

      // Glowing pulsating end dot
      const last = points[points.length - 1];
      const lx = last.x - offset;
      if (lx > 0 && lx < w) {
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(lx, last.y, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(lx, last.y, 12, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.2)';
        ctx.fill();
      }

      // Animate stream
      offset += 0.8;
      if (offset > 20) {
        offset = 0;
        points.shift();
        let lastY = points[points.length - 1].y;
        lastY += (Math.random() - 0.48) * 4;
        lastY = Math.max(h * 0.25, Math.min(h * 0.82, lastY));
        points.push({ x: points[points.length - 1].x + 3, y: lastY });
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [timeframe]);

  return (
    <section className="relative pt-10 pb-12 sm:pt-16 sm:pb-20 px-4 sm:px-6 lg:px-8 text-center overflow-hidden bg-radial from-emerald-500/5 via-transparent to-transparent">
      {/* Background Subtle Shapes */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/5 blur-3xl rounded-full pointer-events-none -z-10"></div>

      {/* Hero Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-semibold mb-6 shadow-2xs">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span>Live market insights updated every minute</span>
      </div>

      {/* Headline */}
      <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-[1.12]">
        Your <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">Finsight</span> into smarter investing
      </h1>

      {/* Subtitle */}
      <p className="mt-4 sm:mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
        Curated stock market analysis, real-time updates, and expert-verified insights from India&apos;s top finance voices — distilled into actionable intelligence.
      </p>

      {/* Hero CTAs */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        <a
          href="#intelligence"
          onClick={onExploreClick}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-sm hover:bg-slate-800 dark:hover:bg-slate-100 shadow-lg shadow-slate-900/10 transition-all transform hover:-translate-y-0.5 cursor-pointer"
        >
          <span>Explore Insights</span>
          <ArrowRight className="w-4 h-4" />
        </a>

        <button
          onClick={onAiCopilotClick}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm hover:border-emerald-500/50 shadow-xs transition-all cursor-pointer group"
        >
          <Sparkles className="w-4 h-4 text-emerald-500 group-hover:rotate-12 transition-transform" />
          <span>Ask AI Market Assistant</span>
        </button>
      </div>

      {/* Hero Interactive Chart Container */}
      <div className="mt-10 sm:mt-12 max-w-4xl mx-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 shadow-2xl overflow-hidden backdrop-blur-md relative">
        {/* Top Overlay Stats */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-left">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Nifty 50 Index
              </span>
              <span className="text-xl sm:text-2xl font-bold font-mono text-slate-900 dark:text-white flex items-center gap-2">
                {niftyIndex.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full flex items-center">
                  <TrendingUp className="w-3 h-3 mr-0.5 inline" />
                  +{niftyIndex.changePercent}%
                </span>
              </span>
            </div>

            <div className="hidden sm:block border-l border-slate-200 dark:border-slate-800 pl-6">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Sensex Benchmark
              </span>
              <span className="text-xl font-bold font-mono text-slate-800 dark:text-slate-200">
                {sensexIndex.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Timeframe Selector Pills */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/90 p-1 rounded-lg">
            {(['1D', '1W', '1M', '1Y', '5Y'] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                  timeframe === tf
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        {/* Canvas Wrap */}
        <div className="relative h-48 sm:h-64 w-full bg-slate-50/50 dark:bg-slate-950/50">
          <canvas ref={canvasRef} className="block w-full h-full" />

          <div className="absolute bottom-3 right-4 flex items-center gap-2 text-[11px] font-mono text-slate-400">
            <Activity className="w-3.5 h-3.5 text-emerald-500" />
            <span>Streaming Live Tick Pipeline</span>
          </div>
        </div>
      </div>

      {/* Top 3 Trending Financial Headlines Grounded by Google Search */}
      <TrendingHeadlines />
    </section>
  );
};
