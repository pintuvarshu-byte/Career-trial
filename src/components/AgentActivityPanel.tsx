import { CheckCircle2, Circle, Cpu, Loader2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { AgentTimelineStep, DifficultyLevel } from '../types/career';

interface AgentActivityPanelProps {
  steps: AgentTimelineStep[];
  activeCareerTitle: string | null;
  currentDifficulty: DifficultyLevel;
  modeLabel: 'Simulated Agent' | 'Live LLM Mode';
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function TimelineContent({
  steps,
  activeCareerTitle,
  currentDifficulty,
  modeLabel,
}: Omit<AgentActivityPanelProps, 'mobileOpen' | 'onCloseMobile'>) {
  const difficultyLabel =
    currentDifficulty.charAt(0).toUpperCase() + currentDifficulty.slice(1);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <h2 className="font-display text-sm font-semibold tracking-tight text-slate-100">
              Agent Activity
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {activeCareerTitle ? `${activeCareerTitle} · ${difficultyLabel}` : 'Awaiting career selection'}
            {' · '}
            <span className="text-cyan-300">{modeLabel}</span>
          </p>
        </div>
      </div>

      <ol className="relative space-y-4" aria-label="Agent execution loop">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const isRunning = step.status === 'running';
          const isDone = step.status === 'done';

          return (
            <li key={step.id} className="relative flex items-start gap-3">
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={`absolute left-[11px] top-6 h-[calc(100%-6px)] w-px transition-colors duration-300 ${
                    isDone
                      ? 'bg-gradient-to-b from-cyan-400/70 to-violet-500/40'
                      : 'bg-white/10'
                  }`}
                />
              )}

              <div className="relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0B1020]">
                {isDone && (
                  <CheckCircle2
                    className="h-5 w-5 text-cyan-400"
                    aria-label="Completed"
                  />
                )}
                {isRunning && (
                  <Loader2
                    className="h-5 w-5 animate-spin text-violet-400"
                    aria-label="Running"
                  />
                )}
                {step.status === 'pending' && (
                  <Circle
                    className="h-4 w-4 text-slate-600"
                    aria-label="Pending"
                  />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-sm font-medium transition-colors ${
                      isRunning
                        ? 'text-violet-200'
                        : isDone
                          ? 'text-slate-100'
                          : 'text-slate-400'
                    }`}
                  >
                    {step.label}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                    {step.loopPhase}
                  </span>
                </div>
                <p
                  className={`mt-0.5 text-xs leading-relaxed ${
                    isRunning
                      ? 'text-cyan-300/90'
                      : isDone
                        ? 'text-slate-400'
                        : 'text-slate-500'
                  }`}
                >
                  {step.detail}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function AgentActivityPanel({
  steps,
  activeCareerTitle,
  currentDifficulty,
  modeLabel,
  mobileOpen,
  onCloseMobile,
}: AgentActivityPanelProps) {
  return (
    <>
      {/* Desktop persistent side panel */}
      <aside
        aria-label="Agent Activity Panel"
        className="hidden lg:block lg:w-80 lg:shrink-0"
      >
        <div className="sticky top-24 rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
          <TimelineContent
            steps={steps}
            activeCareerTitle={activeCareerTitle}
            currentDifficulty={currentDifficulty}
            modeLabel={modeLabel}
          />
        </div>
      </aside>

      {/* Mobile collapsible drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={onCloseMobile}
              className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              aria-label="Agent Activity Mobile Panel"
              className="absolute right-0 top-0 h-full w-full max-w-xs border-l border-white/10 bg-[#0E1529] p-5 shadow-2xl overflow-y-auto"
            >
              <div className="mb-4 flex items-center justify-end">
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close agent activity panel"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <TimelineContent
                steps={steps}
                activeCareerTitle={activeCareerTitle}
                currentDifficulty={currentDifficulty}
                modeLabel={modeLabel}
              />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
