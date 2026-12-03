import { ArrowRight, BarChart3, Code2, Layers, PenTool } from 'lucide-react';
import { motion } from 'framer-motion';
import { CAREERS } from '../data/careers';
import { CareerId, CareerTrack } from '../types/career';

interface LandingScreenProps {
  onSelectCareer: (careerId: CareerId) => void;
  onStartTrial: () => void;
}

const ICON_MAP: Record<CareerTrack['iconName'], typeof BarChart3> = {
  BarChart3,
  Layers,
  PenTool,
  Code2,
};

export function LandingScreen({
  onSelectCareer,
  onStartTrial,
}: LandingScreenProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-6xl py-6 sm:py-10"
    >
      {/* Hero Section */}
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-medium tracking-wide text-cyan-300">
          Interactive AI Career Simulator · 3 Adaptive Mini-Tasks · ~4 Minutes
        </p>

        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl [text-wrap:balance]">
          Don&apos;t guess your career.{' '}
          <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
            Test-drive it.
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Pick a role below and step into a live simulation. Our adaptive agent plans
          your challenge, evaluates your real decisions, adjusts difficulty on the fly,
          and computes your personalized Fit Score.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onStartTrial}
            className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(124,58,237,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(6,182,212,0.45)] focus-visible:outline-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0"
          >
            <span>Start Your Trial</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      {/* 4 Career Cards Grid */}
      <div className="mt-12 sm:mt-14">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-slate-100 sm:text-xl">
            Choose a career track to test-drive
          </h2>
          <span className="text-xs text-slate-400">
            4 roles · 3 adaptive challenges each
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {CAREERS.map((career, idx) => {
            const Icon = ICON_MAP[career.iconName];
            return (
              <motion.button
                key={career.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.25,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => onSelectCareer(career.id)}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/55 p-6 text-left backdrop-blur-xl transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-900/80 hover:shadow-[0_14px_40px_rgba(124,58,237,0.22),0_0_24px_rgba(6,182,212,0.16)] focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-cyan-300 transition-colors group-hover:border-cyan-400/40 group-hover:text-cyan-200">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition-colors group-hover:text-cyan-300">
                      <span>Try role</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    {career.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {career.oneLineDescription}
                  </p>
                </div>

                <p className="mt-5 border-t border-white/10 pt-3.5 text-xs text-slate-400">
                  {career.previewTag}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
