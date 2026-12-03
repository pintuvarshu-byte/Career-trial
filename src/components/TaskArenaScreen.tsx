import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Loader2,
  Send,
  TrendingUp,
  Wand2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  AdaptationAction,
  CareerTrack,
  DifficultyLevel,
  TaskArtifact,
  TaskEvaluation,
  TaskVariant,
} from '../types/career';

interface TaskArenaScreenProps {
  career: CareerTrack;
  taskIndex: 0 | 1 | 2;
  taskVariant: TaskVariant;
  difficulty: DifficultyLevel;
  previousAdaptation: AdaptationAction | null;
  showHint: boolean;
  demoMode: boolean;
  isEvaluating: boolean;
  evaluation: TaskEvaluation | null;
  onSubmitAnswer: (answer: string) => void;
  onNext: () => void;
}

function ArtifactViewer({ artifact }: { artifact: TaskArtifact }) {
  if (artifact.type === 'table') {
    return (
      <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-slate-950/60">
        <div className="border-b border-white/10 px-4 py-2.5 text-xs font-medium text-slate-300">
          {artifact.title}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-slate-300">
                {artifact.headers.map((header) => (
                  <th
                    key={header}
                    className="px-3.5 py-2.5 font-mono font-medium whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono tabular-nums text-slate-200">
              {artifact.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-white/[0.02]">
                  {row.map((cell, cIdx) => {
                    const isEmpty = cell === '' || cell === 'NULL';
                    return (
                      <td
                        key={cIdx}
                        className={`px-3.5 py-2 whitespace-nowrap ${
                          isEmpty ? 'text-amber-300/90 italic' : 'text-slate-200'
                        }`}
                      >
                        {cell === '' ? '(blank)' : cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (artifact.type === 'code') {
    return (
      <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-slate-950/80">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs text-slate-300">
          <span className="font-mono">{artifact.title}</span>
          <span className="text-slate-500">{artifact.language}</span>
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-cyan-100">
          <code>{artifact.code}</code>
        </pre>
      </div>
    );
  }

  return (
    <div className="mt-4 rounded-xl border border-white/10 bg-slate-950/50 p-4">
      <div className="mb-3 text-xs font-medium text-slate-300">{artifact.title}</div>
      <div className="space-y-3">
        {artifact.items.map((item, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-white/10 bg-white/[0.03] p-3"
          >
            <p className="text-xs font-medium text-cyan-300">{item.source}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-200">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnimatedScore({ target }: { target: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let frameId = 0;
    const duration = 650;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased * 10) / 10);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  return <span className="font-mono tabular-nums">{display.toFixed(1)}</span>;
}

export function TaskArenaScreen({
  career,
  taskIndex,
  taskVariant,
  difficulty,
  previousAdaptation,
  showHint,
  demoMode,
  isEvaluating,
  evaluation,
  onSubmitAnswer,
  onNext,
}: TaskArenaScreenProps) {
  const [answer, setAnswer] = useState('');

  // Clear textarea when moving to a new task
  useEffect(() => {
    setAnswer('');
  }, [taskIndex, career.id, taskVariant.title]);

  const trimmedLength = answer.trim().length;
  const canSubmit = trimmedLength >= 20 && !isEvaluating && !evaluation;
  const progressPercent = ((taskIndex + (evaluation ? 1 : 0.35)) / 3) * 100;

  const difficultyLabel =
    difficulty.charAt(0).toUpperCase() + difficulty.slice(1);

  return (
    <motion.section
      key={`${career.id}-${taskIndex}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-5"
    >
      {/* Progress Stepper */}
      <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 backdrop-blur-xl sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-sm">
            <span className="font-display font-semibold text-white">
              Task {taskIndex + 1} of 3
            </span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span className="text-slate-300">{career.title}</span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span className="font-mono text-xs text-cyan-300">
              {difficultyLabel}
            </span>
          </div>

          {previousAdaptation === 'raised' && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/35 bg-violet-500/15 px-2.5 py-1 text-xs font-medium text-violet-200">
              <TrendingUp className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
              <span>Agent raised difficulty</span>
            </span>
          )}
          {previousAdaptation === 'hint' && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/35 bg-amber-500/15 px-2.5 py-1 text-xs font-medium text-amber-200">
              <Lightbulb className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              <span>Agent added a hint</span>
            </span>
          )}
        </div>

        {/* Stepper dots + animated bar */}
        <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>

      {/* Task Brief Card */}
      <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl shadow-[0_14px_40px_rgba(0,0,0,0.3)]">
        <p className="text-xs font-medium text-cyan-300">
          {career.tasks[taskIndex].topic}
        </p>
        <h1 className="mt-1.5 font-display text-2xl font-bold text-white">
          {taskVariant.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {taskVariant.scenario}
        </p>

        <div className="mt-4 rounded-xl border border-cyan-400/25 bg-cyan-500/[0.06] p-4">
          <p className="text-xs font-medium text-cyan-300">Your Task</p>
          <p className="mt-1 text-sm font-medium leading-relaxed text-white">
            {taskVariant.instruction}
          </p>
        </div>

        {taskVariant.artifact && <ArtifactViewer artifact={taskVariant.artifact} />}

        {/* Adaptive Hint Box if agent added a hint */}
        {showHint && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-start gap-3 rounded-xl border border-amber-400/30 bg-amber-500/10 p-4"
          >
            <Lightbulb
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-semibold text-amber-200">
                Agent Hint
              </p>
              <p className="mt-1 text-xs leading-relaxed text-amber-100/90">
                {taskVariant.hint}
              </p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Answer Input Card (hidden/locked cleanly once evaluated or while evaluating) */}
      {!evaluation && (
        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <label
              htmlFor="task-answer-textarea"
              className="text-sm font-semibold text-slate-100"
            >
              Your Response
            </label>

            {demoMode && (
              <button
                type="button"
                disabled={isEvaluating}
                onClick={() => setAnswer(taskVariant.sampleAnswer)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 text-xs font-medium text-cyan-200 transition-colors hover:bg-cyan-500/25 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Autofill sample answer</span>
              </button>
            )}
          </div>

          <textarea
            id="task-answer-textarea"
            rows={7}
            value={answer}
            disabled={isEvaluating}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Write your structured answer here (numbered steps or bullet points work great)..."
            className="w-full resize-y rounded-xl border border-white/15 bg-slate-950/75 p-4 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 disabled:opacity-60"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs">
              <span
                className={`font-mono tabular-nums ${
                  trimmedLength >= 20 ? 'text-cyan-300' : 'text-slate-400'
                }`}
              >
                {answer.length} chars
              </span>
              {trimmedLength < 20 && (
                <span className="text-slate-400">
                  · Enter at least {20 - trimmedLength} more characters to submit
                </span>
              )}
            </div>

            <button
              type="button"
              disabled={!canSubmit}
              onClick={() => onSubmitAnswer(answer)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0"
            >
              {isEvaluating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Agent is evaluating...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Answer</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Evaluating Banner */}
      {isEvaluating && !evaluation && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 rounded-2xl border border-violet-400/30 bg-violet-500/10 p-5 backdrop-blur-xl"
        >
          <Loader2
            className="h-5 w-5 animate-spin text-cyan-300"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-semibold text-white">
              Agent is evaluating your response...
            </p>
            <p className="text-xs text-slate-300">
              Checking criteria coverage, reasoning structure, and calibrating next task difficulty.
            </p>
          </div>
        </motion.div>
      )}

      {/* Feedback Card */}
      {evaluation && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-cyan-400/30 bg-slate-900/75 p-6 backdrop-blur-xl shadow-[0_16px_48px_rgba(6,182,212,0.12)]"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-medium text-cyan-300">
                  Agent Evaluation · {evaluation.usedLiveLlm ? 'Live LLM' : 'Simulated Agent'}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                    evaluation.adaptation === 'raised'
                      ? 'border-violet-400/40 bg-violet-500/15 text-violet-200'
                      : evaluation.adaptation === 'hint'
                        ? 'border-amber-400/40 bg-amber-500/15 text-amber-200'
                        : 'border-cyan-400/30 bg-cyan-500/10 text-cyan-200'
                  }`}
                >
                  {evaluation.adaptation === 'raised' && (
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {evaluation.adaptation === 'hint' && (
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{evaluation.adaptationBadge}</span>
                </span>
              </div>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-200">
                {evaluation.summary}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-right">
              <div className="text-xs text-slate-400">Task Score</div>
              <div className="mt-0.5 font-display text-3xl font-bold text-white">
                <AnimatedScore target={evaluation.score} />
                <span className="text-base font-normal text-slate-400"> / 10</span>
              </div>
            </div>
          </div>

          {/* 2 Strengths + 2 Improvements */}
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.06] p-4">
              <h3 className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Strengths</span>
              </h3>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-200">
                {evaluation.strengths.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1 text-emerald-400" aria-hidden="true">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-amber-400/20 bg-amber-500/[0.06] p-4">
              <h3 className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
                <span>Improvements</span>
              </h3>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-200">
                {evaluation.improvements.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1 text-amber-400" aria-hidden="true">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0"
            >
              <span>{taskIndex < 2 ? 'Next Task' : 'View Fit Score'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </motion.section>
  );
}
