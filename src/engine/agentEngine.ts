import { CAREERS } from '../data/careers';
import {
  AdaptationAction,
  AlternativeCareerRecommendation,
  CareerId,
  CareerTrack,
  DifficultyLevel,
  IntakeProfile,
  SkillName,
  TaskEvaluation,
  TaskVariant,
  TrialResults,
} from '../types/career';

const ALL_SKILLS: SkillName[] = [
  'Analysis',
  'Creativity',
  'Communication',
  'Technical',
  'Problem-Solving',
];

/**
 * Determine starting difficulty from the student's intake experience level.
 */
export function computeStartingDifficulty(
  experience: IntakeProfile['experienceLevel']
): DifficultyLevel {
  if (experience === 'advanced') return 'hard';
  if (experience === 'intermediate') return 'medium';
  return 'easy';
}

/**
 * Determine next task difficulty & adaptation badge based on the score.
 */
export function computeAdaptation(
  score: number,
  currentDifficulty: DifficultyLevel
): {
  nextDifficulty: DifficultyLevel;
  adaptation: AdaptationAction;
  adaptationBadge: string;
  showHintOnNext: boolean;
} {
  if (score >= 7) {
    const nextDifficulty: DifficultyLevel =
      currentDifficulty === 'easy' ? 'medium' : 'hard';
    return {
      nextDifficulty,
      adaptation: 'raised',
      adaptationBadge: 'Agent raised difficulty',
      showHintOnNext: false,
    };
  }

  if (score < 5) {
    const nextDifficulty: DifficultyLevel =
      currentDifficulty === 'hard' ? 'medium' : 'easy';
    return {
      nextDifficulty,
      adaptation: 'hint',
      adaptationBadge: 'Agent added a hint',
      showHintOnNext: true,
    };
  }

  return {
    nextDifficulty: currentDifficulty,
    adaptation: 'steady',
    adaptationBadge: 'Steady progression',
    showHintOnNext: false,
  };
}

/**
 * Detect structural quality (numbered steps, bullets, multi-line clarity).
 */
function evaluateStructure(answer: string): {
  structureScore: number;
  hasBulletsOrSteps: boolean;
  isConciseAndClear: boolean;
} {
  const lines = answer
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const hasBullets = /(^|\n)\s*([-*•]|\d+[.)])\s+/.test(answer);
  const hasHeadingsOrLabels = /(^|\n)\s*[A-Za-z][A-Za-z\s/]{2,24}:\s*/.test(answer);
  const hasMultipleClauses = lines.length >= 3 || answer.split(/[.!?]+/).filter((s) => s.trim().length > 8).length >= 3;

  let structureScore = 0.5;
  if (hasBullets) structureScore += 0.9;
  if (hasHeadingsOrLabels) structureScore += 0.35;
  if (hasMultipleClauses) structureScore += 0.25;

  return {
    structureScore: Math.min(2.0, structureScore),
    hasBulletsOrSteps: hasBullets,
    isConciseAndClear: hasMultipleClauses && answer.trim().length >= 90,
  };
}

/**
 * Local zero-config Simulated Agent evaluator.
 * Scores out of 10 using criteria keyword coverage, answer depth, and structure.
 */
export function evaluateWithSimulatedAgent(
  task: TaskVariant,
  taskSlotIndex: number,
  answer: string
): TaskEvaluation {
  const normalized = answer.toLowerCase();
  const trimmedLength = answer.trim().length;

  // 1. Criteria keyword coverage (up to 6.0 pts)
  const matchedCriteria = task.criteria.filter((criterion) =>
    criterion.keywords.some((kw) => normalized.includes(kw.toLowerCase()))
  );
  const missedCriteria = task.criteria.filter(
    (c) => !matchedCriteria.some((m) => m.id === c.id)
  );

  const criteriaRatio =
    task.criteria.length > 0 ? matchedCriteria.length / task.criteria.length : 0;
  const criteriaScore = criteriaRatio * 6.0;

  // 2. Answer depth / length (up to 2.0 pts)
  let lengthScore = 0.4;
  if (trimmedLength >= 240) lengthScore = 2.0;
  else if (trimmedLength >= 150) lengthScore = 1.6;
  else if (trimmedLength >= 80) lengthScore = 1.2;
  else if (trimmedLength >= 40) lengthScore = 0.8;

  // 3. Structure & communication clarity (up to 2.0 pts)
  const { structureScore, hasBulletsOrSteps, isConciseAndClear } =
    evaluateStructure(answer);

  const rawScore = Math.min(10, Math.max(1, criteriaScore + lengthScore + structureScore));
  const score = Math.round(rawScore * 10) / 10;

  // Generate 2 human-sounding strengths
  const strengths: string[] = [];
  for (const criterion of matchedCriteria) {
    if (strengths.length < 2) {
      strengths.push(criterion.strengthFeedback);
    }
  }
  if (strengths.length < 2 && hasBulletsOrSteps) {
    strengths.push(
      'Organized your thinking into clear steps/bullets, making it easy for teammates to scan and act on.'
    );
  }
  if (strengths.length < 2 && isConciseAndClear) {
    strengths.push(
      'Provided thoughtful context and rationale rather than a surface-level one-liner.'
    );
  }
  while (strengths.length < 2) {
    strengths.push(
      strengths.length === 0
        ? 'Addressed the prompt directly with an intuitive initial instinct for the scenario.'
        : 'Kept the response focused on practical steps relevant to the task.'
    );
  }

  // Generate 2 actionable improvements
  const improvements: string[] = [];
  for (const criterion of missedCriteria) {
    if (improvements.length < 2) {
      improvements.push(criterion.improvementFeedback);
    }
  }
  if (improvements.length < 2 && !hasBulletsOrSteps) {
    improvements.push(
      'Break your answer into numbered steps or bullet points so key decisions stand out immediately.'
    );
  }
  if (improvements.length < 2 && trimmedLength < 140) {
    improvements.push(
      'Expand slightly on specific edge cases or concrete numbers from the brief to strengthen your argument.'
    );
  }
  const polishTips = [
    'Quantify expected impact or trade-offs even more explicitly for executive stakeholders.',
    'Add a brief verification or follow-up check to confirm your solution worked after shipping.',
  ];
  let tipIdx = 0;
  while (improvements.length < 2) {
    improvements.push(polishTips[tipIdx % polishTips.length]);
    tipIdx += 1;
  }

  // Build skill points earned from this task (0-100 scale contribution)
  const skillPoints: Record<SkillName, number> = {
    Analysis: 42,
    Creativity: 42,
    Communication: hasBulletsOrSteps ? 62 : 44,
    Technical: 42,
    'Problem-Solving': 44,
  };

  for (const criterion of task.criteria) {
    const matched = matchedCriteria.some((m) => m.id === criterion.id);
    const delta = matched ? 24 : 4;
    skillPoints[criterion.skill] = Math.min(100, skillPoints[criterion.skill] + delta);
  }

  if (trimmedLength >= 180) {
    skillPoints.Communication = Math.min(100, skillPoints.Communication + 14);
    skillPoints.Analysis = Math.min(100, skillPoints.Analysis + 8);
  }
  if (score >= 7.5) {
    skillPoints['Problem-Solving'] = Math.min(100, skillPoints['Problem-Solving'] + 14);
  }

  const adaptationInfo = computeAdaptation(score, task.difficulty);

  let summary = '';
  if (score >= 8) {
    summary = `Strong execution (${matchedCriteria.length}/${task.criteria.length} core criteria covered) with clear structure and practical depth.`;
  } else if (score >= 6) {
    summary = `Solid foundation (${matchedCriteria.length}/${task.criteria.length} core criteria covered). Tightening a couple of edge cases will bring this to senior-ready clarity.`;
  } else {
    summary = `Good starting instinct, though key details from the brief were missed (${matchedCriteria.length}/${task.criteria.length} criteria). Review the improvements below before the next round.`;
  }

  return {
    taskSlotIndex,
    taskTitle: task.title,
    difficulty: task.difficulty,
    score,
    summary,
    strengths: strengths.slice(0, 2),
    improvements: improvements.slice(0, 2),
    matchedCriteriaIds: matchedCriteria.map((c) => c.id),
    skillPoints,
    adaptation: adaptationInfo.adaptation,
    adaptationBadge: adaptationInfo.adaptationBadge,
    usedLiveLlm: false,
  };
}

/**
 * Strip markdown code fences from LLM text before JSON parsing.
 */
function stripJsonFences(raw: string): string {
  return raw
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

/**
 * Evaluate a task answer: uses Anthropic API if an optional key is provided,
 * falling back silently to the Simulated Agent on any error or missing key.
 */
export async function evaluateTaskAnswer(params: {
  career: CareerTrack;
  task: TaskVariant;
  taskSlotIndex: number;
  answer: string;
  anthropicApiKey?: string;
}): Promise<TaskEvaluation> {
  const { career, task, taskSlotIndex, answer, anthropicApiKey } = params;
  const trimmedKey = anthropicApiKey?.trim() ?? '';

  if (!trimmedKey) {
    return evaluateWithSimulatedAgent(task, taskSlotIndex, answer);
  }

  try {
    const criteriaList = task.criteria
      .map((c) => `- ${c.id}: ${c.label} (skill: ${c.skill})`)
      .join('\n');

    const prompt = `You are a supportive yet rigorous ${career.title} hiring mentor evaluating a student's practice task.
Task Title: ${task.title} (Difficulty: ${task.difficulty})
Scenario: ${task.scenario}
Instruction: ${task.instruction}

Evaluation Criteria:
${criteriaList}

Student Answer:
"""
${answer}
"""

Respond with ONLY valid JSON (no markdown fences, no commentary) matching this exact schema:
{
  "score": <number between 1 and 10, max 1 decimal>,
  "summary": "<1 concise sentence summarizing performance>",
  "strengths": ["<specific strength 1>", "<specific strength 2>"],
  "improvements": ["<actionable improvement 1>", "<actionable improvement 2>"],
  "matchedCriteriaIds": ["<matching criterion id from list above>"]
}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'content-type': 'application/json',
        'x-api-key': trimmedKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Anthropic HTTP ${response.status}`);
    }

    const data = await response.json();
    const textContent = data?.content?.[0]?.text;
    if (typeof textContent !== 'string' || !textContent.trim()) {
      throw new Error('Empty Anthropic response');
    }

    const parsed = JSON.parse(stripJsonFences(textContent));
    const parsedScore = Number(parsed?.score);
    if (!Number.isFinite(parsedScore)) {
      throw new Error('Invalid score in JSON');
    }

    const score = Math.round(Math.min(10, Math.max(1, parsedScore)) * 10) / 10;
    const strengths = Array.isArray(parsed?.strengths)
      ? parsed.strengths.filter((s: unknown) => typeof s === 'string').slice(0, 2)
      : [];
    const improvements = Array.isArray(parsed?.improvements)
      ? parsed.improvements.filter((s: unknown) => typeof s === 'string').slice(0, 2)
      : [];

    if (strengths.length < 2 || improvements.length < 2) {
      throw new Error('Incomplete strengths or improvements');
    }

    const validIds = new Set(task.criteria.map((c) => c.id));
    const matchedCriteriaIds: string[] = Array.isArray(parsed?.matchedCriteriaIds)
      ? parsed.matchedCriteriaIds.filter((id: unknown): id is string => typeof id === 'string' && validIds.has(id))
      : [];

    // Derive skill points smoothly from matched criteria + LLM score
    const baseEval = evaluateWithSimulatedAgent(task, taskSlotIndex, answer);
    const skillPoints = { ...baseEval.skillPoints };
    const bonus = (score - baseEval.score) * 4;
    for (const skill of ALL_SKILLS) {
      skillPoints[skill] = Math.round(Math.min(100, Math.max(20, skillPoints[skill] + bonus)));
    }

    const adaptationInfo = computeAdaptation(score, task.difficulty);

    return {
      taskSlotIndex,
      taskTitle: task.title,
      difficulty: task.difficulty,
      score,
      summary:
        typeof parsed?.summary === 'string' && parsed.summary.trim()
          ? parsed.summary.trim()
          : baseEval.summary,
      strengths,
      improvements,
      matchedCriteriaIds:
        matchedCriteriaIds.length > 0 ? matchedCriteriaIds : baseEval.matchedCriteriaIds,
      skillPoints,
      adaptation: adaptationInfo.adaptation,
      adaptationBadge: adaptationInfo.adaptationBadge,
      usedLiveLlm: true,
    };
  } catch {
    // Silently fall back to the local Simulated Agent so the app never breaks
    return evaluateWithSimulatedAgent(task, taskSlotIndex, answer);
  }
}

/**
 * Compute final Fit Score (weighted average of the 3 tasks), 5-skill radar values,
 * verdict tier, and 2 tailored alternative career recommendations.
 */
export function computeTrialResults(
  career: CareerTrack,
  evaluations: TaskEvaluation[],
  intake: IntakeProfile
): TrialResults {
  const weights = [0.25, 0.35, 0.4];
  let weightedSum = 0;
  let totalWeight = 0;

  evaluations.forEach((ev, idx) => {
    const w = weights[idx] ?? 0.33;
    const difficultyBonus = ev.difficulty === 'hard' ? 0.35 : ev.difficulty === 'medium' ? 0.15 : 0;
    const adjusted = Math.min(10, ev.score + difficultyBonus);
    weightedSum += adjusted * w;
    totalWeight += w;
  });

  const avgOutOfTen = totalWeight > 0 ? weightedSum / totalWeight : 0;
  const fitScore = Math.round(Math.min(99, Math.max(12, avgOutOfTen * 10)));

  let verdict: TrialResults['verdict'] = 'Not Your Fit Yet';
  let verdictDescription =
    'You showed curiosity, though core workflows felt unfamiliar today. Try one of the adjacent tracks below or revisit with the hints as a study guide.';
  if (fitScore >= 75) {
    verdict = 'Strong Match';
    verdictDescription = `Your structured thinking and task execution align closely with how real ${career.title}s operate day-to-day.`;
  } else if (fitScore >= 50) {
    verdict = 'Worth Exploring';
    verdictDescription = `You demonstrated solid instincts on ${career.title} fundamentals. With deeper practice on the highlighted gaps, this path is very reachable.`;
  }

  // Aggregate 5 skills across evaluations
  const skillTotals: Record<SkillName, number> = {
    Analysis: 0,
    Creativity: 0,
    Communication: 0,
    Technical: 0,
    'Problem-Solving': 0,
  };

  evaluations.forEach((ev) => {
    ALL_SKILLS.forEach((skill) => {
      skillTotals[skill] += ev.skillPoints[skill] ?? 50;
    });
  });

  const count = Math.max(1, evaluations.length);
  const skills = ALL_SKILLS.map((skill) => {
    const avg = skillTotals[skill] / count;
    // Blend lightly with overall fit so radar feels cohesive
    const blended = Math.round(Math.min(98, Math.max(28, avg * 0.8 + fitScore * 0.2)));
    return {
      skill,
      score: blended,
      fullMark: 100 as const,
    };
  });

  // Rank remaining 3 careers for 2 tailored alternative recommendations
  const skillMap = Object.fromEntries(skills.map((s) => [s.skill, s.score])) as Record<
    SkillName,
    number
  >;
  const sortedSkills = [...skills].sort((a, b) => b.score - a.score);
  const topSkill = sortedSkills[0]?.skill ?? 'Problem-Solving';
  const secondSkill = sortedSkills[1]?.skill ?? 'Analysis';

  const alternatives = CAREERS.filter((c) => c.id !== career.id)
    .map((candidate) => {
      const affinity = ALL_SKILLS.reduce(
        (acc, sk) => acc + skillMap[sk] * (candidate.skillWeights[sk] ?? 1),
        0
      );
      return { candidate, affinity };
    })
    .sort((a, b) => b.affinity - a.affinity)
    .slice(0, 2);

  const reasonByTarget: Record<CareerId, (top: SkillName, second: SkillName) => string> = {
    'data-analyst': (top, second) =>
      `Your ${top} (${skillMap[top]}%) and ${second} strengths translate naturally to uncovering patterns in datasets and A/B experiments.`,
    'product-manager': (top, second) =>
      `With strong ${top} (${skillMap[top]}%) and ${second}, you are well-suited to bridging user problems, prioritization, and launch metrics.`,
    'ux-designer': (top, second) =>
      `Your ${top} (${skillMap[top]}%) and ${second} instincts fit crafting intuitive user flows, friction audits, and clear microcopy.`,
    'software-developer': (top, second) =>
      `Your ${top} (${skillMap[top]}%) and ${second} rigor map cleanly to debugging edge cases, optimizing queries, and resilient backend logic.`,
  };

  const recommendations: AlternativeCareerRecommendation[] = alternatives.map(({ candidate }) => ({
    careerId: candidate.id,
    title: candidate.title,
    reason: `${reasonByTarget[candidate.id](topSkill, secondSkill)} Aligned with your "${intake.interestArea}" focus.`,
    matchHint: candidate.previewTag,
  }));

  return {
    fitScore,
    verdict,
    verdictDescription,
    skills,
    evaluations,
    recommendations,
  };
}
