import { useCallback, useMemo, useRef, useState } from 'react';
import { Activity, Compass, Settings, Sparkles } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { AgentActivityPanel } from './components/AgentActivityPanel';
import { IntakeScreen } from './components/IntakeScreen';
import { LandingScreen } from './components/LandingScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { SettingsDrawer } from './components/SettingsDrawer';
import { TaskArenaScreen } from './components/TaskArenaScreen';
import { CAREERS, CAREERS_BY_ID } from './data/careers';
import {
  computeAdaptation,
  computeTrialResults,
  evaluateTaskAnswer,
} from './engine/agentEngine';
import {
  AdaptationAction,
  AgentStepId,
  AgentStepStatus,
  AgentTimelineStep,
  CareerId,
  DifficultyLevel,
  IntakeProfile,
  ScreenStage,
  TaskEvaluation,
  TrialResults,
} from './types/career';

function createInitialSteps(): AgentTimelineStep[] {
  return [
    {
      id: 'analyzing_profile',
      label: 'Analyzing profile',
      loopPhase: 'Plan',
      status: 'pending',
      detail: 'Waiting for career selection & intake preferences.',
    },
    {
      id: 'generating_task',
      label: 'Generating task',
      loopPhase: 'Act',
      status: 'pending',
      detail: 'Selects scenario variant calibrated to current skill level.',
    },
    {
      id: 'evaluating_answer',
      label: 'Evaluating answer',
      loopPhase: 'Observe',
      status: 'pending',
      detail: 'Scores criteria coverage, depth, and reasoning clarity.',
    },
    {
      id: 'adapting_difficulty',
      label: 'Adapting difficulty',
      loopPhase: 'Adapt',
      status: 'pending',
      detail: 'Raises challenge (>=7) or adds a contextual hint (<5).',
    },
    {
      id: 'calculating_fit_score',
      label: 'Calculating fit score',
      loopPhase: 'Synthesize',
      status: 'pending',
      detail: 'Computes weighted Fit Score & 5-skill radar profile.',
    },
  ];
}

export default function App() {
  const [screen, setScreen] = useState<ScreenStage>('landing');
  const [selectedCareerId, setSelectedCareerId] = useState<CareerId>('data-analyst');
  const [intakeProfile, setIntakeProfile] = useState<IntakeProfile | null>(null);

  const [taskIndex, setTaskIndex] = useState<0 | 1 | 2>(0);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('easy');
  const [showHint, setShowHint] = useState(false);
  const [previousAdaptation, setPreviousAdaptation] =
    useState<AdaptationAction | null>(null);

  const [isEvaluating, setIsEvaluating] = useState(false);
  const [currentEvaluation, setCurrentEvaluation] =
    useState<TaskEvaluation | null>(null);
  const [evaluations, setEvaluations] = useState<TaskEvaluation[]>([]);
  const [results, setResults] = useState<TrialResults | null>(null);

  const [demoMode, setDemoMode] = useState(false);
  const [anthropicApiKey, setAnthropicApiKey] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileAgentOpen, setMobileAgentOpen] = useState(false);
  const [agentSteps, setAgentSteps] = useState<AgentTimelineStep[]>(createInitialSteps);

  // Guard against stale async callbacks if user restarts mid-evaluation
  const sessionTokenRef = useRef(0);

  const activeCareer = useMemo(
    () => CAREERS_BY_ID[selectedCareerId] ?? CAREERS[0],
    [selectedCareerId]
  );

  const currentTaskVariant = activeCareer.tasks[taskIndex].variants[difficulty];

  const updateAgentStep = useCallback(
    (id: AgentStepId, status: AgentStepStatus, detail?: string) => {
      setAgentSteps((prev) =>
        prev.map((step) =>
          step.id === id
            ? { ...step, status, detail: detail ?? step.detail }
            : step
        )
      );
    },
    []
  );

  const resetTrialState = useCallback((careerId: CareerId, nextScreen: ScreenStage) => {
    sessionTokenRef.current += 1;
    setSelectedCareerId(careerId);
    setIntakeProfile(null);
    setTaskIndex(0);
    setDifficulty('easy');
    setShowHint(false);
    setPreviousAdaptation(null);
    setIsEvaluating(false);
    setCurrentEvaluation(null);
    setEvaluations([]);
    setResults(null);
    setScreen(nextScreen);

    const fresh = createInitialSteps();
    if (nextScreen === 'intake') {
      fresh[0] = {
        ...fresh[0],
        status: 'running',
        detail: `Gathering intake context for ${CAREERS_BY_ID[careerId]?.title ?? 'role'}.`,
      };
    }
    setAgentSteps(fresh);
  }, []);

  const handleSelectCareer = (careerId: CareerId) => {
    resetTrialState(careerId, 'intake');
  };

  const handleStartTrial = () => {
    resetTrialState(selectedCareerId, 'intake');
  };

  const handleIntakeProfileNote = (statusText: string) => {
    updateAgentStep('analyzing_profile', 'running', statusText);
  };

  const handleCompleteIntake = (profile: IntakeProfile) => {
    const token = sessionTokenRef.current;
    setIntakeProfile(profile);
    setDifficulty(profile.startingDifficulty);
    setTaskIndex(0);
    setShowHint(false);
    setPreviousAdaptation(null);
    setCurrentEvaluation(null);
    setEvaluations([]);

    updateAgentStep(
      'analyzing_profile',
      'done',
      `Profile ready (${profile.experienceLevel}) -> ${profile.startingDifficulty} baseline.`
    );
    updateAgentStep(
      'generating_task',
      'running',
      `Preparing Task 1 of 3 (${profile.startingDifficulty}) for ${activeCareer.title}...`
    );

    setScreen('arena');

    setTimeout(() => {
      if (sessionTokenRef.current !== token) return;
      updateAgentStep(
        'generating_task',
        'done',
        `Loaded Task 1: "${activeCareer.tasks[0].variants[profile.startingDifficulty].title}".`
      );
    }, 320);
  };

  const handleSubmitAnswer = async (answer: string) => {
    const token = sessionTokenRef.current;
    setIsEvaluating(true);
    updateAgentStep(
      'evaluating_answer',
      'running',
      anthropicApiKey.trim()
        ? 'Calling live Claude evaluator (with automatic fallback)...'
        : `Scoring Task ${taskIndex + 1} against ${currentTaskVariant.criteria.length} role criteria...`
    );

    // Ensure ~1.5s visible agent evaluation cadence
    const minDelay = new Promise<void>((resolve) => setTimeout(resolve, 1450));
    const [evaluation] = await Promise.all([
      evaluateTaskAnswer({
        career: activeCareer,
        task: currentTaskVariant,
        taskSlotIndex: taskIndex,
        answer,
        anthropicApiKey,
      }),
      minDelay,
    ]);

    if (sessionTokenRef.current !== token) return;

    updateAgentStep(
      'evaluating_answer',
      'done',
      `Scored ${evaluation.score.toFixed(1)}/10 (${evaluation.matchedCriteriaIds.length}/${currentTaskVariant.criteria.length} criteria matched).`
    );

    updateAgentStep(
      'adapting_difficulty',
      'running',
      'Calibrating next step difficulty...'
    );

    setTimeout(() => {
      if (sessionTokenRef.current !== token) return;
      updateAgentStep(
        'adapting_difficulty',
        'done',
        `${evaluation.adaptationBadge} (score ${evaluation.score.toFixed(1)}/10).`
      );
      setIsEvaluating(false);
      setCurrentEvaluation(evaluation);
      setEvaluations((prev) => [...prev, evaluation]);
    }, 260);
  };

  const handleNextFromTask = () => {
    if (!currentEvaluation) return;
    const token = sessionTokenRef.current;

    if (taskIndex < 2) {
      const nextIndex = (taskIndex + 1) as 1 | 2;
      const adaptationResult = computeAdaptation(
        currentEvaluation.score,
        difficulty
      );

      setTaskIndex(nextIndex);
      setDifficulty(adaptationResult.nextDifficulty);
      setShowHint(adaptationResult.showHintOnNext);
      setPreviousAdaptation(adaptationResult.adaptation);
      setCurrentEvaluation(null);

      updateAgentStep(
        'generating_task',
        'running',
        `Loading Task ${nextIndex + 1} at ${adaptationResult.nextDifficulty} difficulty...`
      );
      updateAgentStep(
        'evaluating_answer',
        'pending',
        `Awaiting your Task ${nextIndex + 1} submission.`
      );
      updateAgentStep(
        'adapting_difficulty',
        'pending',
        'Will adapt after Task ' + (nextIndex + 1) + ' evaluation.'
      );

      setTimeout(() => {
        if (sessionTokenRef.current !== token) return;
        const nextTitle =
          activeCareer.tasks[nextIndex].variants[adaptationResult.nextDifficulty].title;
        updateAgentStep(
          'generating_task',
          'done',
          `Loaded Task ${nextIndex + 1}: "${nextTitle}" (${adaptationResult.nextDifficulty}).`
        );
      }, 280);
    } else {
      // Final task finished -> Compute Fit Score
      const profile: IntakeProfile = intakeProfile ?? {
        interestArea: 'Spotting patterns in numbers',
        experienceLevel: 'intermediate',
        startingDifficulty: 'medium',
      };

      updateAgentStep(
        'calculating_fit_score',
        'running',
        'Aggregating weighted task scores and 5-skill profile...'
      );

      setTimeout(() => {
        if (sessionTokenRef.current !== token) return;
        const computed = computeTrialResults(activeCareer, evaluations, profile);
        setResults(computed);
        updateAgentStep(
          'calculating_fit_score',
          'done',
          `Fit Score: ${computed.fitScore}% (${computed.verdict}).`
        );
        setScreen('results');
      }, 360);
    }
  };

  const handleRestartCareer = () => {
    resetTrialState(selectedCareerId, 'intake');
  };

  const handleTryAnotherCareer = () => {
    resetTrialState(selectedCareerId, 'landing');
  };

  const showSidePanel = screen !== 'landing';

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#0B1020] text-slate-100">
      {/* Subtle animated gradient mesh backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="bg-mesh-orb absolute -left-32 -top-32 h-[34rem] w-[34rem] rounded-full bg-violet-600/20 blur-[130px]" />
        <div
          className="bg-mesh-orb absolute -right-28 top-1/4 h-[30rem] w-[30rem] rounded-full bg-cyan-500/15 blur-[130px]"
          style={{ animationDelay: '-7s' }}
        />
        <div
          className="bg-mesh-orb absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full bg-indigo-600/15 blur-[130px]"
          style={{ animationDelay: '-12s' }}
        />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1020]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => resetTrialState(selectedCareerId, 'landing')}
            className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 text-white shadow-md shadow-violet-600/30">
              <Compass className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              CareerTrial
            </span>
          </button>

          {/* Right Controls: Demo Mode Toggle, Mobile Activity Toggle, Settings */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              role="switch"
              aria-checked={demoMode}
              onClick={() => setDemoMode((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0 ${
                demoMode
                  ? 'border-cyan-400/60 bg-gradient-to-r from-violet-600/30 to-cyan-500/30 text-cyan-100 shadow-[0_0_20px_rgba(6,182,212,0.28)]'
                  : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Sparkles
                className={`h-3.5 w-3.5 ${demoMode ? 'text-cyan-300' : 'text-slate-400'}`}
                aria-hidden="true"
              />
              <span>Demo Mode</span>
              <span
                className={`inline-flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${
                  demoMode ? 'bg-cyan-400' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`h-3 w-3 rounded-full bg-slate-950 transition-transform ${
                    demoMode ? 'translate-x-3' : 'translate-x-0'
                  }`}
                />
              </span>
            </button>

            {showSidePanel && (
              <button
                type="button"
                onClick={() => setMobileAgentOpen(true)}
                aria-label="Open agent activity timeline"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 lg:hidden focus-visible:outline-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0"
              >
                <Activity className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                <span>Agent</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="Open agent settings"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0"
            >
              <Settings className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Settings</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <div
          className={
            showSidePanel
              ? 'flex flex-col gap-7 lg:flex-row lg:items-start'
              : 'w-full'
          }
        >
          <div className="min-w-0 flex-1">
            <AnimatePresence mode="wait">
              {screen === 'landing' && (
                <LandingScreen
                  key="landing"
                  onSelectCareer={handleSelectCareer}
                  onStartTrial={handleStartTrial}
                />
              )}

              {screen === 'intake' && (
                <IntakeScreen
                  key="intake"
                  career={activeCareer}
                  onChangeCareer={(id) => resetTrialState(id, 'intake')}
                  onBack={() => resetTrialState(selectedCareerId, 'landing')}
                  onProfileUpdate={handleIntakeProfileNote}
                  onComplete={handleCompleteIntake}
                />
              )}

              {screen === 'arena' && (
                <TaskArenaScreen
                  key="arena"
                  career={activeCareer}
                  taskIndex={taskIndex}
                  taskVariant={currentTaskVariant}
                  difficulty={difficulty}
                  previousAdaptation={previousAdaptation}
                  showHint={showHint}
                  demoMode={demoMode}
                  isEvaluating={isEvaluating}
                  evaluation={currentEvaluation}
                  onSubmitAnswer={handleSubmitAnswer}
                  onNext={handleNextFromTask}
                />
              )}

              {screen === 'results' && results && (
                <ResultsScreen
                  key="results"
                  career={activeCareer}
                  results={results}
                  onRestart={handleRestartCareer}
                  onTryAnother={handleTryAnotherCareer}
                  onSelectAlternative={handleSelectCareer}
                />
              )}
            </AnimatePresence>
          </div>

          {showSidePanel && (
            <AgentActivityPanel
              steps={agentSteps}
              activeCareerTitle={activeCareer.title}
              currentDifficulty={difficulty}
              modeLabel={
                anthropicApiKey.trim() ? 'Live LLM Mode' : 'Simulated Agent'
              }
              mobileOpen={mobileAgentOpen}
              onCloseMobile={() => setMobileAgentOpen(false)}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-6 text-center text-xs text-slate-400">
        Experience the career before you choose it.
      </footer>

      {/* Optional Anthropic API Settings Drawer */}
      <SettingsDrawer
        open={settingsOpen}
        anthropicApiKey={anthropicApiKey}
        onSaveKey={setAnthropicApiKey}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
