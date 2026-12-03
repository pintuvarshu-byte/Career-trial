import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Award,
  Compass,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { CareerId, CareerTrack, TrialResults } from '../types/career';

interface ResultsScreenProps {
  career: CareerTrack;
  results: TrialResults;
  onRestart: () => void;
  onTryAnother: () => void;
  onSelectAlternative: (careerId: CareerId) => void;
}

function FitScoreGauge({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const radius = 64;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    let frameId = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  const offset = circumference - (count / 100) * circumference;

  return (
    <div className="relative flex h-44 w-44 items-center justify-center">
      <svg className="h-44 w-44 -rotate-90" viewBox="0 0 160 160" aria-hidden="true">
        <defs>
          <linearGradient id="fitGaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="12"
        />
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="url(#fitGaugeGrad)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-mono text-4xl font-bold text-white tabular-nums">
          {count}%
        </span>
        <span className="mt-1 text-xs font-medium text-slate-400">Fit Score</span>
      </div>
    </div>
  );
}

export function ResultsScreen({
  career,
  results,
  onRestart,
  onTryAnother,
  onSelectAlternative,
}: ResultsScreenProps) {
  // Trigger confetti celebration when Fit Score is 75+
  useEffect(() => {
    if (results.fitScore < 75) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = setTimeout(() => {
      confetti({
        particleCount: 85,
        spread: 72,
        origin: { y: 0.6 },
        colors: ['#7C3AED', '#06B6D4', '#38BDF8', '#A78BFA'],
      });
    }, 350);

    return () => clearTimeout(timer);
  }, [results.fitScore]);

  const verdictColor =
    results.verdict === 'Strong Match'
      ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200'
      : results.verdict === 'Worth Exploring'
        ? 'border-violet-400/40 bg-violet-500/15 text-violet-200'
        : 'border-amber-400/40 bg-amber-500/15 text-amber-200';

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      {/* Top Score + Verdict + Radar Card */}
      <div className="rounded-2xl border border-white/10 bg-slate-900/65 p-6 backdrop-blur-xl shadow-[0_18px_50px_rgba(0,0,0,0.4)] sm:p-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* Left: Gauge & Verdict */}
          <div className="flex flex-col items-center text-center md:col-span-5 md:items-start md:text-left">
            <span className="text-xs font-medium text-cyan-300">
              {career.title} Simulation Complete
            </span>

            <div className="mt-4">
              <FitScoreGauge target={results.fitScore} />
            </div>

            <div
              className={`mt-4 inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold ${verdictColor}`}
            >
              {results.fitScore >= 75 ? (
                <Award className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{results.verdict}</span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {results.verdictDescription}
            </p>
          </div>

          {/* Right: Recharts 5-Skill Radar */}
          <div className="md:col-span-7">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-white">
                5-Skill Capability Profile
              </h2>
              <span className="text-xs text-slate-400">Scale 0–100</span>
            </div>
            <div className="h-72 w-full rounded-xl border border-white/10 bg-slate-950/50 p-2">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="72%" data={results.skills}>
                  <PolarGrid stroke="rgba(148, 163, 184, 0.18)" />
                  <PolarAngleAxis
                    dataKey="skill"
                    tick={{ fill: '#CBD5E1', fontSize: 12, fontWeight: 500 }}
                  />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 100]}
                    tick={{ fill: '#64748B', fontSize: 10 }}
                    axisLine={false}
                  />
                  <Radar
                    name="Your Score"
                    dataKey="score"
                    stroke="#06B6D4"
                    strokeWidth={2.5}
                    fill="#7C3AED"
                    fillOpacity={0.38}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      borderColor: 'rgba(255,255,255,0.12)',
                      borderRadius: '10px',
                      fontSize: '12px',
                      color: '#F1F5F9',
                    }}
                    formatter={(value) => [`${value ?? 0}%`, 'Skill Score']}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Task-by-Task Breakdown */}
        <div className="mt-7 border-t border-white/10 pt-5">
          <h3 className="text-xs font-semibold tracking-wide text-slate-400">
            Task Breakdown
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {results.evaluations.map((ev, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span>
                    Task {idx + 1} ·{' '}
                    <span className="capitalize text-slate-300">{ev.difficulty}</span>
                  </span>
                  <span className="font-mono font-semibold text-cyan-300 tabular-nums">
                    {ev.score.toFixed(1)}/10
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-medium text-slate-100 line-clamp-1">
                  {ev.taskTitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2 Recommended Alternative Careers */}
      <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-cyan-400" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-white">
            Recommended Alternative Careers
          </h2>
        </div>
        <p className="mt-1 text-xs text-slate-400">
          Based on your strongest skill dimensions during this simulation.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {results.recommendations.map((rec) => (
            <div
              key={rec.careerId}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-cyan-400/40"
            >
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  {rec.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {rec.reason}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="text-[11px] text-slate-400">{rec.matchHint}</span>
                <button
                  type="button"
                  onClick={() => onSelectAlternative(rec.careerId)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0"
                >
                  <span>Try {rec.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Restart {career.title}</span>
        </button>

        <button
          type="button"
          onClick={onTryAnother}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-cyan-400"
        >
          <span>Try Another Career</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </motion.section>
  );
}
