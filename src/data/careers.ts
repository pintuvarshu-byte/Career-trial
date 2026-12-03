import { CareerTrack } from '../types/career';

export const CAREERS: CareerTrack[] = [
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    oneLineDescription: 'Clean messy datasets, spot hidden trends, and turn raw numbers into business decisions.',
    previewTag: 'Data cleaning · Anomaly triage · A/B readouts',
    iconName: 'BarChart3',
    skillWeights: {
      Analysis: 1.35,
      Technical: 1.15,
      'Problem-Solving': 1.15,
      Communication: 0.95,
      Creativity: 0.75,
    },
    tasks: [
      {
        slotIndex: 0,
        topic: 'Data Cleaning & Hygiene',
        variants: {
          easy: {
            difficulty: 'easy',
            title: 'Clean an E-Commerce Orders Export',
            scenario:
              'You just exported last week’s orders from a legacy checkout tool before building a weekly revenue report. Several rows look broken.',
            instruction: 'List the steps you would take to clean this data.',
            artifact: {
              type: 'table',
              title: 'raw_orders_export.csv (Sample)',
              headers: ['order_id', 'customer_email', 'order_date', 'amount_usd', 'country'],
              rows: [
                ['ORD-1042', 'maya.lin@mail.com', '2026-10-04', '$48.00', 'US'],
                ['ORD-1042', 'maya.lin@mail.com', '2026-10-04', '$48.00', 'US'],
                ['ORD-1043', '', '10/05/2026', '62.50', 'usa'],
                ['ORD-1044', 'leo.k@mail.com', 'Oct 6, 2026', 'NULL', 'Canada'],
                ['ORD-1045', 'sara.p@mail.com', '2026-10-07', '19.99', 'United States'],
              ],
            },
            hint: 'Look closely at each column: notice repeated order_id rows, blank email or NULL amounts, three different date styles, and inconsistent country names.',
            sampleAnswer:
              '1. Remove exact duplicate rows by deduplicating on order_id (ORD-1042 appears twice).\n2. Handle missing values: flag or impute missing customer_email on ORD-1043 and investigate or exclude the NULL amount_usd on ORD-1044 before calculating revenue.\n3. Standardize date formats into a single ISO format (YYYY-MM-DD) so 10/05/2026 and Oct 6, 2026 sort properly.\n4. Strip currency symbols like $ and cast amount_usd to a numeric float type.\n5. Normalize categorical text such as country codes ("usa", "United States" -> "US") and validate before running aggregations.',
            criteria: [
              {
                id: 'da-t1-dedup',
                label: 'Identify and remove duplicate records',
                keywords: ['duplicate', 'deduplicate', 'dedup', 'repeated', 'unique', 'ord-1042'],
                skill: 'Analysis',
                strengthFeedback: 'Spotted the duplicate order ID immediately to prevent double-counting revenue.',
                improvementFeedback: 'Always check primary keys like order_id for duplicates before summing metrics.',
              },
              {
                id: 'da-t1-nulls',
                label: 'Handle missing or NULL values explicitly',
                keywords: ['missing', 'null', 'empty', 'blank', 'impute', 'drop', 'flag', 'na'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Addressed missing emails and NULL order amounts rather than letting them silently skew totals.',
                improvementFeedback: 'Specify a clear policy for blank emails and NULL amounts (flag, impute, or exclude).',
              },
              {
                id: 'da-t1-dates',
                label: 'Standardize inconsistent date formats',
                keywords: ['date', 'iso', 'yyyy-mm-dd', 'format', 'parse', 'timestamp', 'standardize'],
                skill: 'Technical',
                strengthFeedback: 'Recognized that mixed date strings must be parsed into a uniform ISO date format.',
                improvementFeedback: 'Mention normalizing inconsistent date formats (e.g., ISO YYYY-MM-DD) for reliable time-series grouping.',
              },
              {
                id: 'da-t1-types',
                label: 'Cast numeric types & normalize country labels',
                keywords: ['currency', '$', 'numeric', 'float', 'country', 'case', 'trim', 'normalize', 'us', 'usa'],
                skill: 'Technical',
                strengthFeedback: 'Caught both the currency symbol formatting and inconsistent country labels ("usa" vs "US").',
                improvementFeedback: 'Include stripping "$" from amounts and standardizing country values ("usa", "United States" -> "US").',
              },
            ],
          },
          medium: {
            difficulty: 'medium',
            title: 'Audit & Clean a Messy Orders Dataset',
            scenario:
              'Finance needs an accurate Q4 cohort and revenue breakdown within the hour, but the raw CSV export from two payment gateways has formatting drift and partial failures.',
            instruction: 'List the steps you would take to clean this data and explain how you would verify data quality afterward.',
            artifact: {
              type: 'table',
              title: 'raw_orders_export.csv (Sample)',
              headers: ['order_id', 'customer_email', 'order_date', 'amount_usd', 'country'],
              rows: [
                ['ORD-1042', 'maya.lin@mail.com', '2026-10-04', '$48.00', 'US'],
                ['ORD-1042', 'maya.lin@mail.com', '2026-10-04', '$48.00', 'US'],
                ['ORD-1043', '', '10/05/2026', '62.50', 'usa'],
                ['ORD-1044', 'leo.k@mail.com', 'Oct 6, 2026', 'NULL', 'Canada'],
                ['ORD-1045', 'sara.p@mail.com', '2026-10-07', '-19.99', 'United States'],
              ],
            },
            hint: 'In addition to duplicates, NULLs, and dates, watch out for the negative amount (-19.99) which could be a refund or corrupt entry.',
            sampleAnswer:
              '1. Profile the table first to quantify row count, null rates, and distinct categories.\n2. Deduplicate by order_id (ORD-1042) while checking whether timestamps or statuses differ before dropping.\n3. Standardize order_date to ISO YYYY-MM-DD and normalize country names ("usa", "United States" -> "US") using a lookup map.\n4. Strip "$" from amount_usd, cast to decimal, and quarantine NULL or negative values (-19.99) to verify if they are refunds vs errors.\n5. Run post-clean validation checks: assert zero duplicate order_ids, valid date ranges, and reconcile total revenue against payment logs.',
            criteria: [
              {
                id: 'da-t1m-dedup',
                label: 'Deduplicate on primary key',
                keywords: ['duplicate', 'deduplicate', 'dedup', 'order_id', 'unique'],
                skill: 'Analysis',
                strengthFeedback: 'Protected downstream revenue metrics by deduplicating on order_id.',
                improvementFeedback: 'Include checking primary key uniqueness to eliminate duplicate rows.',
              },
              {
                id: 'da-t1m-nulls',
                label: 'Resolve missing emails, NULLs, and negative amounts',
                keywords: ['null', 'missing', 'negative', 'refund', 'outlier', 'blank', 'quarantine', 'flag'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Treated NULLs and negative amounts (-19.99) carefully instead of blindly deleting rows.',
                improvementFeedback: 'Address how to handle NULLs and negative amounts (e.g. verifying refunds vs data corruption).',
              },
              {
                id: 'da-t1m-standardize',
                label: 'Standardize dates, currency strings, and country codes',
                keywords: ['date', 'iso', 'country', 'currency', '$', 'numeric', 'decimal', 'normalize', 'standardize'],
                skill: 'Technical',
                strengthFeedback: 'Outlined clean parsing rules across dates, numeric amounts, and country labels.',
                improvementFeedback: 'Specify normalizing dates to ISO format, removing "$", and mapping country aliases.',
              },
              {
                id: 'da-t1m-validate',
                label: 'Perform post-clean validation or reconciliation',
                keywords: ['validate', 'assert', 'reconcile', 'check', 'audit', 'test', 'verify', 'profile'],
                skill: 'Communication',
                strengthFeedback: 'Included verification checks to prove the cleaned dataset matches source totals.',
                improvementFeedback: 'Add a final validation step (row counts, null checks, or revenue reconciliation).',
              },
            ],
          },
          hard: {
            difficulty: 'hard',
            title: 'Production Cleaning Pipeline & Anomaly Triage',
            scenario:
              'You are building a repeatable cleaning step for daily order exports feeding executive dashboards. Today’s batch contains duplicates, mixed locales, refunds, and missing customer identifiers.',
            instruction:
              'List the steps you would take to clean this data, define rules for edge cases (refunds, missing emails), and specify automated quality checks.',
            artifact: {
              type: 'table',
              title: 'raw_orders_batch_14.csv',
              headers: ['order_id', 'customer_email', 'order_date', 'amount_usd', 'country'],
              rows: [
                ['ORD-1042', 'maya.lin@mail.com', '2026-10-04', '$48.00', 'US'],
                ['ORD-1042', 'maya.lin@mail.com', '2026-10-04', '$48.00', 'US'],
                ['ORD-1043', '', '10/05/2026', '62.50', 'usa'],
                ['ORD-1044', 'leo.k@mail.com', 'Oct 6, 2026', 'NULL', 'Canada'],
                ['ORD-1045', 'sara.p@mail.com', '2026-10-07', '-19.99', 'United States'],
              ],
            },
            hint: 'Think like an analytics engineer: separate raw vs cleaned layers, tag refunds separately, and define automated assertions.',
            sampleAnswer:
              '1. Keep the raw table immutable and write transformations into a staged model.\n2. Deduplicate on order_id using a deterministic tie-breaker (latest ingested timestamp).\n3. Parse multi-format dates (YYYY-MM-DD, MM/DD/YYYY, Mon D, YYYY) into UTC ISO timestamps and strip currency symbols before casting amount_usd to decimal.\n4. Map country variations to ISO-3166 codes ("usa", "United States" -> "US") and normalize email casing/whitespace.\n5. Handle edge cases explicitly: route NULL amounts to a quarantine table for engineering review, keep negative amounts only if flagged as is_refund=true, and retain missing emails under "guest" so revenue is preserved.\n6. Add automated schema tests: not_null on order_id/amount_usd, unique order_id, accepted_values on country, and alert if null rate exceeds 2%.',
            criteria: [
              {
                id: 'da-t1h-dedup',
                label: 'Deterministic deduplication strategy',
                keywords: ['duplicate', 'deduplicate', 'unique', 'tie-breaker', 'latest', 'order_id'],
                skill: 'Technical',
                strengthFeedback: 'Defined a deterministic deduplication rule on order_id so pipelines remain idempotent.',
                improvementFeedback: 'Include a deterministic tie-breaker rule when deduplicating records.',
              },
              {
                id: 'da-t1h-edge',
                label: 'Separate policies for NULLs, negative refunds, and guest emails',
                keywords: ['refund', 'negative', 'null', 'quarantine', 'guest', 'separate', 'flag'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Separated missing-email preservation from NULL-amount quarantine and refund tagging.',
                improvementFeedback: 'Distinguish how you handle refunds (negative numbers) versus corrupt NULL amounts.',
              },
              {
                id: 'da-t1h-norm',
                label: 'Schema normalization across dates, types, and country codes',
                keywords: ['iso', 'date', 'decimal', 'numeric', 'country', 'currency', 'utc', 'trim'],
                skill: 'Analysis',
                strengthFeedback: 'Standardized dates, currency strings, and country taxonomies cleanly.',
                improvementFeedback: 'Detail exact standardization rules for dates, numeric casting, and country taxonomy.',
              },
              {
                id: 'da-t1h-tests',
                label: 'Automated data quality tests & alerting',
                keywords: ['test', 'assert', 'alert', 'threshold', 'schema', 'monitor', 'automated', 'reconcile'],
                skill: 'Communication',
                strengthFeedback: 'Added automated quality assertions and alerting thresholds for ongoing reliability.',
                improvementFeedback: 'Specify automated assertions (uniqueness, not-null, threshold alerts) to catch future drift.',
              },
            ],
          },
        },
      },
      {
        slotIndex: 1,
        topic: 'Metric Diagnosis & Root Cause',
        variants: {
          easy: {
            difficulty: 'easy',
            title: 'Investigate a Sudden Conversion Drop',
            scenario:
              'The Head of Growth messages you: "Our checkout conversion dropped from 4.2% to 2.7% yesterday. What happened?" You pull a quick segment breakdown.',
            instruction: 'Analyze the table below and outline how you would diagnose the root cause and what you would recommend next.',
            artifact: {
              type: 'table',
              title: 'Daily Checkout Funnel by Platform',
              headers: ['Segment', 'Prev 7d Avg Conv.', 'Yesterday Conv.', 'Sessions Yesterday'],
              rows: [
                ['Desktop Web', '4.8%', '4.7%', '18,200'],
                ['iOS App', '4.4%', '4.3%', '14,100'],
                ['Mobile Web (Safari)', '3.6%', '0.4%', '16,500'],
                ['Android App', '3.9%', '3.8%', '9,400'],
              ],
            },
            hint: 'Compare which segment actually changed versus the rest. Mobile Web (Safari) dropped nearly to zero while everything else stayed steady.',
            sampleAnswer:
              '1. Isolate the driver: Desktop, iOS App, and Android App held steady (~3.8%–4.7%), while Mobile Web (Safari) collapsed from 3.6% to 0.4% across 16,500 sessions.\n2. Check funnel step drop-off within Mobile Web Safari (cart -> shipping -> payment) to see the exact failing screen.\n3. Correlate with recent deployments, third-party payment script errors, or Safari-specific CSS/cookie blocking.\n4. Escalate immediately to engineering with the Safari reproduction evidence and quantify revenue at risk per hour.',
            criteria: [
              {
                id: 'da-t2e-isolate',
                label: 'Pinpoint Mobile Web (Safari) as the anomaly',
                keywords: ['safari', 'mobile web', '0.4', 'segment', 'isolated', 'steady'],
                skill: 'Analysis',
                strengthFeedback: 'Quickly isolated Mobile Web (Safari) as the sole driver rather than blaming site-wide traffic.',
                improvementFeedback: 'Call out the specific outlier segment (Mobile Web Safari dropping to 0.4%).',
              },
              {
                id: 'da-t2e-funnel',
                label: 'Break down funnel steps to locate failure',
                keywords: ['funnel', 'step', 'cart', 'payment', 'checkout', 'drop-off', 'error'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Proposed drilling into step-level funnel telemetry to locate where Safari users get blocked.',
                improvementFeedback: 'Recommend inspecting step-by-step funnel drop-offs (shipping vs payment) on Safari.',
              },
              {
                id: 'da-t2e-correlate',
                label: 'Check recent releases, JS errors, or payment logs',
                keywords: ['deploy', 'release', 'bug', 'log', 'script', 'browser', 'payment', 'update'],
                skill: 'Technical',
                strengthFeedback: 'Connected the metric anomaly to technical checks like recent deploys and browser error logs.',
                improvementFeedback: 'Cross-reference the drop timestamp against recent deployments or client error logs.',
              },
              {
                id: 'da-t2e-action',
                label: 'Communicate impact and next steps clearly',
                keywords: ['escalate', 'engineer', 'impact', 'revenue', 'priority', 'recommend', 'fix'],
                skill: 'Communication',
                strengthFeedback: 'Framed the finding into an actionable handoff with clear urgency.',
                improvementFeedback: 'Include a clear stakeholder recommendation and estimated business impact.',
              },
            ],
          },
          medium: {
            difficulty: 'medium',
            title: 'Diagnose a Segmented Conversion Anomaly',
            scenario:
              'Marketing is worried their new ad campaign brought low-intent users, causing blended conversion to drop from 4.2% to 2.7%. You pulled segmented telemetry before the standup.',
            instruction:
              'Write a concise diagnosis explaining whether Marketing’s hypothesis holds up, what the data actually shows, and your investigation plan.',
            artifact: {
              type: 'table',
              title: 'Checkout Funnel & Traffic Mix (Yesterday vs 7d Avg)',
              headers: ['Segment', '7d Avg Conv.', 'Yesterday Conv.', 'Sessions', 'Paid Ad Share'],
              rows: [
                ['Desktop Web', '4.8%', '4.7%', '18,200', '35%'],
                ['iOS App', '4.4%', '4.3%', '14,100', '18%'],
                ['Mobile Web (Safari)', '3.6%', '0.4%', '16,500', '42%'],
                ['Android App', '3.9%', '3.8%', '9,400', '20%'],
              ],
            },
            hint: 'Notice Paid Ad Share is 35% on Desktop (which did NOT drop). If the ad campaign were the cause, Desktop paid traffic would also suffer.',
            sampleAnswer:
              '1. Reject the marketing hypothesis: Desktop Web has 35% paid ad traffic and held steady at 4.7% conversion, proving ad quality is not the primary cause.\n2. The drop is tightly localized to Mobile Web (Safari), which plunged from 3.6% to 0.4% (~528 lost orders yesterday).\n3. Next steps: segment Mobile Web Safari by OS version and traffic source to confirm it affects organic users too, inspect step-level funnel abandonment and JS/network errors on payment submit, and review yesterday’s release changelog.\n4. Share a crisp update in Slack flagging a likely Safari checkout regression and estimating daily revenue loss.',
            criteria: [
              {
                id: 'da-t2m-hypothesis',
                label: 'Disprove or test the marketing ad-quality hypothesis',
                keywords: ['marketing', 'campaign', 'ad', 'hypothesis', 'desktop', 'traffic', 'organic'],
                skill: 'Analysis',
                strengthFeedback: 'Tested Marketing’s assumption against Desktop paid traffic before jumping to conclusions.',
                improvementFeedback: 'Explicitly evaluate Marketing’s ad-quality hypothesis using Desktop’s stable 4.7% rate.',
              },
              {
                id: 'da-t2m-isolate',
                label: 'Pinpoint Mobile Web (Safari) and quantify impact',
                keywords: ['safari', 'mobile web', '0.4', 'lost', 'orders', 'impact', 'revenue'],
                skill: 'Communication',
                strengthFeedback: 'Quantified the impact of the Mobile Web Safari collapse so stakeholders see the stakes.',
                improvementFeedback: 'Quantify the lost conversions (~500+ orders) from Mobile Web Safari’s 3.6% -> 0.4% drop.',
              },
              {
                id: 'da-t2m-drill',
                label: 'Drill into funnel steps, OS versions, and error logs',
                keywords: ['funnel', 'step', 'error', 'deploy', 'release', 'version', 'payment', 'logs'],
                skill: 'Technical',
                strengthFeedback: 'Laid out a systematic technical triage across funnel steps, browser versions, and deploys.',
                improvementFeedback: 'Include inspecting funnel steps, error logs, and recent code deployments.',
              },
              {
                id: 'da-t2m-next',
                label: 'Recommend immediate cross-team escalation',
                keywords: ['escalate', 'engineering', 'rollback', 'hotfix', 'stakeholder', 'alert'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Closed with clear cross-functional escalation steps rather than stopping at observation.',
                improvementFeedback: 'Specify immediate action with engineering (e.g., reproducing and checking rollback options).',
              },
            ],
          },
          hard: {
            difficulty: 'hard',
            title: 'Simpson’s Paradox & Regression Triage',
            scenario:
              'Leadership sees overall conversion down 35% and wants to pause $40k/day in ad spend immediately. Before they pull the trigger, you examine platform-level telemetry and traffic mix.',
            instruction:
              'Make a data-backed recommendation on whether to pause ad spend, prove the true root cause from the table, and outline a 3-step verification & reporting plan.',
            artifact: {
              type: 'table',
              title: 'Checkout Telemetry & Ad Spend Attribution',
              headers: ['Segment', '7d Avg Conv.', 'Yesterday Conv.', 'Sessions', 'Paid Ad Share', 'Avg Order Value'],
              rows: [
                ['Desktop Web', '4.8%', '4.7%', '18,200', '35%', '$84'],
                ['iOS App', '4.4%', '4.3%', '14,100', '18%', '$72'],
                ['Mobile Web (Safari)', '3.6%', '0.4%', '16,500', '42%', '$68'],
                ['Android App', '3.9%', '3.8%', '9,400', '20%', '$65'],
              ],
            },
            hint: 'Calculate roughly how much revenue is being lost on Safari (~528 orders * $68 ≈ $36k/day) vs why pausing Desktop/iOS ads would destroy profitable volume.',
            sampleAnswer:
              '1. Recommendation: Do NOT pause all ad spend—instead pause Mobile Web Safari ad placements temporarily while keeping Desktop and App campaigns live.\n2. Evidence: Desktop (35% paid) and Android/iOS held steady within 0.1% of baseline. Nearly 100% of the drop comes from Mobile Web Safari crashing from 3.6% to 0.4%, costing ~528 orders (~$35.9k/day at $68 AOV).\n3. Verification plan: (a) Split Safari conversion by organic vs paid to confirm a platform bug rather than traffic mix; (b) inspect checkout funnel step latency, console errors, and yesterday’s frontend/gateway deploys; (c) monitor hourly recovery post-hotfix before resuming Safari ad spend.',
            criteria: [
              {
                id: 'da-t2h-decision',
                label: 'Targeted ad-spend decision (protect working channels)',
                keywords: ['pause', 'keep', 'safari', 'desktop', 'ad spend', 'targeted', 'budget'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Made a nuanced call: protect profitable channels while cutting wasted Safari spend.',
                improvementFeedback: 'State clearly whether to keep Desktop/App spend running while pausing only Safari placements.',
              },
              {
                id: 'da-t2h-math',
                label: 'Quantify lost orders and daily revenue impact',
                keywords: ['528', '35', '36', 'aov', 'revenue', 'orders', '$', 'cost'],
                skill: 'Analysis',
                strengthFeedback: 'Translated percentage drops into concrete lost orders and daily revenue at risk.',
                improvementFeedback: 'Use sessions and AOV to estimate the daily revenue impact (~$36k/day).',
              },
              {
                id: 'da-t2h-confound',
                label: 'Control for traffic mix (organic vs paid) & deploys',
                keywords: ['organic', 'paid', 'mix', 'deploy', 'error', 'funnel', 'latency', 'hourly'],
                skill: 'Technical',
                strengthFeedback: 'Checked organic vs paid inside Safari to rule out confounding traffic shifts.',
                improvementFeedback: 'Include checking organic vs paid inside Safari and correlating with recent deploys.',
              },
              {
                id: 'da-t2h-exec',
                label: 'Define recovery monitoring criteria',
                keywords: ['monitor', 'recovery', 'hotfix', 'resume', 'baseline', 'threshold'],
                skill: 'Communication',
                strengthFeedback: 'Included clear post-fix monitoring criteria before turning ad spend back on.',
                improvementFeedback: 'Define how you will verify recovery before resuming full spend.',
              },
            ],
          },
        },
      },
      {
        slotIndex: 2,
        topic: 'A/B Experiment Readout',
        variants: {
          easy: {
            difficulty: 'easy',
            title: 'Interpret an Onboarding A/B Test',
            scenario:
              'Product ran a 14-day A/B test adding a personalized checklist to onboarding. Now they want to know if they should ship it to 100% of users.',
            instruction: 'Review the experiment results below and write your launch recommendation with supporting reasons.',
            artifact: {
              type: 'table',
              title: 'Onboarding Checklist Experiment (14 Days)',
              headers: ['Metric', 'Control (A)', 'Variant (B)', 'Relative Lift', 'p-value'],
              rows: [
                ['Users', '12,400', '12,380', '-', '-'],
                ['Day-1 Activation', '41.0%', '46.5%', '+13.4%', '0.002'],
                ['Day-7 Retention', '22.1%', '22.4%', '+1.4%', '0.64'],
                ['Support Tickets / 1k', '14.0', '13.8', '-1.4%', '0.79'],
              ],
            },
            hint: 'Notice Day-1 Activation is statistically significant (p=0.002 < 0.05), while Day-7 Retention is flat (p=0.64). Consider both wins and caveats!',
            sampleAnswer:
              'Recommendation: Ship Variant B with a follow-up plan for retention.\n1. Primary win: Day-1 Activation jumped from 41.0% to 46.5% (+13.4% relative lift) with strong statistical significance (p = 0.002), and sample sizes are balanced (~12.4k each).\n2. Caveat: Day-7 Retention (+1.4%, p = 0.64) is not statistically significant yet, meaning the checklist helps initial setup but does not yet drive long-term habit.\n3. Next step: Roll out Variant B as the new baseline with zero harm to support load, and design a follow-up test around Day-3 to Day-7 engagement.',
            criteria: [
              {
                id: 'da-t3e-sig',
                label: 'Correctly interpret p-values for activation vs retention',
                keywords: ['0.002', '0.64', 'significant', 'p-value', 'statistically', 'flat', 'noise'],
                skill: 'Analysis',
                strengthFeedback: 'Distinguished the statistically significant activation lift from the inconclusive retention delta.',
                improvementFeedback: 'Cite the p-values (0.002 significant vs 0.64 not significant) to ground your claim.',
              },
              {
                id: 'da-t3e-decision',
                label: 'Give an unambiguous ship/no-ship recommendation',
                keywords: ['ship', 'roll out', 'launch', 'recommend', 'baseline', 'variant b'],
                skill: 'Communication',
                strengthFeedback: 'Gave product stakeholders a clear, decisive launch recommendation.',
                improvementFeedback: 'Lead with a clear recommendation (ship Variant B vs hold) right at the top.',
              },
              {
                id: 'da-t3e-guardrail',
                label: 'Check sample balance & guardrail metrics',
                keywords: ['support', 'ticket', 'guardrail', 'balance', '12,400', 'harm', 'srm'],
                skill: 'Technical',
                strengthFeedback: 'Checked sample balance and support tickets as a guardrail against negative side effects.',
                improvementFeedback: 'Mention guardrail metrics (support tickets unchanged) and balanced group sizes.',
              },
              {
                id: 'da-t3e-followup',
                label: 'Propose next iteration for Day-7 retention',
                keywords: ['follow-up', 'retention', 'next', 'habit', 'iterate', 'day-7', 'long-term'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Turned the flat Day-7 retention metric into a concrete next product hypothesis.',
                improvementFeedback: 'Recommend a follow-up experiment to convert Day-1 activation gains into Day-7 retention.',
              },
            ],
          },
          medium: {
            difficulty: 'medium',
            title: 'Evaluate an A/B Test with Mixed Signals',
            scenario:
              'A growth squad tested a new 1-click annual plan upsell during trial signup. The PM is excited by revenue per visitor, but the Support Lead noticed a spike in tickets.',
            instruction: 'Analyze the trade-offs in the experiment table and write a crisp executive recommendation.',
            artifact: {
              type: 'table',
              title: '1-Click Annual Upsell Test (10 Days)',
              headers: ['Metric', 'Control', 'Variant', 'Delta', 'p-value'],
              rows: [
                ['Trial Signups', '15,000', '14,950', '-0.3%', '0.72'],
                ['Annual Plan Share', '18.0%', '26.4%', '+46.7%', '0.001'],
                ['14-Day Refund Rate', '2.1%', '6.8%', '+223%', '0.001'],
                ['Billing Support Tickets / 1k', '8.2', '19.5', '+138%', '0.001'],
              ],
            },
            hint: 'Look at the guardrail metrics! Annual plan share went up, but refunds and billing support tickets more than doubled—suggesting accidental purchases.',
            sampleAnswer:
              'Recommendation: Do NOT ship Variant as designed; iterate on UI clarity first.\n1. While Annual Plan Share rose +46.7% (p = 0.001), the 14-day refund rate tripled from 2.1% to 6.8% and billing tickets jumped +138% (both p = 0.001).\n2. This pattern signals accidental or confused opt-ins ("dark pattern" risk) rather than genuine annual commitment, eroding trust and inflating support costs.\n3. Next steps: Calculate net retained revenue after refunds and support cost per ticket, then run a follow-up test with explicit price confirmation before charging.',
            criteria: [
              {
                id: 'da-t3m-tradeoff',
                label: 'Weigh primary metric gains against guardrail failures',
                keywords: ['refund', 'ticket', 'guardrail', 'support', 'trade-off', 'erode', 'cost'],
                skill: 'Analysis',
                strengthFeedback: 'Looked past the vanity annual-share lift to catch the severe refund and ticket spike.',
                improvementFeedback: 'Highlight the statistically significant spikes in refunds (6.8%) and billing tickets.',
              },
              {
                id: 'da-t3m-decision',
                label: 'Hold / do not ship in current form',
                keywords: ['not ship', 'hold', 'reject', 'do not', 'pause', 'iterate', 'redesign'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Made the tough but right call to block a deceptive or confusing upsell flow.',
                improvementFeedback: 'Take a firm stance against shipping the current variant without fixing UX clarity.',
              },
              {
                id: 'da-t3m-diagnosis',
                label: 'Identify likely cause (accidental / unclear opt-in)',
                keywords: ['accidental', 'confused', 'clarity', 'trust', 'dark pattern', 'confirmation', 'consent'],
                skill: 'Communication',
                strengthFeedback: 'Translated quantitative anomalies into a clear behavioral explanation for leadership.',
                improvementFeedback: 'Explain *why* refunds and tickets spiked together (likely unclear pricing/accidental clicks).',
              },
              {
                id: 'da-t3m-net',
                label: 'Propose net-LTV calculation & cleaner re-test',
                keywords: ['net', 'ltv', 'revenue', 're-test', 'follow-up', 'confirmation', '28-day'],
                skill: 'Technical',
                strengthFeedback: 'Proposed computing net retained revenue and testing an explicit confirmation state.',
                improvementFeedback: 'Suggest calculating net revenue after refunds/support costs and re-testing clearer copy.',
              },
            ],
          },
          hard: {
            difficulty: 'hard',
            title: 'Executive Readout: Net LTV vs Guardrail Failure',
            scenario:
              'A growth squad wants to ship a pre-selected annual plan toggle in signup. The VP of Sales loves the upfront cash boost, but Finance and Support raised flags. You have 5 minutes to present the verdict.',
            instruction:
              'Write an executive readout covering: (1) your ship/no-ship call, (2) net financial & trust reasoning, (3) statistical validity checks, and (4) a concrete alternative experiment.',
            artifact: {
              type: 'table',
              title: 'Pre-Selected Annual Toggle Test (10 Days)',
              headers: ['Metric', 'Control', 'Variant', 'Delta', 'p-value'],
              rows: [
                ['Trial Signups', '15,000', '14,950', '-0.3%', '0.72'],
                ['Annual Plan Share', '18.0%', '26.4%', '+46.7%', '0.001'],
                ['14-Day Refund Rate', '2.1%', '6.8%', '+223%', '0.001'],
                ['Billing Tickets / 1k', '8.2', '19.5', '+138%', '0.001'],
                ['Chargeback Rate', '0.12%', '0.49%', '+308%', '0.003'],
              ],
            },
            hint: 'Notice chargebacks jumped 308% (0.12% -> 0.49%, p=0.003)! High chargebacks risk payment processor penalties on top of refund losses.',
            sampleAnswer:
              '1. Verdict: Do NOT ship. Recommend immediate rollback of the pre-selected toggle.\n2. Net Impact & Risk: Although annual share grew +46.7%, 14-day refunds tripled (6.8%), billing tickets surged +138%, and chargebacks quadrupled to 0.49% (p = 0.003). Chargebacks risk Stripe/card-network penalties and brand churn that wipe out upfront cash gains.\n3. Statistical Check: Sample split is clean (15,000 vs 14,950, no SRM), and all three guardrail regressions are highly significant (p <= 0.003).\n4. Alternative Experiment: Test an explicit side-by-side plan comparison highlighting "2 months free" with transparent total billing before checkout, measuring net 60-day retained revenue and chargeback rate.',
            criteria: [
              {
                id: 'da-t3h-verdict',
                label: 'Clear executive no-ship decision despite upfront lift',
                keywords: ['do not ship', 'no-ship', 'reject', 'rollback', 'block'],
                skill: 'Communication',
                strengthFeedback: 'Delivered an executive-ready no-ship verdict right up front.',
                improvementFeedback: 'Open with a direct ship/no-ship executive verdict.',
              },
              {
                id: 'da-t3h-chargeback',
                label: 'Flag chargebacks, processor risk, and net-revenue erosion',
                keywords: ['chargeback', '0.49', 'refund', 'ticket', 'net', 'penalty', 'trust', 'churn'],
                skill: 'Analysis',
                strengthFeedback: 'Caught the 308% chargeback spike and connected it to payment processor and brand risk.',
                improvementFeedback: 'Call out the 0.49% chargeback spike and its net financial/processor risk.',
              },
              {
                id: 'da-t3h-stats',
                label: 'Verify sample ratio & statistical significance',
                keywords: ['srm', 'ratio', 'balance', '15,000', 'p', '0.003', '0.001', 'significant'],
                skill: 'Technical',
                strengthFeedback: 'Verified sample split integrity alongside p-values across primary and guardrail metrics.',
                improvementFeedback: 'Note sample balance (no SRM) and statistical significance across the regressions.',
              },
              {
                id: 'da-t3h-alt',
                label: 'Propose transparent alternative test & retention metric',
                keywords: ['transparent', 'explicit', 'comparison', '60-day', '90-day', 'retained', 'alternative'],
                skill: 'Creativity',
                strengthFeedback: 'Proposed a high-trust alternative experiment measured on long-term retained revenue.',
                improvementFeedback: 'Propose a transparent UX alternative and a longer-horizon net retention metric.',
              },
            ],
          },
        },
      },
    ],
  },
  {
    id: 'product-manager',
    title: 'Product Manager',
    oneLineDescription: 'Define user needs, prioritize trade-offs, and align teams around measurable outcomes.',
    previewTag: 'User stories · Roadmap trade-offs · Launch metrics',
    iconName: 'Layers',
    skillWeights: {
      Communication: 1.3,
      'Problem-Solving': 1.25,
      Analysis: 1.1,
      Creativity: 1.05,
      Technical: 0.75,
    },
    tasks: [
      {
        slotIndex: 0,
        topic: 'User Story & Acceptance Criteria',
        variants: {
          easy: {
            difficulty: 'easy',
            title: 'Spec a "Save for Later" Feature',
            scenario:
              'Users on your food delivery app frequently open restaurants during lunch, browse menus, and leave without ordering—only to forget which restaurant had the dish they liked at dinner.',
            instruction:
              'Write a user story with acceptance criteria for a "save for later" feature in a food delivery app.',
            artifact: {
              type: 'quotes',
              title: 'Recent User Interviews',
              items: [
                {
                  source: 'Priya, 24 · Daily commuter',
                  text: '"I browse Thai places on the train at 1pm, get distracted, and by 7pm I cannot remember which spot had the crispy tofu bowl."',
                },
                {
                  source: 'Marcus, 31 · Group dinner organizer',
                  text: '"I want to bookmark 3–4 restaurants before asking my friends to vote, without adding items to a cart."',
                },
              ],
            },
            hint: 'Use the classic format ("As a [user], I want [action], so that [benefit]") followed by 3–4 testable Given/When/Then or bulleted acceptance criteria.',
            sampleAnswer:
              'User Story:\nAs a busy diner, I want to save restaurants and specific menu items to a "Saved for Later" list, so that I can quickly reorder or decide at mealtime without re-searching.\n\nAcceptance Criteria:\n- Given I am viewing a restaurant or dish card, when I tap the bookmark icon, then it toggles to saved state immediately and persists across sessions.\n- Given I have saved items, when I open the "Saved" tab, then I see my saved restaurants and dishes with current delivery ETA and open/closed status.\n- Given a saved restaurant is currently closed, it still appears in my list clearly labeled "Opens at [time]" rather than disappearing.\n- Tapping a saved item opens its menu directly; tapping the bookmark again removes it with an undo toast.',
            criteria: [
              {
                id: 'pm-t1e-story',
                label: 'Clear user story (Who, What, Why)',
                keywords: ['as a', 'i want', 'so that', 'user story', 'diner', 'customer'],
                skill: 'Communication',
                strengthFeedback: 'Framed the feature around a clear user persona, action, and outcome.',
                improvementFeedback: 'Structure the opening using "As a [user], I want [capability], so that [benefit]".',
              },
              {
                id: 'pm-t1e-ac',
                label: 'Testable acceptance criteria (Given/When/Then or bullets)',
                keywords: ['acceptance criteria', 'given', 'when', 'then', 'toggle', 'bookmark', 'icon', 'tap'],
                skill: 'Analysis',
                strengthFeedback: 'Wrote concrete, testable acceptance criteria engineers and QA can verify directly.',
                improvementFeedback: 'Add explicit, testable acceptance criteria (e.g., Given/When/Then scenarios).',
              },
              {
                id: 'pm-t1e-access',
                label: 'Retrieval & removal flow (Saved list + undo/remove)',
                keywords: ['list', 'tab', 'saved', 'remove', 'unsave', 'undo', 'persist', 'sync'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Covered both saving and retrieving/removing items seamlessly across sessions.',
                improvementFeedback: 'Specify where saved items live and how users unsave or manage the list.',
              },
              {
                id: 'pm-t1e-edge',
                label: 'Handle restaurant closed / unavailable edge case',
                keywords: ['closed', 'unavailable', 'sold out', 'hours', 'eta', 'status', 'edge'],
                skill: 'Creativity',
                strengthFeedback: 'Anticipated real-world food delivery edge cases like closed kitchens or sold-out dishes.',
                improvementFeedback: 'Include an edge case such as how saved items display when a restaurant is closed.',
              },
            ],
          },
          medium: {
            difficulty: 'medium',
            title: 'Spec "Save for Later" with Edge Cases & Metrics',
            scenario:
              'Analytics shows 38% of lunch browsers abandon carts without checking out, then re-search at dinner. Leadership wants a lightweight "Save for Later" MVP shipped in one 2-week sprint.',
            instruction:
              'Write a user story with acceptance criteria for a "save for later" feature in a food delivery app, including key edge cases and how you will measure success.',
            artifact: {
              type: 'quotes',
              title: 'User Feedback & Funnel Notes',
              items: [
                {
                  source: 'App Review',
                  text: '"Love the food options, hate that my cart wipes if I switch restaurants just to bookmark a dish for tomorrow."',
                },
                {
                  source: 'Funnel Note',
                  text: '38% of midday sessions browse 2+ menus without ordering; repeat dinner conversion is 14% lower when search takes >3 queries.',
                },
              ],
            },
            hint: 'Include edge cases (closed restaurant, price change, out-of-stock dish) AND name 1–2 concrete success metrics (e.g., save-to-order conversion rate).',
            sampleAnswer:
              'User Story:\nAs a returning food delivery user, I want to save restaurants and individual dishes for later without altering my active cart, so I can compare options and order quickly when I am ready to eat.\n\nAcceptance Criteria:\n- Given I view any restaurant or menu item, when I tap "Save", it is added to my Saved list within 200ms without modifying my current cart.\n- Given I open my Saved tab, items show live open/closed status, delivery fee, and ETA.\n- Edge case — Closed/Unavailable: If a saved dish is out of stock or the kitchen is closed, keep it visible with a muted "Unavailable right now" label and next open time.\n- Edge case — Price change: Display current live price when opened from Saved.\n\nSuccess Metrics:\n- Primary: % of users who save an item and convert to an order within 7 days.\n- Guardrail: Checkout conversion rate and search-to-order time.',
            criteria: [
              {
                id: 'pm-t1m-story',
                label: 'User story tied to cart separation / comparison need',
                keywords: ['as a', 'i want', 'so that', 'cart', 'compare', 'diner'],
                skill: 'Communication',
                strengthFeedback: 'Articulated the core user need clearly without conflating saving with an active cart.',
                improvementFeedback: 'Write a structured user story clarifying why saving differs from adding to cart.',
              },
              {
                id: 'pm-t1m-ac',
                label: 'Clear, testable acceptance criteria',
                keywords: ['given', 'when', 'then', 'acceptance', 'tab', 'remove', 'persist'],
                skill: 'Analysis',
                strengthFeedback: 'Delivered clear, verifiable acceptance criteria covering save, view, and removal states.',
                improvementFeedback: 'Make acceptance criteria testable with specific triggers and expected states.',
              },
              {
                id: 'pm-t1m-edges',
                label: 'Edge cases: closed kitchen, out-of-stock, or price updates',
                keywords: ['closed', 'stock', 'unavailable', 'price', 'edge', 'offline', 'limit'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Thought through delivery-specific edge cases like closed hours and price updates.',
                improvementFeedback: 'Add edge cases for closed restaurants, sold-out items, or changed prices.',
              },
              {
                id: 'pm-t1m-metrics',
                label: 'Measurable success & guardrail metrics',
                keywords: ['metric', 'conversion', 'retention', 'kpi', 'measure', 'rate', 'order'],
                skill: 'Analysis',
                strengthFeedback: 'Defined concrete metrics to evaluate whether saved items actually drive repeat orders.',
                improvementFeedback: 'Add 1–2 measurable success metrics (e.g., 7-day save-to-order conversion rate).',
              },
            ],
          },
          hard: {
            difficulty: 'hard',
            title: 'MVP Scope & Spec: "Save for Later"',
            scenario:
              'You are scoped to a single 2-week sprint with 2 mobile engineers and 1 backend engineer. Marketing wants shareable wishlists, while users just want quick dish/restaurant bookmarking.',
            instruction:
              'Write a user story with acceptance criteria for a "save for later" feature in a food delivery app, explicitly call out what is OUT of scope for MVP, and define success metrics.',
            artifact: {
              type: 'quotes',
              title: 'Stakeholder Constraints',
              items: [
                {
                  source: 'Engineering Lead',
                  text: '"Auth-synced restaurant + dish IDs are doable in 1 sprint. Collaborative multi-user wishlists will add 3 weeks of permissions work."',
                },
                {
                  source: 'User Research',
                  text: '"I mostly save 2–5 local spots for busy weeknights and need to know if they are open right now."',
                },
              ],
            },
            hint: 'Explicitly de-scope collaborative/shareable wishlists for v1 to hit the 2-week sprint, and focus acceptance criteria on fast, resilient single-user bookmarking.',
            sampleAnswer:
              'User Story:\nAs a time-pressed customer, I want to bookmark restaurants and dishes to a personal "Saved" list, so I can decide faster at mealtime without rebuilding searches.\n\nAcceptance Criteria (MVP):\n- Tap bookmark on restaurant header or dish row to save/unsave optimistically with account sync across devices.\n- Saved view displays live open/closed badge, ETA, and current price; closed venues sort below open ones.\n- Unavailable dishes remain visible with a "Currently unavailable" tag instead of silently vanishing.\n- Empty state offers a 1-tap "Browse nearby favorites" link.\n\nOut of Scope (v1):\n- Shareable/collaborative group wishlists, custom folders, and push-notification reminders (deferred to v2 to protect the 2-week sprint).\n\nSuccess Metrics:\n- Primary: 7-day save-to-order conversion rate and repeat order frequency.\n- Guardrail: No regression in cart-to-checkout latency or crash-free sessions.',
            criteria: [
              {
                id: 'pm-t1h-story',
                label: 'Crisp user story & testable acceptance criteria',
                keywords: ['as a', 'i want', 'so that', 'given', 'when', 'then', 'acceptance', 'bookmark'],
                skill: 'Communication',
                strengthFeedback: 'Balanced crisp user storytelling with unambiguous, sprint-ready acceptance criteria.',
                improvementFeedback: 'Include a structured user story and clear testable acceptance criteria.',
              },
              {
                id: 'pm-t1h-scope',
                label: 'Explicit MVP boundary / Out-of-scope cuts',
                keywords: ['out of scope', 'mvp', 'defer', 'v2', 'collaborative', 'wishlist', 'sprint', 'cut'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Protected the 2-week sprint by explicitly deferring collaborative wishlists to v2.',
                improvementFeedback: 'Explicitly state what is out of scope for v1 (e.g., shareable group wishlists).',
              },
              {
                id: 'pm-t1h-edge',
                label: 'Resilient edge-case handling (closed/unavailable/empty)',
                keywords: ['closed', 'unavailable', 'empty', 'price', 'sync', 'optimistic', 'sort'],
                skill: 'Technical',
                strengthFeedback: 'Handled live availability, empty states, and cross-device sync cleanly.',
                improvementFeedback: 'Address closed venues, unavailable dishes, and empty-state UX.',
              },
              {
                id: 'pm-t1h-metrics',
                label: 'Outcome + guardrail metrics',
                keywords: ['metric', 'conversion', 'retention', 'guardrail', 'latency', 'repeat'],
                skill: 'Analysis',
                strengthFeedback: 'Paired a clear adoption outcome metric with technical/funnel guardrails.',
                improvementFeedback: 'Include both a primary outcome metric and a guardrail metric.',
              },
            ],
          },
        },
      },
      {
        slotIndex: 1,
        topic: 'Prioritization Under Constraints',
        variants: {
          easy: {
            difficulty: 'easy',
            title: 'Prioritize Three Competing Feature Requests',
            scenario:
              'You only have engineering capacity for ONE project this month. Three teams are pitching you hard.',
            instruction:
              'Choose which project to build first, explain your prioritization reasoning (impact vs effort), and explain how you would communicate the "no" to the other teams.',
            artifact: {
              type: 'table',
              title: 'Monthly Roadmap Candidates (Capacity: 10 Eng-Days)',
              headers: ['Candidate', 'Requester', 'Expected Impact', 'Effort'],
              rows: [
                ['Fix password reset bug blocking 6% of logins', 'Support', 'High retention & trust recovery', '3 days'],
                ['Dark mode toggle for settings', 'Community', 'Low-medium delight', '5 days'],
                ['Custom PDF invoice exporter', '1 Enterprise prospect', 'Medium ($15k ARR)', '9 days'],
              ],
            },
            hint: 'Fixing a bug blocking 6% of logins takes only 3 days and protects every user—leaving capacity or delivering immediate high ROI.',
            sampleAnswer:
              'Choice: Fix the password reset bug first (3 days), with potential capacity left for discovery or dark mode later.\n1. Reasoning (Impact vs Effort): A login blocker hurting 6% of users directly damages activation and trust across the entire base, and at 3 eng-days it delivers the highest ROI.\n2. The 9-day enterprise PDF request consumes 90% of sprint capacity for a single unclosed prospect.\n3. Stakeholder Communication: Thank Sales and Community with transparent trade-off criteria—share that unblocking logins protects active pipeline/users first, and offer Sales a manual CSV/export workaround in the meantime.',
            criteria: [
              {
                id: 'pm-t2e-choice',
                label: 'Pick the high-ROI login bug fix',
                keywords: ['password', 'login', 'bug', '6%', 'fix', 'first'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Prioritized fixing core user trust and login reliability ahead of nice-to-haves.',
                improvementFeedback: 'Choose the highest-ROI item first (fixing the 6% login bug in 3 days).',
              },
              {
                id: 'pm-t2e-framework',
                label: 'Compare impact, effort, and reach clearly',
                keywords: ['impact', 'effort', 'rice', 'roi', 'capacity', 'days', 'reach', 'trade-off'],
                skill: 'Analysis',
                strengthFeedback: 'Evaluated options systematically using reach, impact, and engineering effort.',
                improvementFeedback: 'Compare candidates explicitly using Impact vs Effort or RICE criteria.',
              },
              {
                id: 'pm-t2e-comms',
                label: 'Respectful stakeholder communication & workaround',
                keywords: ['communicate', 'sales', 'support', 'workaround', 'transparent', 'no', 'explain'],
                skill: 'Communication',
                strengthFeedback: 'Paired the "no" with empathy, clear reasoning, and a practical workaround for Sales.',
                improvementFeedback: 'Explain how you will say no to the other teams and offer a short-term workaround.',
              },
              {
                id: 'pm-t2e-capacity',
                label: 'Account for remaining sprint bandwidth',
                keywords: ['remaining', '7 days', 'dark mode', 'next', 'buffer', 'bandwidth'],
                skill: 'Creativity',
                strengthFeedback: 'Noticed the 3-day fix leaves 7 eng-days available rather than eating the whole month.',
                improvementFeedback: 'Note how the remaining 7 eng-days could be allocated after the 3-day fix.',
              },
            ],
          },
          medium: {
            difficulty: 'medium',
            title: 'Resolve a Roadmap Tug-of-War',
            scenario:
              'You have 12 engineering days before Q4 ends. Sales wants a custom integration to close one $40k deal; Growth wants an onboarding tweak projected to lift activation +5%; Support wants bug fixes.',
            instruction:
              'Rank the three initiatives, justify your ranking using a clear prioritization framework, and detail how you will align Sales and Support.',
            artifact: {
              type: 'table',
              title: 'Q4 End-of-Quarter Candidates (12 Eng-Days Available)',
              headers: ['Initiative', 'Reach / Scope', 'Impact', 'Confidence', 'Effort'],
              rows: [
                ['Fix checkout crash on older iOS', '4% of mobile users', 'High (lost orders)', 'High (reproduced)', '4 days'],
                ['Guided 2-step onboarding', '100% of new signups', 'High (+5% activation)', 'Medium (A/B needed)', '7 days'],
                ['Custom Salesforce sync', '1 prospect ($40k)', 'Medium (single deal)', 'Low (scope unclear)', '11 days'],
              ],
            },
            hint: 'Notice 4 days + 7 days = 11 days (fits cleanly in 12 days!), whereas the custom Salesforce sync has low confidence and consumes almost the whole budget for 1 prospect.',
            sampleAnswer:
              'Ranking: (1) Fix iOS checkout crash (4 days), (2) Guided 2-step onboarding (7 days), (3) Defer custom Salesforce sync.\n1. Framework Reasoning (RICE): Fixing the crash is high-confidence, immediate revenue recovery (4 days). Pairing it with onboarding (7 days) totals 11/12 days and compounds value across 100% of new users. The Salesforce sync has low confidence and high single-customer risk.\n2. Aligning Stakeholders: Give Support immediate relief via #1. With Sales, validate whether a lightweight webhook/Zapier workaround unblocks the $40k deal before committing 11+ days of custom engineering.',
            criteria: [
              {
                id: 'pm-t2m-rank',
                label: 'Sequence iOS bug fix + onboarding within 12-day cap',
                keywords: ['crash', 'ios', 'onboarding', '4', '7', '11', 'defer', 'salesforce'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Combined the 4-day crash fix and 7-day onboarding win to maximize impact inside the 12-day cap.',
                improvementFeedback: 'Notice that bug fix (4d) + onboarding (7d) both fit within 12 days while deferring custom work.',
              },
              {
                id: 'pm-t2m-framework',
                label: 'Apply RICE / confidence & reach reasoning',
                keywords: ['rice', 'confidence', 'reach', 'impact', 'effort', 'risk', 'single'],
                skill: 'Analysis',
                strengthFeedback: 'Factored in confidence and broad user reach instead of chasing unverified single-deal scope.',
                improvementFeedback: 'Explicitly weigh Reach, Impact, Confidence, and Effort (RICE) across the options.',
              },
              {
                id: 'pm-t2m-sales',
                label: 'Offer Sales a non-engineering or low-code workaround',
                keywords: ['sales', 'workaround', 'zapier', 'csv', 'webhook', 'validate', 'deal'],
                skill: 'Creativity',
                strengthFeedback: 'De-risked the $40k deal with a creative workaround instead of a blunt rejection.',
                improvementFeedback: 'Propose a lightweight workaround (webhook, CSV, Zapier) to help Sales test deal commitment.',
              },
              {
                id: 'pm-t2m-align',
                label: 'Clear stakeholder alignment plan',
                keywords: ['align', 'support', 'transparent', 'communicate', 'trade-off', 'criteria'],
                skill: 'Communication',
                strengthFeedback: 'Communicated priorities transparently with clear criteria for all three teams.',
                improvementFeedback: 'Explain how you would share the decision criteria with Sales and Support.',
              },
            ],
          },
          hard: {
            difficulty: 'hard',
            title: 'Strategic Portfolio Trade-Off & De-Risking',
            scenario:
              'Your CEO asks why the $40k enterprise deal is not top of the list. You have 12 eng-days left in the quarter and must defend your roadmap calmly with data and alternatives.',
            instruction:
              'Present your prioritization decision, quantify the opportunity cost of building the custom sync, and write the exact 3-sentence response you would send the CEO.',
            artifact: {
              type: 'table',
              title: 'Q4 Final Sprint Portfolio (12 Eng-Days)',
              headers: ['Initiative', 'Reach', 'Confidence', 'Effort', 'Strategic Note'],
              rows: [
                ['Fix iOS checkout crash', '4% mobile orders (~$18k/mo)', 'High', '4 days', 'Blocks active revenue'],
                ['Guided 2-step onboarding', '100% new signups', 'Medium', '7 days', '+5% activation ≈ +$25k/mo ARR'],
                ['Custom Salesforce sync', '1 prospect ($40k ARR)', 'Low', '11 days', 'Unscoped API, maintenance debt'],
              ],
            },
            hint: 'Compare ~$43k/month recurring upside + zero tech debt (crash fix + onboarding) against a single uncertain $40k/year ($3.3k/mo) deal with ongoing maintenance debt.',
            sampleAnswer:
              'Decision: Ship iOS crash fix (4d) + Guided onboarding A/B test (7d); defer custom Salesforce sync.\nOpportunity Cost: Spending 11 days on one unscoped $40k/yr ($3.3k/mo) prospect forfeits ~$18k/mo in recovered iOS orders plus ~$25k/mo in compounding activation ARR—while creating permanent maintenance debt.\n\nMessage to CEO:\n"For our final 12 eng-days, fixing the iOS checkout crash and shipping guided onboarding unlocks ~$43k/mo in recurring revenue across all users versus $3.3k/mo from one unscoped integration. To protect the $40k deal without stalling core growth, we can offer an automated CSV/webhook bridge this week and only build native Salesforce sync if 3+ enterprise accounts commit. Happy to walk through the numbers in 5 minutes if you want to adjust."',
            criteria: [
              {
                id: 'pm-t2h-oppcost',
                label: 'Quantify ARR / monthly opportunity cost accurately',
                keywords: ['opportunity cost', '43k', '18k', '25k', '3.3k', 'monthly', 'recurring', 'debt'],
                skill: 'Analysis',
                strengthFeedback: 'Put hard dollar math behind opportunity cost—comparing compounding MRR against a single ACV deal.',
                improvementFeedback: 'Compare the monthly recurring upside (~$43k/mo) vs the single prospect (~$3.3k/mo) + maintenance debt.',
              },
              {
                id: 'pm-t2h-decision',
                label: 'Firm sequence of crash fix + onboarding',
                keywords: ['crash', 'onboarding', 'defer', '4', '7', '11'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Held firm on high-leverage core product work within the 12-day constraint.',
                improvementFeedback: 'Explicitly commit to shipping both the 4-day crash fix and 7-day onboarding.',
              },
              {
                id: 'pm-t2h-bridge',
                label: 'Creative de-risking bridge & multi-customer validation gate',
                keywords: ['webhook', 'csv', 'bridge', 'workaround', '3+', 'validate', 'commit'],
                skill: 'Creativity',
                strengthFeedback: 'Proposed a smart bridge plus a customer-validation threshold before committing native build.',
                improvementFeedback: 'Suggest a lightweight bridge for the prospect and a multi-customer gate for native sync.',
              },
              {
                id: 'pm-t2h-ceo',
                label: 'Executive-ready 3-sentence CEO message',
                keywords: ['ceo', 'executive', 'data', 'growth', 'message', 'concise'],
                skill: 'Communication',
                strengthFeedback: 'Drafted an executive message that is respectful, concise, and anchored in business outcomes.',
                improvementFeedback: 'Include the crisp, data-backed message directly addressed to the CEO.',
              },
            ],
          },
        },
      },
      {
        slotIndex: 2,
        topic: 'Launch Strategy & Success Metrics',
        variants: {
          easy: {
            difficulty: 'easy',
            title: 'Define a Launch Plan for Smart Reminders',
            scenario:
              'Your team built a "Reorder Reminder" notification for a grocery app that reminds users when staples (milk, coffee, eggs) might be running low.',
            instruction:
              'Outline a safe rollout plan, choose your North Star metric, and name 2 guardrail metrics to watch.',
            artifact: {
              type: 'quotes',
              title: 'Pre-Launch Notes',
              items: [
                {
                  source: 'Growth Team',
                  text: '"We think reminders could boost weekly repeat orders by 10%."',
                },
                {
                  source: 'CRM Team',
                  text: '"Be careful—push notification opt-outs spiked last quarter when we sent too many promos."',
                },
              ],
            },
            hint: 'Use a phased rollout (e.g., 10% -> 50% -> 100% A/B test) and pair repeat order rate with push opt-out / uninstall rate as guardrails.',
            sampleAnswer:
              'Rollout Plan:\n1. Start with a 10% staged A/B test for 7 days to verify notification timing and CTR before expanding to 50% and 100%.\n2. Allow users to customize frequency or snooze reminders directly.\n\nMetrics:\n- North Star Metric: Repeat order rate within 7 days of receiving a reminder (or incremental orders per active user).\n- Guardrail 1: Push notification opt-out / disable rate.\n- Guardrail 2: App uninstall rate and spam complaints.',
            criteria: [
              {
                id: 'pm-t3e-rollout',
                label: 'Phased rollout / A/B test before 100% launch',
                keywords: ['phased', 'staged', '10%', 'ab', 'a/b', 'gradual', 'pilot', 'canary'],
                skill: 'Technical',
                strengthFeedback: 'Proposed a staged rollout rather than blasting notifications to 100% of users on day one.',
                improvementFeedback: 'Recommend a gradual rollout (e.g., 10% A/B test first) to limit blast radius.',
              },
              {
                id: 'pm-t3e-northstar',
                label: 'Meaningful North Star metric tied to orders (not just clicks)',
                keywords: ['repeat order', 'north star', 'incremental', 'conversion', 'orders', 'retention'],
                skill: 'Analysis',
                strengthFeedback: 'Chose repeat orders rather than vanity notification open rates as the North Star.',
                improvementFeedback: 'Pick an outcome metric like incremental repeat orders rather than just notification clicks.',
              },
              {
                id: 'pm-t3e-guardrail',
                label: 'Monitor opt-outs & uninstalls as guardrails',
                keywords: ['opt-out', 'opt out', 'unsubscribe', 'uninstall', 'guardrail', 'fatigue', 'disable'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Paired growth goals with push opt-out and uninstall guardrails to protect user trust.',
                improvementFeedback: 'Add explicit guardrail metrics like push opt-out rate and app uninstalls.',
              },
              {
                id: 'pm-t3e-control',
                label: 'User control (frequency cap / snooze / preferences)',
                keywords: ['frequency', 'cap', 'snooze', 'preference', 'setting', 'control', 'mute'],
                skill: 'Creativity',
                strengthFeedback: 'Included user-level frequency controls to keep reminders helpful instead of spammy.',
                improvementFeedback: 'Consider giving users frequency controls or a snooze/dismiss option.',
              },
            ],
          },
          medium: {
            difficulty: 'medium',
            title: 'Rollout & Anti-Fatigue Strategy for Smart Reminders',
            scenario:
              'Your grocery app is ready to launch ML-driven "Running Low?" push reminders. Last quarter, aggressive promo pushes caused a 12% jump in notification opt-outs.',
            instruction:
              'Design a phased launch plan, define your primary + guardrail metrics, and specify automated rollback triggers.',
            artifact: {
              type: 'quotes',
              title: 'Launch Context',
              items: [
                {
                  source: 'Data Science',
                  text: '"Model precision is ~72% on staples like coffee and milk, lower on irregular snacks."',
                },
                {
                  source: 'CRM Lead',
                  text: '"Any push opt-out spike above +0.5% hurts all future retention channels."',
                },
              ],
            },
            hint: 'Restrict v1 reminders to high-confidence staples only, cap frequency (e.g., max 1/week), and set an explicit rollback trigger on opt-outs.',
            sampleAnswer:
              'Launch Plan:\n1. Restrict v1 to high-confidence staples (milk, coffee, eggs) where model precision is >= 72%, excluding noisy snack categories.\n2. Roll out via an A/B test to 10% of opted-in users with a strict frequency cap (max 1 reminder per week) and inline "Not running low" feedback.\n3. Expand to 50% -> 100% only after 14 days of clean guardrails.\n\nMetrics & Rollback:\n- Primary: Incremental 14-day repeat orders and staple reorder rate.\n- Guardrails & Rollback Triggers: Auto-pause rollout if push opt-out rate increases > +0.3% vs control or 7-day retention drops.',
            criteria: [
              {
                id: 'pm-t3m-segment',
                label: 'Constrain v1 scope to high-precision staples',
                keywords: ['staple', 'precision', '72%', 'high-confidence', 'exclude', 'snack', 'filter'],
                skill: 'Analysis',
                strengthFeedback: 'Scoped the launch to high-precision staples so irrelevant pings do not annoy users.',
                improvementFeedback: 'Limit v1 triggers to high-confidence staples rather than low-precision categories.',
              },
              {
                id: 'pm-t3m-cap',
                label: 'Staged A/B test with frequency cap',
                keywords: ['10%', 'a/b', 'ab', 'frequency', 'cap', 'max', 'phased', 'feedback'],
                skill: 'Creativity',
                strengthFeedback: 'Protected notification hygiene with a strict frequency cap and phased A/B rollout.',
                improvementFeedback: 'Include a frequency cap and staged 10% -> 50% -> 100% A/B rollout.',
              },
              {
                id: 'pm-t3m-metrics',
                label: 'Incremental order metric + opt-out rollback threshold',
                keywords: ['incremental', 'repeat', 'opt-out', 'rollback', 'threshold', '0.3', '0.5', 'pause'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Defined hard numerical rollback triggers tied to the CRM opt-out threshold.',
                improvementFeedback: 'Set an explicit numerical rollback trigger (e.g., auto-pause if opt-outs rise >0.3%).',
              },
              {
                id: 'pm-t3m-clarity',
                label: 'Clear cross-team launch structure',
                keywords: ['guardrail', 'primary', 'control', 'retention', 'channel'],
                skill: 'Communication',
                strengthFeedback: 'Presented launch phases, metrics, and safety rules in a crisp, scannable brief.',
                improvementFeedback: 'Separate your primary success metric cleanly from your guardrail thresholds.',
              },
            ],
          },
          hard: {
            difficulty: 'hard',
            title: 'Post-Launch Go/No-Go & Feedback Loop Design',
            scenario:
              'You ran a 10% pilot of Smart Reorder Reminders for 7 days. Orders rose, but opt-outs crept up slightly. Now you must present a go/no-go decision and a self-improving product loop.',
            instruction:
              'Evaluate the pilot trade-off, state your exact decision (ship, pause, or refine), and design how user dismissals feed back into the model.',
            artifact: {
              type: 'table',
              title: '7-Day Pilot Readout (10% Traffic)',
              headers: ['Metric', 'Control', 'Pilot', 'Delta', 'p-value'],
              rows: [
                ['Repeat Orders / User', '1.12', '1.21', '+8.0%', '0.01'],
                ['Push Opt-Out Rate', '0.80%', '1.05%', '+0.25%', '0.04'],
                ['Notification CTR', '6.4%', '9.1%', '+42%', '0.001'],
              ],
            },
            hint: 'Orders rose +8%, while opt-outs (+0.25%) are below the +0.5% red line—meaning you should refine before scaling to 100% rather than blindly blasting everyone.',
            sampleAnswer:
              'Decision: Conditional Refine -> Hold at 10–25% for 1 iteration before scaling to 100%.\n1. Trade-off Readout: +8.0% repeat orders (p=0.01) proves strong user value, and +0.25% opt-outs sits below CRM’s +0.5% danger threshold—but trending up enough that scaling prematurely risks long-term channel health.\n2. Targeted Fix: Inspect which item categories drove opt-outs, tighten confidence threshold from 72% to 82%, and add a 1-tap "Already bought / Snooze 2 weeks" action.\n3. Feedback Loop: Log explicit dismissals and "snooze" taps as negative training labels to personalize household consumption cadence per user.',
            criteria: [
              {
                id: 'pm-t3h-decision',
                label: 'Nuanced conditional go/refine call',
                keywords: ['refine', 'conditional', 'iterate', 'hold', '10%', '25%', 'before scaling'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Avoided a binary trap—kept the promising lift while fixing opt-out friction before 100% scale.',
                improvementFeedback: 'Recommend iterating at limited exposure before scaling to 100%, given the +0.25% opt-out creep.',
              },
              {
                id: 'pm-t3h-analysis',
                label: 'Balance +8% lift vs +0.25% opt-out trend',
                keywords: ['8%', '0.25%', 'opt-out', 'p=0.01', '0.04', 'significant', 'trend'],
                skill: 'Analysis',
                strengthFeedback: 'Interpreted both the significant order lift and the early-warning opt-out signal.',
                improvementFeedback: 'Weigh the +8% order lift against the statistically significant +0.25% opt-out increase.',
              },
              {
                id: 'pm-t3h-loop',
                label: 'Design explicit user-feedback loop into model',
                keywords: ['feedback', 'snooze', 'dismiss', 'label', 'model', 'cadence', 'personalize', 'threshold'],
                skill: 'Technical',
                strengthFeedback: 'Turned user snooze/dismiss signals into training feedback to personalize household timing.',
                improvementFeedback: 'Specify how user actions (snooze, dismiss, already bought) feed back into model tuning.',
              },
              {
                id: 'pm-t3h-comms',
                label: 'Clear alignment across CRM and Data Science',
                keywords: ['crm', 'data science', 'threshold', '80%', '82%', 'channel', 'trust'],
                skill: 'Communication',
                strengthFeedback: 'Aligned CRM channel protection with Data Science model refinement.',
                improvementFeedback: 'Address how this iteration satisfies both CRM channel safety and Growth goals.',
              },
            ],
          },
        },
      },
    ],
  },
  {
    id: 'ux-designer',
    title: 'UX Designer',
    oneLineDescription: 'Spot usability friction, structure intuitive flows, and craft inclusive interfaces.',
    previewTag: 'Usability audits · Information architecture · Accessibility',
    iconName: 'PenTool',
    skillWeights: {
      Creativity: 1.35,
      Communication: 1.15,
      'Problem-Solving': 1.15,
      Analysis: 1.0,
      Technical: 0.8,
    },
    tasks: [
      {
        slotIndex: 0,
        topic: 'Usability Friction Audit',
        variants: {
          easy: {
            difficulty: 'easy',
            title: 'Audit a Frustrating Checkout Form',
            scenario:
              'Users complain that signing up and paying on mobile feels exhausting. You ran 5 quick usability tests and gathered verbatim observations.',
            instruction:
              'Identify the top usability issues from the feedback below and propose concrete UX fixes for each.',
            artifact: {
              type: 'quotes',
              title: '5-User Mobile Checkout Notes',
              items: [
                {
                  source: 'Participant 1',
                  text: '"I typed my address, hit Next, and it wiped my promo code and showed \'Invalid Input\' at the top without saying which field broke."',
                },
                {
                  source: 'Participant 3',
                  text: '"Why do I have to create a password with 2 symbols just to buy a $14 mug?"',
                },
                {
                  source: 'Participant 4',
                  text: '"The Place Order button looks gray, so I waited 10 seconds thinking the page was frozen."',
                },
              ],
            },
            hint: 'Look at the three distinct breakdowns: (1) vague error handling + lost input, (2) forced account wall before purchase, and (3) low-contrast disabled-looking CTA.',
            sampleAnswer:
              '1. Vague Errors & Data Loss -> Preserve all form inputs on validation failure, show inline error messages directly beneath the offending field, and explain how to fix it.\n2. Forced Account Creation -> Add a prominent "Guest Checkout" option and move optional account creation to the post-purchase confirmation screen.\n3. Ambiguous Button Contrast -> Style the primary "Place Order" button with high-contrast color and clear label ("Pay $14.00") so it never looks disabled when active.',
            criteria: [
              {
                id: 'ux-t1e-errors',
                label: 'Inline field-level errors & state preservation',
                keywords: ['inline', 'preserve', 'wipe', 'clear', 'error', 'field', 'validation'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Fixed both data loss and generic error banners with inline validation that preserves input.',
                improvementFeedback: 'Recommend preserving user inputs and showing specific inline errors under each field.',
              },
              {
                id: 'ux-t1e-guest',
                label: 'Introduce guest checkout / defer password wall',
                keywords: ['guest', 'account', 'password', 'post-purchase', 'friction', 'defer'],
                skill: 'Creativity',
                strengthFeedback: 'Removed the forced password wall with guest checkout and post-order account opt-in.',
                improvementFeedback: 'Suggest guest checkout or deferring account creation until after payment.',
              },
              {
                id: 'ux-t1e-cta',
                label: 'Fix primary CTA contrast & affordance',
                keywords: ['button', 'contrast', 'gray', 'disabled', 'affordance', 'cta', 'color'],
                skill: 'Analysis',
                strengthFeedback: 'Caught the false-disabled CTA styling that misled users into thinking the screen froze.',
                improvementFeedback: 'Address the gray "Place Order" button contrast so active vs disabled states are unmistakable.',
              },
              {
                id: 'ux-t1e-mobile',
                label: 'Consider mobile ergonomics (autocomplete / keyboards)',
                keywords: ['mobile', 'autocomplete', 'keyboard', 'touch', 'tap', 'progress'],
                skill: 'Technical',
                strengthFeedback: 'Thought about mobile form ergonomics like input types and autofill.',
                improvementFeedback: 'Add a mobile ergonomic detail such as address autocomplete or numeric keypads.',
              },
            ],
          },
          medium: {
            difficulty: 'medium',
            title: 'Redesign a High-Drop-Off Mobile Checkout',
            scenario:
              'Mobile checkout completion is 29% lower than desktop. Usability testing uncovered validation traps, account friction, and visual hierarchy issues.',
            instruction:
              'Diagnose the usability heuristics violated in the feedback and lay out a redesigned 3-step checkout flow with accessibility improvements.',
            artifact: {
              type: 'quotes',
              title: 'Usability Lab Observations',
              items: [
                {
                  source: 'Participant 1',
                  text: '"It wiped my promo code and just said \'Invalid Input\' in tiny red text."',
                },
                {
                  source: 'Participant 3',
                  text: '"I abandoned when it forced me to invent a complex password before even showing shipping cost."',
                },
                {
                  source: 'Participant 4',
                  text: '"The Place Order button looked grayed out, and on my screen reader the error message wasn’t announced."',
                },
              ],
            },
            hint: 'Tie observations to UX heuristics (Error Recovery, Visibility of System Status), add Guest Checkout + upfront shipping cost, and address WCAG contrast/ARIA error announcements.',
            sampleAnswer:
              'Heuristic Violations & Fixes:\n1. Error Prevention & Recovery: Preserve entered fields and promo codes; validate inline on blur with clear corrective copy ("Enter a 5-digit ZIP") and aria-live="polite" announcements for screen readers.\n2. Match User Intent / Progressive Disclosure: Offer Express/Guest Checkout first, show shipping & total costs upfront, and offer 1-click "Save password for next time" on the receipt page.\n3. Visibility of System Status & Accessibility: Replace the gray CTA with a WCAG AA high-contrast primary button ("Pay $14.00") plus an explicit loading spinner on submit.\n\nRedesigned Flow: Step 1 (Contact + Shipping with Address Autocomplete) -> Step 2 (Delivery & Payment with Express Pay) -> Step 3 (Review & Pay).',
            criteria: [
              {
                id: 'ux-t1m-heuristics',
                label: 'Inline validation, input preservation & ARIA accessibility',
                keywords: ['inline', 'preserve', 'aria', 'screen reader', 'wcag', 'contrast', 'error'],
                skill: 'Technical',
                strengthFeedback: 'Paired inline error recovery with WCAG contrast and screen-reader announcements.',
                improvementFeedback: 'Address accessibility details (WCAG contrast on CTA and screen-reader error announcements).',
              },
              {
                id: 'ux-t1m-guest',
                label: 'Guest checkout + upfront shipping transparency',
                keywords: ['guest', 'shipping', 'upfront', 'password', 'post-purchase', 'surprise'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Eliminated both the forced account wall and hidden shipping surprises early in the flow.',
                improvementFeedback: 'Include guest checkout and showing shipping costs before asking for commitment.',
              },
              {
                id: 'ux-t1m-flow',
                label: 'Coherent stepped mobile checkout architecture',
                keywords: ['step', 'flow', 'progress', 'autocomplete', 'express', 'apple pay', 'review'],
                skill: 'Creativity',
                strengthFeedback: 'Structured a calm, low-cognitive-load 3-step flow with modern mobile shortcuts.',
                improvementFeedback: 'Sketch a clear stepped flow (e.g., Contact/Shipping -> Payment -> Review).',
              },
              {
                id: 'ux-t1m-comms',
                label: 'Reference UX principles clearly',
                keywords: ['heuristic', 'status', 'feedback', 'clarity', 'cognitive'],
                skill: 'Communication',
                strengthFeedback: 'Grounded each UI change in recognized usability principles rather than personal taste.',
                improvementFeedback: 'Connect fixes to core UX principles like Visibility of System Status and Error Recovery.',
              },
            ],
          },
          hard: {
            difficulty: 'hard',
            title: 'Checkout Redesign & Inclusive Design Spec',
            scenario:
              'You are presenting a mobile checkout overhaul to Product and Engineering. Previous designs had silent validation failures, forced registration, and failed an accessibility audit.',
            instruction:
              'Provide a complete UX remediation spec: (1) prioritized usability & WCAG fixes, (2) redesigned flow states (default, loading, inline error), and (3) how you will validate the redesign.',
            artifact: {
              type: 'quotes',
              title: 'Lab Testing & Accessibility Audit',
              items: [
                {
                  source: 'Usability Lab',
                  text: '"Lost my promo code on error, forced password creation before shipping quote, and gray CTA looked inactive."',
                },
                {
                  source: 'Accessibility Audit',
                  text: '"Color-only red border on invalid fields; error summary not focus-managed; 2.8:1 contrast on primary button."',
                },
              ],
            },
            hint: 'Make sure you fix the 2.8:1 contrast failure (>=4.5:1), pair red borders with icon + text (no color-only signaling), manage focus to invalid fields, and propose an evaluation method.',
            sampleAnswer:
              '1. Prioritized Fixes:\n- P0 Flow: Enable Guest Checkout by default, show shipping estimates upfront, and offer 1-click account creation on the confirmation page.\n- P0 Validation: Never wipe state; render inline error text + warning icon beneath fields (avoiding color-only borders), auto-focus the first invalid field, and announce via aria-live.\n- P1 Visual & Contrast: Upgrade CTA contrast from 2.8:1 to >= 4.5:1 and show explicit "Processing..." state on submit.\n2. Flow States: Default (clear hierarchy + Apple/Google Pay) -> Inline Error (preserved inputs + focused corrective hint) -> Loading (disabled button + spinner preventing double-charge).\n3. Validation Plan: Run 5 moderated usability tests including a keyboard/screen-reader user, verify WCAG AA contrast in tooling, and A/B test mobile completion rate.',
            criteria: [
              {
                id: 'ux-t1h-a11y',
                label: 'Fix color-only errors, focus management, and 4.5:1 contrast',
                keywords: ['4.5:1', 'contrast', 'focus', 'icon', 'aria', 'color-only', 'screen reader', 'keyboard'],
                skill: 'Technical',
                strengthFeedback: 'Resolved every accessibility gap: >=4.5:1 contrast, non-color error indicators, and focus management.',
                improvementFeedback: 'Address all audit items: >=4.5:1 contrast, icon+text errors, and keyboard/screen-reader focus.',
              },
              {
                id: 'ux-t1h-flow',
                label: 'Guest checkout, upfront shipping, and explicit UI states',
                keywords: ['guest', 'shipping', 'state', 'loading', 'preserve', 'promo', 'double'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Defined full state coverage (default, error with preserved promo, loading) cleanly.',
                improvementFeedback: 'Specify explicit UI states (default, inline error preserving promo code, loading state).',
              },
              {
                id: 'ux-t1h-validate',
                label: 'Research & quantitative validation plan',
                keywords: ['usability test', 'a/b', 'ab', 'validate', 'completion', 'audit', 'measure'],
                skill: 'Analysis',
                strengthFeedback: 'Paired qualitative accessibility testing with quantitative A/B checkout validation.',
                improvementFeedback: 'Include how you will validate the redesign (usability testing + A/B completion tracking).',
              },
              {
                id: 'ux-t1h-spec',
                label: 'Engineer-ready prioritization & structure',
                keywords: ['p0', 'p1', 'spec', 'priority', 'handoff', 'copy'],
                skill: 'Communication',
                strengthFeedback: 'Organized fixes into a prioritized, engineering-ready design specification.',
                improvementFeedback: 'Prioritize the fixes clearly (e.g., P0 blockers vs P1 refinements) for engineering.',
              },
            ],
          },
        },
      },
      {
        slotIndex: 1,
        topic: 'Information Architecture & Navigation',
        variants: {
          easy: {
            difficulty: 'easy',
            title: 'Untangle a Cluttered App Navigation',
            scenario:
              'A student productivity app grew organically to 11 top-level tabs, and new users say they get lost trying to find their weekly schedule and study timer.',
            instruction:
              'Group the 11 items below into 4–5 clear primary navigation categories and explain your rationale.',
            artifact: {
              type: 'table',
              title: 'Current 11 Top-Level Tabs',
              headers: ['Tab Name', 'Usage Share', 'User Goal'],
              rows: [
                ['Today Tasks, Calendar, Pomodoro Timer', '54%', 'Daily execution'],
                ['Notes, Flashcards, Syllabus PDFs, Study Groups', '28%', 'Course materials & peers'],
                ['Grades, GPA Calculator', '11%', 'Academic progress'],
                ['Profile, Notification Settings', '7%', 'Account preferences'],
              ],
            },
            hint: 'Notice how the table already hints at user mental models: Today/Focus, Courses/Study, Progress, and Account.',
            sampleAnswer:
              'Proposed 4 Primary Tabs:\n1. Today (combines Today Tasks, Calendar, Pomodoro Timer) — puts the 54% daily workflow front and center.\n2. Study Hub (Notes, Flashcards, Syllabus PDFs, Study Groups) — groups all course content and peer collaboration by subject.\n3. Progress (Grades, GPA Calculator) — keeps tracking metrics separate from daily focus.\n4. Account (Profile, Notification Settings) — tucks utility settings into a top-right avatar menu.\n\nRationale: Grouping by user intent cuts top-level choices from 11 to 4, matching working-memory limits (Hick’s Law) and prioritizing the 54% core loop.',
            criteria: [
              {
                id: 'ux-t2e-group',
                label: 'Consolidate into 4–5 clear intent-based categories',
                keywords: ['today', 'study', 'progress', 'account', '4', '5', 'group', 'combine'],
                skill: 'Creativity',
                strengthFeedback: 'Consolidated 11 cluttered tabs into intuitive, task-oriented navigation buckets.',
                improvementFeedback: 'Group all 11 items into 4–5 concise top-level categories.',
              },
              {
                id: 'ux-t2e-priority',
                label: 'Prioritize daily tasks/calendar/timer (54% usage)',
                keywords: ['54%', 'daily', 'timer', 'calendar', 'tasks', 'core', 'frequent'],
                skill: 'Analysis',
                strengthFeedback: 'Used actual usage share (54%) to anchor the primary tab around daily execution.',
                improvementFeedback: 'Explain how usage frequency (54% daily workflow) shapes primary placement.',
              },
              {
                id: 'ux-t2e-utility',
                label: 'Move Profile & Settings out of primary nav',
                keywords: ['profile', 'settings', 'avatar', 'menu', 'secondary', 'utility'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Moved low-frequency settings into a secondary avatar/utility menu to keep main nav lean.',
                improvementFeedback: 'Tuck Profile and Settings into a secondary account menu rather than a main tab.',
              },
              {
                id: 'ux-t2e-rationale',
                label: 'Clear IA rationale (cognitive load / mental model)',
                keywords: ['cognitive', 'hick', 'mental model', 'intent', 'rationale', 'findability'],
                skill: 'Communication',
                strengthFeedback: 'Explained the information architecture choices using user mental models and cognitive load.',
                improvementFeedback: 'State the UX rationale behind your grouping (e.g., mental models or reducing choice overload).',
              },
            ],
          },
          medium: {
            difficulty: 'medium',
            title: 'Restructure Navigation & Validate with IA Research',
            scenario:
              'A student app has 11 top-level tabs causing 40% higher drop-off in week 1. You must simplify the navigation and ensure existing power users do not get lost.',
            instruction:
              'Design a 4-tab primary architecture + secondary utility placement, explain how you would test it with users before shipping, and handle migration.',
            artifact: {
              type: 'table',
              title: 'Current Navigation Inventory',
              headers: ['Current Items', 'Weekly Clicks', 'Primary Context'],
              rows: [
                ['Today Tasks, Calendar, Pomodoro Timer', '54%', 'Daily execution'],
                ['Notes, Flashcards, Syllabus PDFs, Study Groups', '28%', 'Coursework'],
                ['Grades, GPA Calculator', '11%', 'Tracking'],
                ['Profile, Notification Settings', '7%', 'Account'],
              ],
            },
            hint: 'Think of IA validation methods like Card Sorting (to verify labels) and Tree Testing (to verify findability), plus a quick onboarding tooltip for returning users.',
            sampleAnswer:
              'Proposed Navigation:\n- Primary Bottom/Side Nav (4 tabs): Today (Tasks, Calendar, Focus Timer), Courses (Notes, Flashcards, Syllabi, Study Groups), Progress (Grades, GPA Calculator), Search/Quick Add.\n- Utility Header: Profile & Notification Settings under the user avatar.\n\nValidation & Migration:\n1. Run an unmoderated Tree Test with 15 students ("Where would you find your Pomodoro timer?") targeting >= 85% direct success before coding.\n2. Use open/closed Card Sorting if label names like "Courses" vs "Study Hub" score ambiguously.\n3. Add a brief "What moved" coachmark on first launch for existing users.',
            criteria: [
              {
                id: 'ux-t2m-ia',
                label: 'Clean 4-item primary nav + utility placement',
                keywords: ['today', 'courses', 'study', 'progress', 'avatar', 'settings', '4'],
                skill: 'Creativity',
                strengthFeedback: 'Created a balanced 4-tab structure with settings tucked cleanly into utility chrome.',
                improvementFeedback: 'Clearly separate primary tabs (4 max) from utility items like Settings.',
              },
              {
                id: 'ux-t2m-research',
                label: 'Validate IA with Tree Testing or Card Sorting',
                keywords: ['tree test', 'card sort', 'findability', 'success rate', 'test', 'participants'],
                skill: 'Analysis',
                strengthFeedback: 'Proposed Tree Testing and Card Sorting to verify findability before engineering starts.',
                improvementFeedback: 'Name specific IA research methods (Tree Testing, Card Sorting) to validate labels.',
              },
              {
                id: 'ux-t2m-migration',
                label: 'Protect existing users during navigation change',
                keywords: ['existing', 'returning', 'tooltip', 'coachmark', 'search', 'redirect', 'migration'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Thoughtfully eased the transition for returning users with subtle wayfinding cues.',
                improvementFeedback: 'Include a transition aid (like a coachmark or quick search) so existing users adapt smoothly.',
              },
              {
                id: 'ux-t2m-comms',
                label: 'Clear usage-driven rationale',
                keywords: ['54%', 'usage', 'cognitive', 'mental model', 'goal'],
                skill: 'Communication',
                strengthFeedback: 'Tied structural decisions directly to user goals and usage telemetry.',
                improvementFeedback: 'Explain how usage percentages and user workflows justify each tab.',
              },
            ],
          },
          hard: {
            difficulty: 'hard',
            title: 'Cross-Platform IA & Progressive Disclosure Spec',
            scenario:
              'Your student app runs on both mobile (thumb-zone bottom bar) and desktop (sidebar). You need to collapse 11 items into a unified IA without burying power features like Study Groups and Pomodoro.',
            instruction:
              'Design the responsive IA (mobile vs desktop), explain label naming choices, and outline a pre-launch validation benchmark.',
            artifact: {
              type: 'table',
              title: 'Navigation Telemetry & Constraints',
              headers: ['Feature Cluster', 'Weekly Share', 'Cross-Platform Need'],
              rows: [
                ['Today Tasks, Calendar, Pomodoro Timer', '54%', 'Needs 1-tap start on mobile'],
                ['Notes, Flashcards, Syllabus PDFs, Study Groups', '28%', 'Heavy reading/editing on desktop'],
                ['Grades, GPA Calculator', '11%', 'Periodic check-ins'],
                ['Profile, Notification Settings', '7%', 'Rarely accessed'],
              ],
            },
            hint: 'Mobile bottom bars work best with 4 destinations + persistent Focus/Quick action; desktop sidebars can expose sub-items directly without nested clicks.',
            sampleAnswer:
              'Unified Responsive IA:\n- Core Destinations (4): Today (Tasks + Calendar + 1-tap Focus Timer), Courses (Notes, Flashcards, Syllabi, Study Groups), Progress (Grades & GPA), and Utility Avatar (Profile & Settings).\n- Mobile vs Desktop Adaptation: Mobile uses a 4-tab bottom bar with a floating "Start Focus" pill inside Today; Desktop uses a collapsible sidebar showing Courses sub-sections directly so multi-document workflows stay 1 click away.\n- Labeling: Choose plain verbs/nouns ("Today", "Courses", "Progress") over vague brand jargon.\n- Validation Benchmark: Run a Tree Test (target >= 85% task completion, < 8s time-to-first-click) and monitor 14-day retention post-rollout.',
            criteria: [
              {
                id: 'ux-t2h-resp',
                label: 'Tailor mobile bottom-bar vs desktop sidebar',
                keywords: ['mobile', 'desktop', 'bottom', 'sidebar', 'responsive', 'thumb', '1-tap'],
                skill: 'Technical',
                strengthFeedback: 'Adapted the IA thoughtfully for mobile thumb ergonomics and desktop multitasking.',
                improvementFeedback: 'Contrast how the IA adapts between mobile bottom navigation and desktop sidebar.',
              },
              {
                id: 'ux-t2h-labels',
                label: 'Plain, unambiguous label choices & grouping',
                keywords: ['today', 'courses', 'progress', 'jargon', 'label', 'clear', 'settings'],
                skill: 'Communication',
                strengthFeedback: 'Prioritized crystal-clear, jargon-free labels grounded in student mental models.',
                improvementFeedback: 'Justify your label naming choices so terminology stays clear and intuitive.',
              },
              {
                id: 'ux-t2h-power',
                label: 'Keep Pomodoro & Study Groups easily reachable',
                keywords: ['pomodoro', 'timer', 'study group', 'quick', 'shortcut', 'disclosure'],
                skill: 'Creativity',
                strengthFeedback: 'Preserved fast access to high-value tools (Pomodoro, Study Groups) via smart progressive disclosure.',
                improvementFeedback: 'Show how Pomodoro and Study Groups stay easy to reach without cluttering top nav.',
              },
              {
                id: 'ux-t2h-bench',
                label: 'Quantitative IA benchmark (Tree Test / latency / retention)',
                keywords: ['tree test', '85%', 'benchmark', 'retention', 'time', 'metric', 'validate'],
                skill: 'Analysis',
                strengthFeedback: 'Set concrete quantitative pass/fail benchmarks before shipping the new navigation.',
                improvementFeedback: 'Define measurable validation benchmarks (e.g., Tree Test success rate >= 85%).',
              },
            ],
          },
        },
      },
      {
        slotIndex: 2,
        topic: 'Microcopy, Empty States & Edge Flows',
        variants: {
          easy: {
            difficulty: 'easy',
            title: 'Design a Helpful Empty State',
            scenario:
              'New users open the "Saved Trips" screen on a travel app and currently see a blank white box that says "No data found." Many bounce immediately.',
            instruction:
              'Write improved UI copy and layout elements for this empty state—covering headline, body text, primary CTA, and a fallback suggestion.',
            artifact: {
              type: 'quotes',
              title: 'Current Screen Audit',
              items: [
                {
                  source: 'Current Empty State',
                  text: '"No data found." (Plain gray text centered on empty screen, no button)',
                },
              ],
            },
            hint: 'Great empty states explain what goes here, why it helps, and give 1 clear action button ("Explore destinations") to break the dead end.',
            sampleAnswer:
              'Layout & Copy Proposal:\n- Visual: Warm minimal map/compass illustration.\n- Headline: "Your next trip starts here"\n- Body Copy: "Save stays, routes, and hidden spots as you browse so you can compare them in one place."\n- Primary CTA: "Explore trending trips" (links straight to curated discovery feed).\n- Secondary Helper: Quick 3-chip starter row ("Weekend escapes", "Beach towns", "City breaks") so users can jump in with one tap.',
            criteria: [
              {
                id: 'ux-t3e-copy',
                label: 'Encouraging, human headline & explanatory body copy',
                keywords: ['headline', 'body', 'copy', 'explain', 'save', 'compare', 'friendly'],
                skill: 'Creativity',
                strengthFeedback: 'Replaced robotic "No data found" text with warm, purposeful onboarding copy.',
                improvementFeedback: 'Write both a clear headline and 1-sentence body explaining the value of saving trips.',
              },
              {
                id: 'ux-t3e-cta',
                label: 'Clear primary CTA eliminating dead end',
                keywords: ['cta', 'button', 'explore', 'discover', 'action', 'browse', 'link'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Eliminated the dead end with an unmistakable primary action button.',
                improvementFeedback: 'Include a clear primary CTA button (e.g., "Explore trips") to move users forward.',
              },
              {
                id: 'ux-t3e-starter',
                label: 'Visual / starter suggestions for low-effort onboarding',
                keywords: ['illustration', 'icon', 'suggestion', 'template', 'starter', 'trending', 'sample'],
                skill: 'Communication',
                strengthFeedback: 'Lowered activation friction with curated starter suggestions right inside the empty state.',
                improvementFeedback: 'Add a lightweight visual or curated starter suggestions so new users are not stuck.',
              },
              {
                id: 'ux-t3e-hierarchy',
                label: 'Clean visual hierarchy',
                keywords: ['hierarchy', 'layout', 'secondary', 'spacing', 'visual'],
                skill: 'Analysis',
                strengthFeedback: 'Structured the empty state with balanced visual hierarchy.',
                improvementFeedback: 'Clarify the visual hierarchy between illustration, headline, copy, and CTA.',
              },
            ],
          },
          medium: {
            difficulty: 'medium',
            title: 'Design Empty, Search-Zero & Offline States',
            scenario:
              'A travel app shows the same generic "No data found" message across three very different scenarios: first-time empty Saved Trips, zero search results, and network offline.',
            instruction:
              'Design distinct UX copy and recovery actions for all three states so users never hit a dead end.',
            artifact: {
              type: 'table',
              title: 'Three Distinct Failure / Empty Scenarios',
              headers: ['State', 'User Context', 'Current Copy'],
              rows: [
                ['1. First-Time Empty', 'New user has 0 saved trips', '"No data found"'],
                ['2. Zero Search Results', 'Searched "Kyoto under $40"', '"No data found"'],
                ['3. Offline / Error', 'Subway connection dropped', '"No data found"'],
              ],
            },
            hint: 'Each state needs a different tone and recovery action: (1) inspire & explore, (2) relax filters / edit query, (3) retry + show cached saved trips if possible.',
            sampleAnswer:
              '1. First-Time Empty:\n- Copy: "Plan without the chaos — Save places you love as you browse to compare prices and build an itinerary."\n- Action: "Explore popular destinations" CTA.\n\n2. Zero Search Results:\n- Copy: "No stays matched \'Kyoto under $40\'. Try raising your budget cap or shifting dates by ±2 days."\n- Action: "Clear filters" button + "Show flexible dates" toggle.\n\n3. Offline / Network Error:\n- Copy: "You’re offline. Check your connection to load live prices."\n- Action: "Retry" button + show any previously cached saved trips locally so travelers are never stranded.',
            criteria: [
              {
                id: 'ux-t3m-first',
                label: 'First-time empty state with inspiration + CTA',
                keywords: ['first', 'empty', 'browse', 'explore', 'save', 'cta'],
                skill: 'Creativity',
                strengthFeedback: 'Turned the blank onboarding screen into an inviting launchpad.',
                improvementFeedback: 'Include welcoming copy and an exploration CTA for the first-time empty state.',
              },
              {
                id: 'ux-t3m-zero',
                label: 'Zero-results recovery (relax filters / query feedback)',
                keywords: ['search', 'filter', 'clear', 'budget', 'dates', 'query', 'relax', 'adjust'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Gave searchers concrete filter-relaxation actions instead of blaming them.',
                improvementFeedback: 'For zero search results, echo the query and offer a 1-click "Clear filters" action.',
              },
              {
                id: 'ux-t3m-offline',
                label: 'Offline state with Retry & cached access',
                keywords: ['offline', 'retry', 'connection', 'cache', 'saved', 'network'],
                skill: 'Technical',
                strengthFeedback: 'Designed a resilient offline state with Retry plus cached itinerary access.',
                improvementFeedback: 'Provide a clear Retry action and offline reassurance for the network error state.',
              },
              {
                id: 'ux-t3m-tone',
                label: 'Context-appropriate microcopy across all 3 states',
                keywords: ['tone', 'copy', 'microcopy', 'dead end', 'clear'],
                skill: 'Communication',
                strengthFeedback: 'Adjusted tone smoothly from inspiring (empty) to helpful (zero results) to calm (offline).',
                improvementFeedback: 'Ensure all three states use distinct, empathetic microcopy.',
              },
            ],
          },
          hard: {
            difficulty: 'hard',
            title: 'Design System Spec: Empty & Edge States',
            scenario:
              'Your design system lacks standardized patterns for empty, zero-result, and partial-failure states, causing inconsistent UX across 6 squads.',
            instruction:
              'Define a reusable component anatomy (slots, rules, accessibility) and apply it to First-Time Empty, Zero Search Results, and Offline Error states.',
            artifact: {
              type: 'table',
              title: 'Component Spec Requirements',
              headers: ['State', 'User Goal', 'System Constraint'],
              rows: [
                ['First-Time Empty', 'Understand feature & start', 'No fake sample cards that look saved'],
                ['Zero Search Results', 'Widen search without retyping', 'Preserve query string'],
                ['Offline / API Error', 'Recover & keep access', 'Must expose Retry + keyboard focus'],
              ],
            },
            hint: 'Define the reusable component slots (Icon, Headline, 1–2 line Body, Primary Action, Optional Secondary Action) and enforce ARIA live regions for async errors.',
            sampleAnswer:
              'Reusable <EmptyState /> Component Spec:\n- Anatomy: Optional 48px illustration/icon -> Concise Headline (<= 8 words) -> Explanatory Body (<= 2 lines) -> 1 Primary Action -> Optional Secondary Link.\n- Accessibility: Use role="status" for search zero-states and role="alert" for network errors; keep focusable Retry buttons.\n\nApplied States:\n1. First-Time Empty: "Save spots for your next trip" + body + "Explore destinations" CTA (visually distinct from saved cards).\n2. Zero Search Results: Preserve query ("No matches for \'Kyoto under $40\'") + "Reset filters" primary CTA + "Expand dates ±3 days" link.\n3. Offline Error: "Connection paused" + "Retry" button + read-only cached saved trips banner.',
            criteria: [
              {
                id: 'ux-t3h-system',
                label: 'Reusable component anatomy & constraints',
                keywords: ['component', 'anatomy', 'slot', 'headline', 'body', 'primary', 'secondary', 'reusable'],
                skill: 'Creativity',
                strengthFeedback: 'Created a clean, scalable component anatomy any squad can adopt consistently.',
                improvementFeedback: 'Define the reusable component anatomy (slots, copy limits, CTA rules).',
              },
              {
                id: 'ux-t3h-a11y',
                label: 'ARIA live roles & keyboard accessibility',
                keywords: ['aria', 'role', 'alert', 'status', 'keyboard', 'focus', 'screen reader'],
                skill: 'Technical',
                strengthFeedback: 'Baked ARIA roles (`status` vs `alert`) and keyboard focus directly into the system spec.',
                improvementFeedback: 'Specify ARIA announcement behavior (`role="status"` / `role="alert"`) and focus.',
              },
              {
                id: 'ux-t3h-states',
                label: 'All 3 applied states with query preservation & cache',
                keywords: ['preserve', 'reset', 'filter', 'offline', 'retry', 'cache', 'explore'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Handled all three scenarios cleanly, preserving user queries and offering offline resilience.',
                improvementFeedback: 'Apply the spec concretely to all 3 states (empty, zero-results preserving query, offline retry).',
              },
              {
                id: 'ux-t3h-clarity',
                label: 'Clear guardrails for cross-team adoption',
                keywords: ['rule', 'consistent', 'guardrail', 'limit', 'words', 'lines'],
                skill: 'Communication',
                strengthFeedback: 'Set practical word/line limits so teams maintain concise copy.',
                improvementFeedback: 'Include copy length rules or usage guidelines for product squads.',
              },
            ],
          },
        },
      },
    ],
  },
  {
    id: 'software-developer',
    title: 'Software Developer',
    oneLineDescription: 'Debug tricky logic, optimize sluggish code, and design resilient system architecture.',
    previewTag: 'Bug triage · Performance · API & concurrency design',
    iconName: 'Code2',
    skillWeights: {
      Technical: 1.4,
      'Problem-Solving': 1.25,
      Analysis: 1.1,
      Communication: 0.85,
      Creativity: 0.8,
    },
    tasks: [
      {
        slotIndex: 0,
        topic: 'Debugging & Edge Cases',
        variants: {
          easy: {
            difficulty: 'easy',
            title: 'Fix a Buggy Shopping Cart Total Function',
            scenario:
              'Customers reported wrong totals and a crash when applying promo codes on empty or discounted carts. QA isolated this helper function.',
            instruction:
              'Identify all bugs and edge cases in the code below, and explain how you would fix each one.',
            artifact: {
              type: 'code',
              title: 'calculateTotal.ts',
              language: 'typescript',
              code: `function calculateTotal(items, discountPercent) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price * items[i].qty;
  }
  const discount = total * (discountPercent / 100);
  return total - discount;
}`,
            },
            hint: 'Check the loop boundary (`i <= items.length`), what happens when `discountPercent` is missing or > 100, and floating-point rounding like `19.99 * 3`.',
            sampleAnswer:
              '1. Off-by-one loop bug: `i <= items.length` reads `items[items.length]` which is `undefined`, throwing a TypeError. Change to `i < items.length` (or use `.reduce()`).\n2. Unvalidated discountPercent: If `discountPercent` is undefined, NaN, negative, or > 100, the total becomes NaN or negative. Default to 0 and clamp between 0 and 100.\n3. Input validation: Guard against negative `price`/`qty` or null `items` array.\n4. Floating-point precision: JavaScript floats can produce `19.990000000000002`—compute in integer cents or round cleanly to 2 decimal places (`Math.round(final * 100) / 100`).',
            criteria: [
              {
                id: 'sd-t1e-obo',
                label: 'Catch the off-by-one loop (`i <= items.length`)',
                keywords: ['off-by-one', 'off by one', '<=', 'items.length', 'undefined', 'bounds', '< items.length', 'reduce'],
                skill: 'Technical',
                strengthFeedback: 'Spotted the classic `i <= items.length` out-of-bounds crash right away.',
                improvementFeedback: 'Look closely at the `for` loop condition (`i <= items.length` accesses undefined).',
              },
              {
                id: 'sd-t1e-discount',
                label: 'Validate/clamp `discountPercent` (0–100, undefined)',
                keywords: ['discount', 'clamp', '100', 'negative', 'undefined', 'nan', 'default'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Guarded against missing, negative, or >100% discounts that could invert totals.',
                improvementFeedback: 'Add validation/clamping for `discountPercent` (e.g., 0–100 and default 0).',
              },
              {
                id: 'sd-t1e-float',
                label: 'Handle currency floating-point precision / cents',
                keywords: ['float', 'precision', 'cent', 'round', 'decimal', 'tofixed', 'integer'],
                skill: 'Analysis',
                strengthFeedback: 'Caught floating-point currency rounding issues before finance reconciled pennies.',
                improvementFeedback: 'Mention handling JS floating-point precision (e.g., integer cents or rounding).',
              },
              {
                id: 'sd-t1e-types',
                label: 'Validate item fields / TypeScript types',
                keywords: ['type', 'typescript', 'price', 'qty', 'empty', 'array', 'guard'],
                skill: 'Technical',
                strengthFeedback: 'Recommended explicit TypeScript types and item-level guards.',
                improvementFeedback: 'Mention adding TypeScript parameter types and guarding invalid item prices/quantities.',
              },
            ],
          },
          medium: {
            difficulty: 'medium',
            title: 'Debug & Harden a Checkout Pricing Utility',
            scenario:
              'A production checkout endpoint intermittently throws 500 errors and once charged a customer -$4.20 when a 120% promo stacked.',
            instruction:
              'List every bug and security/edge-case flaw in this code, write a clean TypeScript fix (or describe the exact patch), and name 2 unit tests you would add.',
            artifact: {
              type: 'code',
              title: 'calculateTotal.ts',
              language: 'typescript',
              code: `export function calculateTotal(items, discountPercent) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price * items[i].qty;
  }
  const discount = total * (discountPercent / 100);
  return total - discount;
}`,
            },
            hint: 'Fix the off-by-one loop, validate `items` and `discountPercent` (0–100), calculate in integer cents to avoid float drift, and write unit tests for empty cart & 120% discount.',
            sampleAnswer:
              'Bugs & Flaws:\n1. Off-by-one crash: `i <= items.length` throws on `items[items.length].price`.\n2. Missing bounds on `discountPercent`: allows >100% (negative charge!) or negative/NaN discounts.\n3. Floating-point drift & invalid item quantities (e.g., negative `qty` from tampered payloads).\n\nFix:\nAdd strict TypeScript types, validate `qty >= 0` and `price >= 0`, clamp `discountPercent` to `[0, 100]`, loop `for (const item of items)` converting to integer cents (`Math.round(price * 100)`), apply discount, and return rounded dollars/cents.\n\nUnit Tests:\n- Empty cart `[]` returns `0` without throwing.\n- `discountPercent = 120` clamps cleanly to `0` (never negative) and `0.1 + 0.2` sums cleanly.',
            criteria: [
              {
                id: 'sd-t1m-obo',
                label: 'Fix `i <= items.length` off-by-one crash',
                keywords: ['off-by-one', '<=', 'items.length', 'undefined', 'for (const', 'reduce', '< items.length'],
                skill: 'Technical',
                strengthFeedback: 'Eliminated the 500 crash by fixing the off-by-one array access.',
                improvementFeedback: 'Catch and fix the `i <= items.length` out-of-bounds bug.',
              },
              {
                id: 'sd-t1m-sec',
                label: 'Prevent negative totals / tampered qty & discount',
                keywords: ['clamp', '100', 'negative', 'qty', 'tamper', 'validate', 'throw', 'max(0'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Closed the negative-charge loophole by validating both `discountPercent` and `qty`/`price`.',
                improvementFeedback: 'Validate `discountPercent` (0–100) and guard against negative prices/quantities.',
              },
              {
                id: 'sd-t1m-cents',
                label: 'Integer cents / exact currency rounding',
                keywords: ['cent', 'integer', 'float', 'round', 'precision', 'decimal'],
                skill: 'Analysis',
                strengthFeedback: 'Switched currency math to integer cents to prevent floating-point rounding bugs.',
                improvementFeedback: 'Address floating-point currency math using integer cents or exact rounding.',
              },
              {
                id: 'sd-t1m-tests',
                label: 'Specific unit test cases',
                keywords: ['test', 'unit', 'empty', '120', 'edge case', 'assert', 'expect'],
                skill: 'Communication',
                strengthFeedback: 'Defined concrete regression tests covering empty carts and out-of-range discounts.',
                improvementFeedback: 'Include 2 specific unit test cases (e.g., empty cart, >100% discount).',
              },
            ],
          },
          hard: {
            difficulty: 'hard',
            title: 'Refactor & Test a Financial Checkout Helper',
            scenario:
              'During a code review, you spot an untyped checkout pricing function that caused 500 errors, negative totals, and penny discrepancies in Stripe reconciliation.',
            instruction:
              'Identify all runtime, financial, and security flaws; describe an integer-cents TypeScript implementation; and specify a comprehensive test matrix.',
            artifact: {
              type: 'code',
              title: 'calculateTotal.ts',
              language: 'typescript',
              code: `export function calculateTotal(items, discountPercent) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price * items[i].qty;
  }
  const discount = total * (discountPercent / 100);
  return total - discount;
}`,
            },
            hint: 'Mention never trusting client-supplied prices in backend checkout (re-fetch catalog price on server!), integer cents, strict validation, and edge-case tests.',
            sampleAnswer:
              'Flaws Identified:\n1. Runtime Crash: `i <= items.length` dereferences `undefined`.\n2. Security / Integrity: Trusting client-supplied `price`, allowing negative `qty`, or `discountPercent > 100` / `< 0`.\n3. Financial Accuracy: Binary float arithmetic causes penny drift against Stripe.\n\nRefactored Design:\n- Type `items: ReadonlyArray<{ priceCents: number; qty: number }>` (sourced from server catalog, never raw client price).\n- Validate `Number.isInteger(item.qty) && item.qty >= 0` and `priceCents >= 0`; throw explicit `ValidationError` on invalid inputs.\n- Clamp or reject `discountPercent` outside `[0, 100]`, sum integer cents, and compute `Math.round(subtotalCents * (1 - discountPercent / 100))`.\n\nTest Matrix: empty array, single/multi-item float-prone values ($19.99 x 3), invalid negative qty (throws), discount at 0/100/120% boundaries, and NaN/Infinity inputs.',
            criteria: [
              {
                id: 'sd-t1h-bugs',
                label: 'Catch off-by-one loop + NaN/bounds validation',
                keywords: ['<=', 'off-by-one', 'undefined', 'nan', 'integer', 'validate', 'throw'],
                skill: 'Technical',
                strengthFeedback: 'Caught the off-by-one bug and enforced strict runtime validation on numbers.',
                improvementFeedback: 'Catch `i <= items.length` and enforce integer/finite validation.',
              },
              {
                id: 'sd-t1h-security',
                label: 'Never trust client prices / guard negative qty & >100% discount',
                keywords: ['client', 'server', 'catalog', 'tamper', 'negative', '100', 'security'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Thought like a senior engineer: flagged server-side price lookup and negative-qty tampering.',
                improvementFeedback: 'Flag trusting client prices and guarding against negative qty or >100% discounts.',
              },
              {
                id: 'sd-t1h-cents',
                label: 'Integer-cent arithmetic for Stripe parity',
                keywords: ['cent', 'integer', 'math.round', 'float', 'stripe', 'penny'],
                skill: 'Analysis',
                strengthFeedback: 'Used integer-cent arithmetic so internal totals reconcile cleanly with payment gateways.',
                improvementFeedback: 'Use integer cents (`priceCents`) and explicit rounding to eliminate float drift.',
              },
              {
                id: 'sd-t1h-tests',
                label: 'Boundary & failure test matrix',
                keywords: ['test', 'boundary', 'empty', 'throw', 'matrix', '19.99', '120'],
                skill: 'Communication',
                strengthFeedback: 'Specified a thorough boundary test matrix including error assertions.',
                improvementFeedback: 'Include boundary tests (0%, 100%, >100%, negative qty, floating-point cases).',
              },
            ],
          },
        },
      },
      {
        slotIndex: 1,
        topic: 'Performance & Query Optimization',
        variants: {
          easy: {
            difficulty: 'easy',
            title: 'Speed Up a Slow Dashboard Endpoint',
            scenario:
              'The `/api/team-summary` endpoint takes 4.8 seconds to load when a workspace has 200 projects. Users see a loading spinner forever.',
            instruction:
              'Diagnose why the handler below is slow and explain how you would speed it up.',
            artifact: {
              type: 'code',
              title: 'teamSummaryHandler.ts',
              language: 'typescript',
              code: `async function getTeamSummary(teamId: string) {
  const projects = await db.query('SELECT * FROM projects WHERE team_id = $1', [teamId]);
  for (const project of projects) {
    const tasks = await db.query('SELECT * FROM tasks WHERE project_id = $1', [project.id]);
    project.openCount = tasks.filter(t => t.status === 'open').length;
  }
  return projects;
}`,
            },
            hint: 'Look at the `await db.query(...)` inside the `for` loop! With 200 projects, it runs 201 separate database round-trips (the N+1 problem), and fetches all columns just to count open tasks.',
            sampleAnswer:
              '1. N+1 Query Problem: Running a separate `SELECT * FROM tasks` inside the `for` loop triggers 201 sequential database queries for 200 projects.\n2. Over-fetching in JS: Fetching every task row and filtering `.filter(t => t.status === "open")` in Node wastes memory and network bandwidth when SQL can count directly.\n3. Fix: Combine into a single SQL query using `LEFT JOIN` + `COUNT` + `GROUP BY` (or `WHERE project_id = ANY($1)`), and ensure indexes exist on `projects(team_id)` and `tasks(project_id, status)`.',
            criteria: [
              {
                id: 'sd-t2e-nplus1',
                label: 'Identify the N+1 sequential query problem',
                keywords: ['n+1', 'n + 1', 'loop', '201', 'sequential', 'round-trip', 'multiple queries'],
                skill: 'Analysis',
                strengthFeedback: 'Diagnosed the N+1 sequential query bottleneck inside the `for` loop immediately.',
                improvementFeedback: 'Call out the N+1 query pattern caused by querying inside the `for` loop.',
              },
              {
                id: 'sd-t2e-sql',
                label: 'Replace with a single JOIN / GROUP BY / COUNT query',
                keywords: ['join', 'group by', 'count', 'single query', 'any(', 'in (', 'aggregate'],
                skill: 'Technical',
                strengthFeedback: 'Moved counting into SQL via JOIN/GROUP BY so the DB returns only the summary counts.',
                improvementFeedback: 'Replace the loop with a single SQL JOIN + COUNT/GROUP BY (or batch `IN` query).',
              },
              {
                id: 'sd-t2e-overfetch',
                label: 'Stop fetching `SELECT *` rows into JS memory',
                keywords: ['select *', 'column', 'memory', 'bandwidth', 'filter', 'over-fetch'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Eliminated wasteful `SELECT *` row transfers when only an integer count is needed.',
                improvementFeedback: 'Note that `SELECT *` + JS `.filter()` wastes memory compared to counting in SQL.',
              },
              {
                id: 'sd-t2e-index',
                label: 'Add database indexes on foreign/filter keys',
                keywords: ['index', 'team_id', 'project_id', 'status', 'btree'],
                skill: 'Technical',
                strengthFeedback: 'Recommended composite/foreign-key indexes to keep the single query sub-10ms.',
                improvementFeedback: 'Recommend adding indexes on `projects(team_id)` and `tasks(project_id, status)`.',
              },
            ],
          },
          medium: {
            difficulty: 'medium',
            title: 'Eliminate an N+1 Bottleneck & Scale Safely',
            scenario:
              'Your `/api/team-summary` endpoint hits 4.8s p95 latency for large teams (200+ projects, 50k tasks), exhausting the Postgres connection pool during morning standups.',
            instruction:
              'Explain the bottlenecks in the code, write the optimized SQL query or pattern, and suggest 2 resilience measures as data grows 10x.',
            artifact: {
              type: 'code',
              title: 'teamSummaryHandler.ts',
              language: 'typescript',
              code: `async function getTeamSummary(teamId: string) {
  const projects = await db.query('SELECT * FROM projects WHERE team_id = $1', [teamId]);
  for (const project of projects) {
    const tasks = await db.query('SELECT * FROM tasks WHERE project_id = $1', [project.id]);
    project.openCount = tasks.filter(t => t.status === 'open').length;
  }
  return projects;
}`,
            },
            hint: 'Fix the N+1 + `SELECT *` with a single `LEFT JOIN ... COUNT(*) FILTER (WHERE t.status = \'open\') GROUP BY p.id`, add indexes, and consider pagination + short-lived caching.',
            sampleAnswer:
              'Root Causes:\n1. N+1 sequential queries inside the loop saturate DB round-trips and hold connections open.\n2. `SELECT *` pulls full task payloads into Node only to compute `.length`.\n\nOptimized SQL:\n`SELECT p.id, p.name, COUNT(t.id) FILTER (WHERE t.status = \'open\') AS open_count FROM projects p LEFT JOIN tasks t ON t.project_id = p.id WHERE p.team_id = $1 GROUP BY p.id;`\nIndex `projects(team_id)` and `tasks(project_id, status)`.\n\n10x Scaling Measures:\n1. Add cursor/limit pagination on projects so teams with 2,000+ projects never return unbounded JSON.\n2. Cache team summary briefly (e.g., 30s Redis TTL invalidated on task mutation) or use a materialized summary counter.',
            criteria: [
              {
                id: 'sd-t2m-diag',
                label: 'Diagnose N+1 + SELECT * + connection pool exhaustion',
                keywords: ['n+1', 'n + 1', 'select *', 'pool', 'sequential', 'memory', 'loop'],
                skill: 'Analysis',
                strengthFeedback: 'Connected the N+1 loop and `SELECT *` over-fetching directly to pool exhaustion.',
                improvementFeedback: 'Identify both the N+1 sequential loop and `SELECT *` memory/network waste.',
              },
              {
                id: 'sd-t2m-sql',
                label: 'Single aggregated SQL query (`LEFT JOIN` + `COUNT` + `GROUP BY`)',
                keywords: ['left join', 'join', 'count', 'group by', 'filter'],
                skill: 'Technical',
                strengthFeedback: 'Wrote a clean single-query aggregation using `LEFT JOIN` so zero-task projects still appear.',
                improvementFeedback: 'Provide a single `LEFT JOIN` + `COUNT` + `GROUP BY` query (handling 0-task projects).',
              },
              {
                id: 'sd-t2m-index',
                label: 'Targeted indexes on join & filter columns',
                keywords: ['index', 'team_id', 'project_id', 'status'],
                skill: 'Technical',
                strengthFeedback: 'Specified exact indexes needed on `team_id` and `(project_id, status)`.',
                improvementFeedback: 'Specify database indexes on `projects(team_id)` and `tasks(project_id, status)`.',
              },
              {
                id: 'sd-t2m-scale',
                label: 'Pagination & caching/invalidation for 10x scale',
                keywords: ['pagination', 'limit', 'cursor', 'cache', 'redis', 'ttl', 'invalidate'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Planned ahead for 10x growth with pagination and cache invalidation.',
                improvementFeedback: 'Include pagination and short-TTL caching (with invalidation) for 10x scale.',
              },
            ],
          },
          hard: {
            difficulty: 'hard',
            title: 'High-Scale Query & Read-Path Architecture',
            scenario:
              'Enterprise customers have 2,000 projects and 500k tasks per team. Morning standup traffic causes `/api/team-summary` to time out at 10s and triggers cascading DB CPU spikes.',
            instruction:
              'Diagnose the current handler, provide an optimal SQL + indexing fix, and design a multi-layer read architecture (pagination, caching/pre-aggregation, observability) that keeps p99 under 50ms.',
            artifact: {
              type: 'code',
              title: 'teamSummaryHandler.ts',
              language: 'typescript',
              code: `async function getTeamSummary(teamId: string) {
  const projects = await db.query('SELECT * FROM projects WHERE team_id = $1', [teamId]);
  for (const project of projects) {
    const tasks = await db.query('SELECT * FROM tasks WHERE project_id = $1', [project.id]);
    project.openCount = tasks.filter(t => t.status === 'open').length;
  }
  return projects;
}`,
            },
            hint: 'Combine SQL aggregation + keyset pagination + partial index (`WHERE status = \'open\'`) + either Redis read-through cache or transactional `open_task_count` counter column.',
            sampleAnswer:
              'Diagnosis: N+1 sequential DB calls + `SELECT *` unbounded payload + zero pagination cause O(N) round-trips and DB CPU saturation.\n\nImmediate Fix:\n- Paginate projects with keyset pagination (`LIMIT 50`) and select explicit columns.\n- Query counts in one round-trip with `LEFT JOIN` or lateral/batched aggregation (`WHERE project_id = ANY($1) AND status = \'open\' GROUP BY project_id`).\n- Add a partial index: `CREATE INDEX idx_tasks_open_proj ON tasks(project_id) WHERE status = \'open\'` plus `projects(team_id, id)`.\n\n<50ms Read Architecture:\n- Maintain a denormalized `open_task_count` column on `projects` updated atomically on task state transitions, or cache page results in Redis with event-driven invalidation and single-flight request coalescing.\n- Verify with `EXPLAIN ANALYZE` and track p95/p99 query latency.',
            criteria: [
              {
                id: 'sd-t2h-diag',
                label: 'Diagnose N+1, SELECT *, and unbounded result size',
                keywords: ['n+1', 'select *', 'unbounded', 'round-trip', 'cpu'],
                skill: 'Analysis',
                strengthFeedback: 'Identified all three root multipliers: N+1 round-trips, `SELECT *`, and unbounded payloads.',
                improvementFeedback: 'Identify N+1 queries, `SELECT *` over-fetching, and lack of pagination.',
              },
              {
                id: 'sd-t2h-partial',
                label: 'Batched/joined SQL + partial index + keyset pagination',
                keywords: ['partial index', 'index', 'keyset', 'cursor', 'pagination', 'limit', 'join', 'any('],
                skill: 'Technical',
                strengthFeedback: 'Used a partial index on open tasks plus keyset pagination for predictable O(1) page latency.',
                improvementFeedback: 'Include keyset pagination and a targeted/partial index on open tasks.',
              },
              {
                id: 'sd-t2h-arch',
                label: 'Pre-aggregation / counter column or coalesced cache',
                keywords: ['denormalized', 'counter', 'cache', 'redis', 'invalidat', 'coalesc', 'trigger'],
                skill: 'Creativity',
                strengthFeedback: 'Proposed maintaining an atomic counter or coalesced cache to hit sub-50ms p99 reads.',
                improvementFeedback: 'Propose pre-aggregated counters or cache invalidation to keep p99 under 50ms.',
              },
              {
                id: 'sd-t2h-obs',
                label: 'Verify with EXPLAIN ANALYZE & p99 telemetry',
                keywords: ['explain', 'analyze', 'p99', 'p95', 'latency', 'monitor'],
                skill: 'Communication',
                strengthFeedback: 'Closed the loop with `EXPLAIN ANALYZE` verification and latency SLO tracking.',
                improvementFeedback: 'Mention verifying query plans with `EXPLAIN ANALYZE` and tracking p95/p99 latency.',
              },
            ],
          },
        },
      },
      {
        slotIndex: 2,
        topic: 'System Design & Reliability',
        variants: {
          easy: {
            difficulty: 'easy',
            title: 'Prevent Double Charges in a Payment Webhook',
            scenario:
              'Your app processes payment confirmations from Stripe via a webhook endpoint. Occasionally Stripe retries the same webhook twice, and users get credited twice!',
            instruction:
              'Explain how you would redesign this webhook handler so retries never create duplicate credits or charges.',
            artifact: {
              type: 'code',
              title: 'paymentWebhook.ts',
              language: 'typescript',
              code: `app.post('/webhooks/stripe', async (req, res) => {
  const event = req.body;
  if (event.type === 'checkout.session.completed') {
    await db.credits.increment(event.data.userId, 100);
  }
  res.status(200).send('ok');
});`,
            },
            hint: 'Think about (1) verifying the Stripe signature so nobody fakes the POST request, and (2) storing `event.id` in a unique database column (idempotency) inside a transaction.',
            sampleAnswer:
              '1. Verify Webhook Signature: Use `stripe.webhooks.constructEvent` with the raw body and signing secret so spoofed requests are rejected with 400.\n2. Idempotency Key: Record `event.id` in a `processed_webhooks` table with a UNIQUE constraint.\n3. Atomic DB Transaction: Inside one transaction, attempt to insert `event.id` and increment user credits—if `event.id` already exists (unique conflict), skip incrementing and return 200 OK so Stripe stops retrying.\n4. Return 500 on transient DB errors so Stripe safely retries later.',
            criteria: [
              {
                id: 'sd-t3e-idemp',
                label: 'Idempotency via unique `event.id` storage',
                keywords: ['idempoten', 'event.id', 'unique', 'dedup', 'processed', 'duplicate'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Solved duplicate retries cleanly using an idempotency check keyed on `event.id`.',
                improvementFeedback: 'Store `event.id` with a UNIQUE constraint to make webhook handling idempotent.',
              },
              {
                id: 'sd-t3e-tx',
                label: 'Wrap check + credit increment in a DB transaction',
                keywords: ['transaction', 'atomic', 'race', 'commit', 'rollback'],
                skill: 'Technical',
                strengthFeedback: 'Used an atomic database transaction to eliminate race conditions on concurrent retries.',
                improvementFeedback: 'Wrap the event-log insert and credit increment inside a single database transaction.',
              },
              {
                id: 'sd-t3e-sig',
                label: 'Verify webhook signature',
                keywords: ['signature', 'verify', 'secret', 'constructevent', 'spoof', 'auth', '400'],
                skill: 'Technical',
                strengthFeedback: 'Caught the unverified `req.body` security hole by enforcing Stripe signature verification.',
                improvementFeedback: 'Verify the webhook cryptographic signature before trusting `req.body`.',
              },
              {
                id: 'sd-t3e-status',
                label: 'Return proper HTTP status codes (200 on dup, 500 on error)',
                keywords: ['200', '500', 'retry', 'status', 'skip'],
                skill: 'Analysis',
                strengthFeedback: 'Returned 200 on already-processed events and 500 on transient failures for clean retry behavior.',
                improvementFeedback: 'Clarify HTTP status behavior: 200 on duplicate events, 5xx on transient errors.',
              },
            ],
          },
          medium: {
            difficulty: 'medium',
            title: 'Architect an Idempotent, Secure Webhook Pipeline',
            scenario:
              'Your billing webhook handler receives 500 events/sec during flash sales. Concurrent retries sometimes double-credit users, slow handlers time out, and security flagged unverified payloads.',
            instruction:
              'Redesign the webhook architecture to guarantee signature security, zero double-credits under concurrency, and fast 200 responses.',
            artifact: {
              type: 'code',
              title: 'paymentWebhook.ts',
              language: 'typescript',
              code: `app.post('/webhooks/stripe', async (req, res) => {
  const event = req.body;
  if (event.type === 'checkout.session.completed') {
    await db.credits.increment(event.data.userId, 100);
  }
  res.status(200).send('ok');
});`,
            },
            hint: 'Acknowledge fast by verifying signature -> enqueueing or running an atomic DB `INSERT ... ON CONFLICT DO NOTHING` inside a transaction, plus a dead-letter queue for failures.',
            sampleAnswer:
              '1. Security: Verify Stripe signature against raw request bytes before parsing.\n2. Concurrency-Safe Idempotency: Do NOT do a separate "check then insert" (race condition). Use a single atomic transaction: `INSERT INTO webhook_events (id) VALUES ($1) ON CONFLICT DO NOTHING RETURNING id`; only increment credits if a row was inserted.\n3. Decouple Heavy Work: During 500 req/s spikes, verify + persist/enqueue the event to a durable queue immediately and return 200 OK fast so Stripe does not time out.\n4. Failure Handling: Configure retries with exponential backoff and a dead-letter queue (DLQ) for failed jobs.',
            criteria: [
              {
                id: 'sd-t3m-sig',
                label: 'Signature verification on raw body',
                keywords: ['signature', 'raw', 'verify', 'secret', 'constructevent'],
                skill: 'Technical',
                strengthFeedback: 'Enforced cryptographic signature verification on raw bytes before processing.',
                improvementFeedback: 'Verify the Stripe webhook signature using raw request bytes.',
              },
              {
                id: 'sd-t3m-atomic',
                label: 'Atomic idempotency (`ON CONFLICT DO NOTHING` / transaction)',
                keywords: ['on conflict', 'unique', 'transaction', 'atomic', 'race', 'idempoten'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Avoided check-then-act races with an atomic unique insert inside a transaction.',
                improvementFeedback: 'Use an atomic DB insert (`ON CONFLICT DO NOTHING` + transaction) to prevent race conditions.',
              },
              {
                id: 'sd-t3m-queue',
                label: 'Async queue decoupling for fast 200 ACK under load',
                keywords: ['queue', 'async', 'worker', 'timeout', 'ack', '200', 'decouple'],
                skill: 'Creativity',
                strengthFeedback: 'Decoupled heavy processing via an async queue so webhooks respond well inside timeout limits.',
                improvementFeedback: 'Enqueue work asynchronously after verification to avoid webhook timeouts at 500 req/s.',
              },
              {
                id: 'sd-t3m-dlq',
                label: 'Backoff retries & Dead-Letter Queue',
                keywords: ['dlq', 'dead-letter', 'dead letter', 'backoff', 'alert', 'monitor'],
                skill: 'Analysis',
                strengthFeedback: 'Added exponential backoff and a DLQ so poison events never silently drop revenue.',
                improvementFeedback: 'Include retry backoff and a dead-letter queue (DLQ) for unprocessable events.',
              },
            ],
          },
          hard: {
            difficulty: 'hard',
            title: 'Design an Auditable Financial Ledger & Webhook System',
            scenario:
              'Finance needs a 100% auditable ledger—not just a mutable counter—and Engineering needs zero double-credits even during network partitions, out-of-order webhooks, and 500 req/s bursts.',
            instruction:
              'Architect the end-to-end solution: signature verification, append-only ledger schema, atomic idempotency, out-of-order handling, and async queue/DLQ observability.',
            artifact: {
              type: 'code',
              title: 'paymentWebhook.ts',
              language: 'typescript',
              code: `app.post('/webhooks/stripe', async (req, res) => {
  const event = req.body;
  if (event.type === 'checkout.session.completed') {
    await db.credits.increment(event.data.userId, 100);
  }
  res.status(200).send('ok');
});`,
            },
            hint: 'Think double-entry/append-only `credit_ledger` table with `UNIQUE(source_event_id)` instead of mutable `increment()`, handling out-of-order refunds/charges via event timestamps/state machine.',
            sampleAnswer:
              '1. Edge Verification: Validate Stripe signature on raw body, reject invalid with 400.\n2. Fast Ingestion Queue: Persist raw event or push to a durable queue (SQS/Kafka) and return 200 OK within <100ms.\n3. Append-Only Ledger + Idempotency: Replace mutable `credits.increment` with an immutable `credit_ledger(id, user_id, delta, source_event_id UNIQUE)` table. In one DB transaction, insert the ledger row (`ON CONFLICT (source_event_id) DO NOTHING`) and update cached balance.\n4. Out-of-Order & Refunds: Model order/subscription state transitions with `event.created` ordering or a state machine so late-arriving events cannot overwrite newer states.\n5. Observability: Route failed workers to a DLQ with alerting and run nightly Stripe-vs-ledger reconciliation.',
            criteria: [
              {
                id: 'sd-t3h-ledger',
                label: 'Append-only ledger with unique `source_event_id`',
                keywords: ['ledger', 'append', 'immutable', 'unique', 'on conflict', 'transaction'],
                skill: 'Technical',
                strengthFeedback: 'Replaced brittle mutable increments with an immutable, idempotent ledger table.',
                improvementFeedback: 'Replace mutable increments with an append-only ledger enforcing `UNIQUE(source_event_id)`.',
              },
              {
                id: 'sd-t3h-order',
                label: 'Handle out-of-order events / state machine',
                keywords: ['out-of-order', 'out of order', 'state machine', 'timestamp', 'created', 'refund'],
                skill: 'Problem-Solving',
                strengthFeedback: 'Accounted for out-of-order webhook delivery using timestamps or state-machine guards.',
                improvementFeedback: 'Address out-of-order events (e.g., refund arriving before settlement) via state transitions.',
              },
              {
                id: 'sd-t3h-queue',
                label: 'Signature check + async queue + DLQ',
                keywords: ['signature', 'raw', 'queue', 'dlq', 'dead-letter', '200'],
                skill: 'Creativity',
                strengthFeedback: 'Designed a resilient ingestion path combining signature checks, async queuing, and a DLQ.',
                improvementFeedback: 'Include raw-body signature verification, async queuing, and a DLQ.',
              },
              {
                id: 'sd-t3h-reconcile',
                label: 'Nightly reconciliation & monitoring',
                keywords: ['reconcil', 'audit', 'alert', 'monitor', 'stripe'],
                skill: 'Communication',
                strengthFeedback: 'Completed the financial system with automated Stripe-to-ledger reconciliation.',
                improvementFeedback: 'Add periodic reconciliation against Stripe API records to guarantee audit parity.',
              },
            ],
          },
        },
      },
    ],
  },
];

export const CAREERS_BY_ID: Record<string, CareerTrack> = Object.fromEntries(
  CAREERS.map((career) => [career.id, career])
);
