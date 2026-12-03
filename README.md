# CareerTrial

> **Don't guess your career. Test-drive it.**

CareerTrial is an interactive, AI-agent-style career simulator built with React, TypeScript, Tailwind CSS, Framer Motion, and Recharts. A student selects a career track, completes a brief agent intake, works through 3 adaptive real-world mini-tasks, watches the agent's live decision loop in real time, and receives a personalized **Fit Score**, **5-skill capability radar**, and **tailored alternative career recommendations**.

It runs **100% client-side in React memory** with **zero backend, zero database, zero `localStorage`/`sessionStorage`, and zero required API keys**.

---

## Table of Contents

1. [Key Features](#key-features)
2. [Career Tracks & Task Bank](#career-tracks--task-bank)
3. [Quick Start & Demo Mode](#quick-start--demo-mode)
4. [Architecture Overview](#architecture-overview)
5. [End-to-End Application Flow](#end-to-end-application-flow)
6. [Agentic Loop & Evaluation Engine](#agentic-loop--evaluation-engine)
7. [Scoring, Difficulty Adaptation & Skill Radar Math](#scoring-difficulty-adaptation--skill-radar-math)
8. [Optional Live LLM Mode](#optional-live-llm-mode)
9. [Project Structure](#project-structure)
10. [Tech Stack](#tech-stack)

---

## Key Features

- **Zero-Config Simulated Agent**: Works immediately out of the box with deterministic, criteria-grounded evaluation, structured feedback (2 strengths + 2 actionable improvements), and dynamic difficulty scaling.
- **Visible Agent Activity Timeline**: Persistent desktop side panel (and collapsible drawer on mobile) showing live step states (`pending` → `running` → `done`) across `Plan`, `Act`, `Observe`, `Adapt`, and `Synthesize`.
- **4 Realistic Career Tracks × 3 Adaptive Tasks × 3 Difficulty Variants**: 36 curated task variants complete with interactive data tables, TypeScript/SQL code snippets, user interview quotes, contextual hints, and high-bar sample answers.
- **Adaptive Difficulty Engine**:
  - Score `>= 7.0`: promotes the next task to a harder variant and displays **Agent raised difficulty**.
  - Score `< 5.0`: steps down/retains gentler difficulty, injects a targeted **Agent Hint**, and displays **Agent added a hint**.
  - Score `5.0 – 6.9`: maintains current difficulty (**Steady progression**).
- **Results & Visual Analytics**:
  - Animated circular **Fit Score** gauge (`0%` → final score) with verdict tiers (`Strong Match` ≥ 75%, `Worth Exploring` 50–74%, `Not Your Fit Yet` < 50%).
  - **Recharts Radar Chart** across 5 dimensions: `Analysis`, `Creativity`, `Communication`, `Technical`, and `Problem-Solving`.
  - Confetti celebration triggered automatically at scores `>= 75%`.
  - **2 Recommended Alternative Careers** computed from the student's strongest skill dimensions and intake interest.
- **Demo Mode**: One-click toggle in the header that reveals an **Autofill sample answer** button in every task so reviewers can complete an entire career trial in under 40 seconds.
- **Optional Live LLM Mode**: Settings drawer accepts an Anthropic API key (stored strictly in React state) to evaluate answers via `claude-sonnet-4-6`, with silent automatic fallback to the Simulated Agent on any failure.

---

## Career Tracks & Task Bank

| Career Track | Task 1 (Foundations) | Task 2 (Diagnosis & Trade-Offs) | Task 3 (Strategy & Systems) |
| :--- | :--- | :--- | :--- |
| **Data Analyst** | Data Cleaning & Hygiene (messy CSV orders table) | Metric Diagnosis & Root Cause (Safari conversion drop) | A/B Experiment Readout (activation vs. guardrails) |
| **Product Manager** | User Story & Acceptance Criteria ("Save for Later") | Prioritization Under Constraints (roadmap capacity) | Launch Strategy & Success Metrics (anti-fatigue rollout) |
| **UX Designer** | Usability Friction Audit (mobile checkout lab notes) | Information Architecture (11-tab nav consolidation) | Microcopy, Empty States & Edge Flows |
| **Software Developer** | Debugging & Edge Cases (`calculateTotal.ts`) | Performance & Query Optimization (N+1 SQL bottleneck) | System Design & Reliability (idempotent Stripe webhooks) |

Each task slot (`0`, `1`, `2`) contains `easy`, `medium`, and `hard` variants tailored to the learner's intake baseline and prior task score.

---

## Quick Start & Demo Mode

### Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (port `3000`). No `.env` setup or backend service is required.

### Production Build & Type Check

```bash
npm run lint     # tsc --noEmit
npm run build    # vite build -> dist/
```

### Using Demo Mode (Under 40 Seconds)

1. Toggle **Demo Mode** on in the top header.
2. Select any career card on the landing screen (or click **Start Your Trial**).
3. Answer the 2 quick intake chips (`interestArea` and `experienceLevel`) and click **Begin Task 1**.
4. In the Task Arena, click **Autofill sample answer**, then **Submit Answer** across Tasks 1–3 to watch the live Agent Activity panel, adaptive badges, and final Fit Score + radar chart.

---

## Architecture Overview

CareerTrial follows a unidirectional client-side state architecture coordinated by `src/App.tsx`, separating **domain content** (`src/data/careers.ts`), **pure evaluation & scoring logic** (`src/engine/agentEngine.ts`), and **screen-level UI modules** (`src/components/*`).

```text
+-----------------------------------------------------------------------------+
|                            App.tsx (Orchestrator)                           |
|  State: screen, selectedCareerId, intakeProfile, taskIndex, difficulty,     |
|         evaluations[], results, demoMode, anthropicApiKey, agentSteps[]     |
+------+--------------------+----------------------+-------------------+------+
       |                    |                      |                   |
       v                    v                      v                   v
+--------------+   +-----------------+    +-----------------+   +-------------+
| LandingScreen|   |  IntakeScreen   |    | TaskArenaScreen |   |ResultsScreen|
+--------------+   +-----------------+    +--------+--------+   +------+------+
                                                   |                   |
                                                   v                   v
                                        +-------------------------------------+
                                        |      src/engine/agentEngine.ts      |
                                        | - computeStartingDifficulty()       |
                                        | - evaluateTaskAnswer()              |
                                        |   |-> Anthropic API (optional)      |
                                        |   |-> evaluateWithSimulatedAgent()  |
                                        | - computeAdaptation()               |
                                        | - computeTrialResults()             |
                                        +------------------+------------------+
                                                           |
                                                           v
                                        +-------------------------------------+
                                        |        src/data/careers.ts          |
                                        | 4 CareerTracks x 3 TaskSlots x 3    |
                                        | Difficulty Variants + Criteria      |
                                        +-------------------------------------+
```

All cross-cutting telemetry is reflected into `<AgentActivityPanel />` via `updateAgentStep(id, status, detail)`, while `sessionTokenRef` prevents stale asynchronous timers or API responses from mutating state if a user restarts or switches careers mid-evaluation.

---

## End-to-End Application Flow

```mermaid
flowchart TD
    A[Hero / LandingScreen] -->|Select Career or Start Your Trial| B[Agent IntakeScreen]
    B -->|Q1: Interest Area + Q2: Experience Level| C[Calibrate Starting Difficulty]
    C -->|easy / medium / hard| D[TaskArenaScreen: Task 1 of 3]

    D -->|Write >= 20 chars or Autofill| E[Submit Answer]
    E -->|~1.5s evaluation phase| F{Anthropic API Key Present?}
    F -->|Yes| G[POST api.anthropic.com/v1/messages]
    G -->|Valid JSON| H[Parse Score, Strengths, Improvements]
    G -->|Timeout / Error / Bad JSON| I[Silent Fallback]
    F -->|No| I
    I --> J[evaluateWithSimulatedAgent]
    H --> K[Feedback Card + Adaptation Badge]
    J --> K

    K -->|Task Index < 2| L{Adapt Difficulty}
    L -->|score >= 7| M[Raise Difficulty + Badge]
    L -->|score < 5| N[Lower/Keep + Inject Hint]
    L -->|5 <= score < 7| O[Steady Difficulty]
    M --> P[Next Task Slot]
    N --> P
    O --> P
    P --> D

    K -->|Task 3 Completed| Q[computeTrialResults]
    Q --> R[ResultsScreen: Gauge + Radar + Recommendations]
    R -->|Restart| B
    R -->|Try Another Career| A
```

---

## Agentic Loop & Evaluation Engine

Every user action drives an explicit 5-phase agent loop visible in `AgentActivityPanel.tsx`:

```mermaid
sequenceDiagram
    participant U as Student
    participant UI as App / Screen UI
    participant T as AgentActivityPanel
    participant E as agentEngine.ts
    participant LLM as Anthropic API (Optional)

    U->>UI: Complete Intake (interest + experience)
    UI->>T: analyzing_profile -> done
    UI->>T: generating_task -> running
    UI->>UI: Load TaskVariant[taskIndex][difficulty]
    UI->>T: generating_task -> done

    U->>UI: Submit Answer (>= 20 chars)
    UI->>T: evaluating_answer -> running
    UI->>E: evaluateTaskAnswer()
    alt API Key Provided
        E->>LLM: claude-sonnet-4-6 (12s timeout, JSON-only)
        alt Success
            LLM-->>E: JSON evaluation
        else Error / Invalid JSON
            E->>E: Fallback to Simulated Agent
        end
    else No API Key
        E->>E: evaluateWithSimulatedAgent()
    end
    E-->>UI: TaskEvaluation (score, strengths, improvements, skills)
    UI->>T: evaluating_answer -> done
    UI->>T: adapting_difficulty -> running -> done

    alt Task 3 Finished
        UI->>T: calculating_fit_score -> running
        UI->>E: computeTrialResults()
        E-->>UI: TrialResults (fitScore, verdict, radar, recommendations)
        UI->>T: calculating_fit_score -> done
    end
```

### Stale-Session Protection

Because intake typing indicators, the ~1.45s evaluation pause, and optional network calls are asynchronous, `App.tsx` increments `sessionTokenRef.current` whenever `resetTrialState` runs. Every `setTimeout` and `Promise` continuation checks `sessionTokenRef.current === token` before updating React state, guaranteeing clean cancellation on rapid resets or career switches.

---

## Scoring, Difficulty Adaptation & Skill Radar Math

### 1. Simulated Agent Task Scoring (`0.0 – 10.0`)

`evaluateWithSimulatedAgent` computes each task score from three signals:

1. **Criteria Keyword Coverage (up to `6.0` pts)**:
   Each task variant defines 4 role-specific criteria with keyword arrays (e.g., `deduplicate`, `iso`, `guardrail`, `idempoten`).
   `criteriaScore = (matchedCriteria.length / totalCriteria) * 6.0`
2. **Answer Depth / Character Length (up to `2.0` pts)**:
   Scales smoothly from `0.4` pts (`< 40` chars) up to `2.0` pts (`>= 240` chars).
3. **Structure & Readability (up to `2.0` pts)**:
   Detects numbered/bulleted lists, labeled sections (`Header:`), and multi-clause clarity.

Scores are clamped to `[1.0, 10.0]` and rounded to 1 decimal place. Matched criteria map directly to personalized **Strengths**; missed criteria map directly to actionable **Improvements**.

### 2. Adaptive Difficulty Rules

| Task Score | Next Difficulty Transition | UI Adaptation Badge | Hint Injection |
| :--- | :--- | :--- | :--- |
| `>= 7.0` | `easy → medium` or `medium/hard → hard` | `Agent raised difficulty` | `false` |
| `5.0 – 6.9` | Unchanged (`currentDifficulty`) | `Steady progression` | `false` |
| `< 5.0` | `hard → medium` or `medium/easy → easy` | `Agent added a hint` | `true` (shown on next task) |

### 3. Final Fit Score & Verdict

- **Progressive Task Weights**: Task 1 (`0.25`), Task 2 (`0.35`), Task 3 (`0.40`).
- **Difficulty Adjustment Bonus**: `+0.15` for `medium` tasks and `+0.35` for `hard` tasks (capped at `10.0`).
- **Percentage Conversion**: Weighted average × `10`, clamped to `12% – 99%`.
- **Verdict Tiers**:
  - `75% – 99%`: **Strong Match** (triggers `canvas-confetti`)
  - `50% – 74%`: **Worth Exploring**
  - `< 50%`: **Not Your Fit Yet**

### 4. 5-Skill Radar & Alternative Recommendations

- Every criterion contributes skill points toward one of the 5 core dimensions (`Analysis`, `Creativity`, `Communication`, `Technical`, `Problem-Solving`), blended `80/20` with the overall Fit Score for a cohesive `0–100` radar chart.
- Alternative career recommendations compute a dot product between the student's 5-skill profile and each remaining career's `skillWeights` vector (`src/data/careers.ts`), surfacing the top 2 adjacent tracks with personalized explanations.

---

## Optional Live LLM Mode

1. Click **Settings** in the header to open `SettingsDrawer.tsx`.
2. Paste an Anthropic API key (`sk-ant-...`) and click **Save Settings**.
3. The key lives **only in React component memory** for the active session and is cleared on refresh or when clicking **Use Simulated Agent**.
4. During task submission, `evaluateTaskAnswer()` sends a structured prompt to `https://api.anthropic.com/v1/messages` (`model: claude-sonnet-4-6`, `max_tokens: 1000`, `12s` `AbortController` timeout), strips any ` ```json ` markdown fences, validates the JSON schema, and silently falls back to `evaluateWithSimulatedAgent()` on any network, auth, or parsing error.

---

## Project Structure

```text
/
├── index.html                           # HTML entry, SEO meta tags, Google Fonts
├── metadata.json                        # App manifest metadata
├── package.json                         # Dependencies & build/lint scripts
├── tsconfig.json                        # TypeScript compiler config
├── vite.config.ts                       # Vite + React + Tailwind v4 config
├── README.md                            # Project documentation & architecture flow
└── src/
    ├── main.tsx                         # React DOM root mount
    ├── index.css                        # Tailwind v4 theme tokens & mesh animation
    ├── App.tsx                          # Top-level state machine & layout shell
    ├── types/
    │   └── career.ts                    # Domain, agent loop, & evaluation interfaces
    ├── data/
    │   └── careers.ts                   # 4 careers x 3 tasks x 3 difficulty variants
    ├── engine/
    │   └── agentEngine.ts               # Simulated Agent, Anthropic fallback, Fit Score math
    └── components/
        ├── LandingScreen.tsx            # Hero CTA & 4 career track cards
        ├── IntakeScreen.tsx             # Conversational intake with typing indicators & chips
        ├── TaskArenaScreen.tsx          # Stepper, artifacts, Demo autofill, & feedback card
        ├── ResultsScreen.tsx            # Animated Fit gauge, Recharts radar, & recommendations
        ├── AgentActivityPanel.tsx       # Live 5-step agent timeline (desktop + mobile drawer)
        └── SettingsDrawer.tsx           # Optional Anthropic API key drawer (in-memory only)
```

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) with dark navy (`#0B1020`) glassmorphism and violet-to-cyan (`#7C3AED` → `#06B6D4`) accents
- **Typography**: Space Grotesk (headings), Inter (body), JetBrains Mono (data tables, code blocks, tabular scores)
- **Motion & Celebration**: `framer-motion` + `canvas-confetti`
- **Data Visualization**: `recharts` (`RadarChart`)
- **Icons**: `lucide-react`

---

*Experience the career before you choose it.*
