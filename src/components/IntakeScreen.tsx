import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Bot, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { CAREERS } from '../data/careers';
import { computeStartingDifficulty } from '../engine/agentEngine';
import { CareerId, CareerTrack, IntakeProfile } from '../types/career';

interface IntakeScreenProps {
  career: CareerTrack;
  onChangeCareer: (careerId: CareerId) => void;
  onBack: () => void;
  onComplete: (profile: IntakeProfile) => void;
  onProfileUpdate: (statusText: string) => void;
}

const INTEREST_OPTIONS = [
  'Spotting patterns in numbers',
  'Shaping products & user value',
  'Designing intuitive flows',
  'Debugging & building systems',
];

const EXPERIENCE_OPTIONS: {
  id: IntakeProfile['experienceLevel'];
  label: string;
  sub: string;
}[] = [
  {
    id: 'beginner',
    label: 'Just exploring',
    sub: 'Starts at Easy difficulty',
  },
  {
    id: 'intermediate',
    label: 'Some coursework',
    sub: 'Starts at Medium difficulty',
  },
  {
    id: 'advanced',
    label: 'Hands-on projects',
    sub: 'Starts at Hard difficulty',
  },
];

function TypingDots() {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-2xl border border-white/10 bg-slate-800/70 px-4 py-3">
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400 [animation-delay:-0.25s]" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-400 [animation-delay:-0.12s]" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-300" />
    </div>
  );
}

export function IntakeScreen({
  career,
  onChangeCareer,
  onBack,
  onComplete,
  onProfileUpdate,
}: IntakeScreenProps) {
  const [stage, setStage] = useState<'typing_q1' | 'q1' | 'typing_q2' | 'q2' | 'ready'>('typing_q1');
  const [interestArea, setInterestArea] = useState<string | null>(null);
  const [experienceLevel, setExperienceLevel] =
    useState<IntakeProfile['experienceLevel'] | null>(null);

  // Reset chat flow smoothly whenever user switches career
  useEffect(() => {
    setStage('typing_q1');
    setInterestArea(null);
    setExperienceLevel(null);
    const timer = setTimeout(() => {
      setStage('q1');
    }, 650);
    return () => clearTimeout(timer);
  }, [career.id]);

  const handleSelectInterest = (option: string) => {
    setInterestArea(option);
    setStage('typing_q2');
    onProfileUpdate(`Interest noted: ${option}. Calibrating baseline...`);
    setTimeout(() => {
      setStage('q2');
    }, 650);
  };

  const handleSelectExperience = (exp: IntakeProfile['experienceLevel']) => {
    setExperienceLevel(exp);
    const startingDiff = computeStartingDifficulty(exp);
    setStage('ready');
    onProfileUpdate(
      `Background: ${exp}. Starting Task 1 at ${startingDiff.toUpperCase()} difficulty.`
    );
  };

  const handleLaunch = () => {
    if (!interestArea || !experienceLevel) return;
    onComplete({
      interestArea,
      experienceLevel,
      startingDifficulty: computeStartingDifficulty(experienceLevel),
    });
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-5"
    >
      {/* Top context row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Careers</span>
        </button>

        {/* Quick career switcher */}
        <div
          role="group"
          aria-label="Switch career track"
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/70 p-1"
        >
          {CAREERS.map((c) => {
            const active = c.id === career.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onChangeCareer(c.id)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                  active
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {c.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat-style Agent Intake Card */}
      <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl shadow-[0_16px_48px_rgba(0,0,0,0.35)] sm:p-7">
        <div className="border-b border-white/10 pb-4">
          <h1 className="font-display text-2xl font-bold text-white">
            {career.title} Trial Intake
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Two quick questions so the agent can tailor your starting difficulty.
          </p>
        </div>

        <div className="mt-6 space-y-5">
          {/* Agent Greeting */}
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
              <Bot className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="max-w-xl rounded-2xl rounded-tl-sm border border-white/10 bg-slate-800/60 px-4 py-3 text-sm leading-relaxed text-slate-200">
              Welcome to the <strong className="text-white">{career.title}</strong> simulation.
              You&apos;ll tackle 3 realistic scenarios and get instant feedback after each one.
            </div>
          </div>

          {/* Typing or Question 1 */}
          {stage === 'typing_q1' ? (
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </div>
              <TypingDots />
            </div>
          ) : (
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="flex-1 space-y-3">
                <div className="max-w-xl rounded-2xl rounded-tl-sm border border-white/10 bg-slate-800/60 px-4 py-3 text-sm text-slate-200">
                  First, what kind of problems excite you most?
                </div>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((opt) => {
                    const selected = interestArea === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectInterest(opt)}
                        className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                          selected
                            ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100 shadow-[0_0_16px_rgba(6,182,212,0.25)]'
                            : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-violet-400/50 hover:bg-white/[0.08] hover:text-white'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* User Answer 1 */}
          {interestArea && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start justify-end gap-3"
            >
              <div className="rounded-2xl rounded-tr-sm bg-gradient-to-r from-violet-600/80 to-cyan-600/80 px-4 py-2.5 text-sm font-medium text-white">
                {interestArea}
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-slate-200">
                <User className="h-4 w-4" aria-hidden="true" />
              </div>
            </motion.div>
          )}

          {/* Typing or Question 2 */}
          {stage === 'typing_q2' && (
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </div>
              <TypingDots />
            </div>
          )}

          {(stage === 'q2' || stage === 'ready') && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-3"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="flex-1 space-y-3">
                <div className="max-w-xl rounded-2xl rounded-tl-sm border border-white/10 bg-slate-800/60 px-4 py-3 text-sm text-slate-200">
                  Got it. How much hands-on experience do you have with{' '}
                  <strong className="text-white">{career.title}</strong> work so far?
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {EXPERIENCE_OPTIONS.map((exp) => {
                    const selected = experienceLevel === exp.id;
                    return (
                      <button
                        key={exp.id}
                        type="button"
                        onClick={() => handleSelectExperience(exp.id)}
                        className={`rounded-xl border p-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                          selected
                            ? 'border-cyan-400 bg-cyan-500/20 text-white shadow-[0_0_18px_rgba(6,182,212,0.22)]'
                            : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-violet-400/50 hover:bg-white/[0.08] hover:text-white'
                        }`}
                      >
                        <div className="text-sm font-semibold">{exp.label}</div>
                        <div className="mt-0.5 text-xs text-slate-400">{exp.sub}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* Ready confirmation + Start Task 1 */}
          {stage === 'ready' && experienceLevel && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-start justify-between gap-4 rounded-xl border border-cyan-400/30 bg-gradient-to-r from-violet-500/10 to-cyan-500/10 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-semibold text-white">
                  Profile calibrated · Starting at{' '}
                  <span className="capitalize text-cyan-300">
                    {computeStartingDifficulty(experienceLevel)}
                  </span>{' '}
                  difficulty
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  The agent will dynamically raise difficulty or add hints based on your answers.
                </p>
              </div>
              <button
                type="button"
                onClick={handleLaunch}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0"
              >
                <span>Begin Task 1</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
