# ADHD Catalog — Suspected Problems Audit

**Source audited:** `catalog.json`  
**Baseline:** 9 categories, 100 entries, 100 unique symptom IDs; no exact name/description duplicates or repeated IDs.  
**Scope:** Editorial, semantic, and structural audit of the provided catalog. Not a diagnostic validation of Reddit comments.  
**Key:** **Merge candidate** = strong semantic duplication; **Clarify** = related but potentially independently useful; **Reclassify** = category or content-type problem.

> The source thread collects people's reports of experiences associated with ADHD. Association, personal attribution, correlation and recognized ADHD diagnostic criteria are not interchangeable. Retaining a compelling lived experience does not require classifying it as a clinical symptom.

## A. Suspected duplicate entries and near-duplicates

| Issue | IDs / names | Severity | Problem | Suggested review action |
|---|---|---|---|---|
| D01 | `symptom-001` **Task Paralysis** ↔ `symptom-002` **Task Initiation Difficulty** | **Merge candidate** | Both descriptions say wanting/intending to act but finding it hard to start. | Merge into one item, potentially keep “task paralysis” as an alternative user-facing term. |
| D02 | `symptom-010` **Intention–Action Gap** ↔ `symptom-002` / `symptom-003` **Procrastination** | **Clarify** | The description of 010 is another example of intentions not becoming action, rather than a clearly new ability. | Either merge, or redefine 010 around *losing commitment/continuity across days* rather than generic non-starting. |
| D03 | `symptom-005` **Executive Dysfunction** ↔ `symptom-002`, `004`, `006`, `014`, and `095` | **High structural overlap** | 005 names the overarching domain that the other entries instantiate; rating both can count the same difficulty twice. | Use as an explanatory heading/parent cluster, not a separate rated symptom (unless explicitly measuring a global self-appraisal). |
| D04 | `symptom-016` **Hyperfocus** ↔ `symptom-094` **Difficulty Stopping an Activity** ↔ `symptom-093` **Ignoring Bodily Signals** | **Clarify** | These may be the same absorbed episode, framed as attention, switching, and ignoring needs. | Preserve only if focus absorption, disengagement, and bodily awareness are deliberately separate dimensions. Add distinguishing examples. |
| D05 | `symptom-016` **Hyperfocus** ↔ `symptom-017` **Hyperfixation** ↔ `symptom-018` **Interest-Based Attention** | **Clarify; do not automatically merge** | Three overlapping terms for intense interest-driven engagement. But they can describe a state, a sustained topic preoccupation, and attention depending on interest, respectively. | Rewrite descriptions to make *state vs topic vs attentional variability* explicit. |
| D06 | `symptom-019` **Chronic Boredom** ↔ `symptom-020` **Stimulation Seeking** ↔ `symptom-021` **Understimulation** | **Clarify** | Low stimulation, its discomfort, and seeking more stimulation can be different stages of the same pattern. | Separate internal feeling from behavior; consider whether all three ratings are informative. |
| D07 | `symptom-023` **Distractibility** ↔ `symptom-024` **Mind Wandering** | **Clarify** | Involuntary shifts in attention overlap. | Distinguish *external interruptions* from *internally generated drifting*, if both are retained. |
| D08 | `symptom-027` **Mental Restlessness** ↔ `symptom-028` **Racing Thoughts** | **Merge candidate** | “Mind never stops” and “rapid stream of thoughts” would often be rated identically. | Merge, or specify ongoing mental activity versus unusually accelerated thought flow. |
| D09 | `symptom-037` **Out of Sight, Out of Mind** ↔ `symptom-042` **Habituation to Reminders** | **Clarify** | Both involve something failing to remain salient enough to prompt an action. | Keep distinction: *not visually present* vs *visually present but habituated to*. |
| D10 | `symptom-038` **Working Memory Difficulties** ↔ `symptom-040` **Forgetting Intentions** | **Clarify; generally keep** | Users may perceive both as forgetfulness, but the former concerns information held briefly; the latter concerns remembering a future intention. | Clarify 040 as *prospective memory* and provide examples. |
| D11 | `symptom-041` **Losing Track of Relationships** ↔ `symptom-057` **Difficulty Maintaining Friendships** | **Merge candidate** | Both descriptions center on failing to notice time passing and failing to reconnect with people. | Merge, or make 041 about *elapsed-time awareness* and 057 about *maintaining contact despite remembering*. |
| D12 | `symptom-043` **Emotional Dysregulation** ↔ `symptom-045` **Emotional Overwhelm** ↔ `symptom-046` **Emotional Meltdowns** | **High structural overlap** | 043 is a parent concept; 045 and 046 describe escalating versions or manifestations of it. | Make 043 a section label/parent, or give 045 and 046 sharply distinct thresholds and frequencies. |
| D13 | `symptom-044` **Rejection Sensitivity / RSD** ↔ `symptom-056` **Defensiveness** ↔ `symptom-055` **Overexplaining** | **Clarify** | Defensiveness and overexplaining may be responses to perceived criticism, already partly covered by rejection sensitivity. | Keep internal feeling separate from observable response, if that matters to the self-profile. |
| D14 | `symptom-061` **Interrupting Others** ↔ `symptom-062` **Finishing Others' Sentences** | **Merge candidate** | 062 is a particularly recognizable subtype of interrupting people before they finish. | Combine into “Interrupting or finishing others’ sentences,” or keep as an example beneath 061. |
| D15 | `symptom-061` / `062` ↔ `symptom-063` **Impulsive Speech** ↔ `symptom-067` **Impulsivity** | **High structural overlap** | General impulsivity, impulsive speaking, and interrupting form a parent-to-child chain. | Decide whether to rate broad domains *or* narrow manifestations; avoid treating them as three independent characteristics. |
| D16 | `symptom-067` **Impulsivity** ↔ `symptom-068` **Risk Seeking** | **Clarify** | Risky decisions may arise from impulsivity, but deliberate thrill-seeking is different from acting without thinking. | Rewrite 068 around deliberate appetite for risk/novelty; avoid implying all impulsivity is risk seeking. |
| D17 | `symptom-017` **Hyperfixation** ↔ `symptom-072` **Food Fixation** | **Clarify** | 072 is a domain-specific instance of temporary fixation. | Either keep as a concrete manifestation with a subtype tag, or merge into 017 with a food example. |
| D18 | `symptom-078` **Difficulty Falling Asleep** ↔ `symptom-079` **Sleep Dysregulation** | **Clarify** | 079 is broad and can subsume sleep onset problems, although its current description emphasizes irregular timing/night waking. | Rename 079 to “Irregular Sleep Timing / Night Waking”; keep 078 specifically about sleep onset. |
| D19 | `symptom-053` **Emotional Exhaustion** ↔ `symptom-081` **Chronic Fatigue** ↔ `symptom-082` **Mental Fatigue** | **Clarify** | Three descriptions can produce indistinguishable “I’m exhausted” answers despite different proposed sources. | Keep only with explicit emotional, sustained-attention, and pervasive-fatigue distinctions. |
| D20 | `symptom-022` **Overstimulation** ↔ `symptom-085` **Sensory Sensitivity** ↔ `symptom-059` **Social Overwhelm** | **Clarify** | Environmental inputs and social contact can produce one overload experience; 085 may describe sensitivity, 022 the resultant state. | Specify *sensitivity to input*, *acute overload*, and *social interaction fatigue*. |
| D21 | `symptom-091` **Physical Restlessness** ↔ `symptom-092` **Fidgeting** | **Merge candidate** | Fidgeting is a specific and common expression of bodily restlessness. | Merge or use fidgeting as a concrete example under restlessness. |
| D22 | `symptom-088` **Hypermobility** ↔ `symptom-100` **Co-occurring Physical Conditions** | **High structural overlap** | 100 includes connective tissue problems, a broad class that includes some hypermobility-related conditions. | Move to a separate associated-conditions reference section; avoid rating both as symptoms. |
| D23 | `symptom-012` **Need for Purpose** ↔ `symptom-013` **Resistance to Prescribed Methods** ↔ `symptom-064` **Difficulty With Authority** ↔ `symptom-065` **Social Misunderstandings** | **Clarify** | These can describe the same episode: seeking explanations, challenging instructions, then being interpreted as defiant. | Distinguish *need for explanation*, *preference for autonomy*, *interpersonal conflict*, and *others’ interpretations*. |
| D24 | `symptom-045` **Emotional Overwhelm** ↔ `symptom-098` **Difficulty Adapting to Changes** | **Clarify** | 098's description is simply “unexpected changes can cause overwhelm”; this may be a trigger for 045, not a separate difficulty. | Rewrite 098 around transition, flexibility, or change management rather than generic overwhelm. |
| D25 | `symptom-007` **Side Questing** ↔ `symptom-006` **Task Switching Difficulty** ↔ `symptom-023` **Distractibility** | **Clarify** | Drifting into unrelated tasks may stem from attention capture, not necessarily from being unable to switch away from an activity. | Keep 007 as an everyday manifestation, but distinguish *unplanned switching* from *difficulty intentionally switching*. |
| D26 | `symptom-079` **Sleep Dysregulation** ↔ `symptom-076` **Delayed Sleep Phase**, `077` **Revenge Bedtime Procrastination**, `078` **Difficulty Falling Asleep** | **High structural overlap** | The broad label 079 risks covering the more specific sleep experiences, even though circadian timing, chosen bedtime delay, and sleep onset are distinct. | Narrow the name/description of 079 to irregular scheduling and/or night waking. |

### Pairs that sound duplicated but should probably remain different

- `symptom-032` **Time Optimism** vs `symptom-033` **Time Overestimation**: opposite estimation biases, not duplicates. Rename 033 more precisely to **Task Duration Overestimation**.
- `symptom-034` **Waiting Mode** vs `symptom-036` **Time Anxiety**: both relate to appointments, but one disrupts available time, the other is fear of lateness.
- `symptom-058` **Not Missing People** vs `symptom-041` / `057`: subjective absence of longing is **not** the same as forgetting to contact someone; do not erase the distinction through merging.
- `symptom-071` **Binge Eating**, `073` **Food Cravings**, `074` **Persistent Food Noise**: behavior, craving, and preoccupation are distinct, though they should not be presented as ADHD-specific.
- `symptom-008` **Perfectionism**, `009` **Overplanning**, `003` **Procrastination**, `004` **Task Completion Difficulty**: cause, coping mechanism, delay, and incomplete result can differ; describe them accurately rather than merge simply because they co-occur.

## B. Suspected category-placement problems

| Issue | Entry | Current category | Suggested treatment / reason |
|---|---|---|---|
| P01 | `symptom-041` Losing Track of Relationships | `category-03` Time, memory and continuity | Could move to `category-05` Relationships and social behavior, **if not merged** with 057. |
| P02 | `symptom-030` Rumination | `category-02` Attention, concentration and stimuli | More naturally under `category-04` Emotional regulation and self-worth when focused on mistakes or past social interactions; alternatively keep under mental-attention patterns if broadened. |
| P03 | `symptom-055` Overexplaining | `category-04` Emotional regulation and self-worth | Could live under `category-05` social communication; current description is a behavior, not directly an emotion. |
| P04 | `symptom-072` Food Fixation | `category-06` Habits, impulsivity and addictions | Could fit `category-02` as a topic-specific hyperfixation; retain food tag if behavior-specific examples matter. |
| P05 | `symptom-094` Difficulty Stopping an Activity | `category-08` Sensory regulation, body and movement | More logically a `category-01` task-switching issue or `category-02` hyperfocus issue; bodily effects do not make the core difficulty a sensory/motor trait. |
| P06 | `symptom-095` Doom Piles | `category-09` Associated patterns and other reported conditions | Belongs under `category-01` organization and task completion. |
| P07 | `symptom-096` Organizational Overcompensation | `category-09` | Not a symptom at all: a **compensation or coping strategy**, potentially effective. Track separately. |
| P08 | `symptom-098` Difficulty Adapting to Changes | `category-09` | Better under `category-01` task switching / cognitive flexibility, possibly `category-04` if fundamentally about distress. |
| P09 | `symptom-088` Hypermobility | `category-08` | Physical association or co-occurring condition, not a body/movement ADHD symptom. Move to a separate **associated conditions** set or remove from rated symptom list. |
| P10 | `symptom-089` Dysgraphia | `category-08` | A distinct learning/writing difficulty, not synonymous with ADHD motor restlessness. Place in **co-occurring learning difficulties**. |
| P11 | `symptom-090` Face Recognition Difficulties | `category-08` | May represent a distinct face-recognition difficulty; ADHD-specific relationship is unclear. Use **other reported experiences** with low-confidence tag, not core body symptoms. |
| P12 | `symptom-084` Paradoxical Stimulant Response | `category-07` Sleep, fatigue and energy | Better tagged as **medication/caffeine response** than an ADHD symptom; calmness after prescribed stimulants is not necessarily paradoxical. |
| P13 | `symptom-099` Perimenopause-Related Symptom Worsening | `category-09` | A **life-stage / hormonal modifier** of symptoms, not an independent symptom to rate. |
| P14 | `symptom-100` Co-occurring Physical Conditions | `category-09` | An umbrella *reference note* on conditions, not a single experience. Cannot be rated meaningfully. |
| P15 | `symptom-065` Social Misunderstandings | `category-05` Relationships and social behavior | Category is plausible, but entry describes how others interpret actions rather than a directly experienced behavioral trait. Consider **impact/outcome** tagging. |
| P16 | `symptom-012` Need for Purpose and `symptom-013` Resistance to Prescribed Methods | `category-01` Executive functions... | These may be better conceptualized as **instruction-processing / autonomy preferences**, not intrinsically executive impairment. Consider tagging rather than moving them blindly. |

## C. Questionable ADHD-specificity, terminology, and suitability for self-rating

| Issue | IDs | Concern | Recommendation |
|---|---|---|---|
| T01 | `symptom-044` Rejection Sensitivity / RSD | RSD is a popular descriptive term, not an official ADHD symptom or separate clinical diagnosis. | Keep as a commonly reported experience, but label accordingly. |
| T02 | `symptom-048` Justice Sensitivity; `symptom-049` Excessive Empathy | Both risk presenting broad traits as ADHD-characteristic. “Excessive” is also a value judgment. | Mark as community-reported/weak specificity; consider “Strong Reactions to Perceived Unfairness” and “Absorbing Others’ Emotions.” |
| T03 | `symptom-054` Persistent Hypervigilance | Chronic threat monitoring may be much more related to anxiety, trauma, or environmental stress. | Do not imply it is a direct ADHD trait; consider under associated emotional states with caveat. |
| T04 | `symptom-058` Not Missing People | Emotional meaning is ambiguous; not missing someone does not imply weak attachment. | Explain precisely: *not noticing or emotionally feeling separation even when someone matters*; avoid diagnostic attribution. |
| T05 | `symptom-060` Limerence; `symptom-066` Romantic Avoidance | Both can be clinically or personally meaningful, but are not established as ADHD-specific symptoms. | Tag as relationship experiences; 066 can be an outcome of rejection fear rather than a separate symptom. |
| T06 | `symptom-075` Hypersexuality | Can have many explanations and “intense sexual desire” alone should not be pathologized. | Define in terms of difficulty controlling behavior or functional impact, not libido alone; avoid ADHD-specific framing. |
| T07 | `symptom-080` Intrusive Sleep | Sudden unintended sleepiness can reflect sleep deprivation or a separate sleep disorder. | Mark for careful differential explanation; do not normalize unexpectedly falling asleep as ADHD. |
| T08 | `symptom-084` Paradoxical Stimulant Response | Calm/focus on ADHD medication is not inherently paradoxical; sleepy after caffeine is not a diagnostic marker. | Separate medication and caffeine reactions; note not diagnostic (the catalog already includes part of this caveat). |
| T09 | `symptom-088` Hypermobility; `symptom-100` Co-occurring Physical Conditions | An association/possible comorbidity is not an ADHD symptom or evidence of ADHD in an individual. | Keep only as contextual, non-rated association, with appropriate evidence qualification. |
| T10 | `symptom-089` Dysgraphia; `symptom-097` Math Difficulties | Specific learning disorders and ADHD-related performance errors are different concepts. | Differentiate a distinct learning disability from mistakes due to inattention (`symptom-025`). |
| T11 | `symptom-090` Face Recognition Difficulties | Weakly supported as an ADHD-specific phenomenon; may be a distinct issue. | Remove from a formal symptom scale or mark as anecdotal/independent. |
| T12 | `symptom-039` Autobiographical Memory Gaps | Missing broad life periods is nonspecific and could have many causes. | Avoid implying ADHD causes gaps in whole periods of memory; keep as an exploratory report if supported by comments. |
| T13 | `symptom-012` Need for Purpose; `symptom-013` Resistance to Prescribed Methods; `symptom-064` Difficulty With Authority | Could describe personal preferences, interpersonal contexts, or entirely reasonable reactions to instructions. | Keep examples without labeling dissent or wanting rationale as pathological ADHD symptoms. |
| T14 | `symptom-069` Substance Use Vulnerability | “Increased tendency to develop” is a **population-level risk**, not something most users can observe and rate in themselves. | Move to educational material or replace with an actual self-reportable behavior. |
| T15 | `symptom-070` Self-Medication | Implies a reason for substance use; motivation and effects cannot be inferred solely from use. | Ask about consciously reported use to regulate feelings/thoughts, not assumed motive. |
| T16 | `symptom-074` Persistent Food Noise; `symptom-073` Food Cravings | These experiences are not ADHD-specific and can involve many contextual, nutritional or health factors. | Tag as exploratory, not core symptoms. |
| T17 | `symptom-081` Chronic Fatigue | Fatigue has many medical, sleep, mood, and environmental causes. | Keep as a related difficulty with an explicit “not ADHD-specific” caveat. |
| T18 | `symptom-051` Achievement Disconnect | Lack of satisfaction/pride may reflect different processes, including mood difficulties; not established as ADHD-specific. | Frame as a reported consequence/experience, not evidence of ADHD. |
| T19 | `symptom-096` Organizational Overcompensation | Using lists and routines is often adaptive, not an impairment. | Separate from symptom severity; a high rating may indicate successful self-management. |
| T20 | `symptom-037` Out of Sight, Out of Mind | “Things stop existing” can be misread literally as an “object permanence” deficit. | Say *“Things that aren’t visible may not come to mind when needed.”* |
| T21 | `symptom-033` Time Overestimation | Title could be interpreted as overestimating the passage of time; description means overestimating task duration. | Rename **Task Duration Overestimation**. |
| T22 | `symptom-046` Emotional Meltdowns | “Ability to cope breaks down” is too vague to distinguish it from overwhelm. | Define what a meltdown means behaviorally/experientially without prescribing one expression. |
| T23 | `symptom-076` Delayed Sleep Phase | “Natural tendency” may confuse preference for evenings with circadian delay. | Clarify late-shifted sleep timing even when trying to sleep earlier; avoid implied medical diagnosis without assessment. |
| T24 | `symptom-017` Hyperfixation | Common community term, not an ADHD-specific diagnostic construct. | Keep as phenomenological/experiential, not as a formal ADHD criterion. |
| T25 | `symptom-086` Auditory Processing Difficulties | Hearing words but not immediately understanding them can reflect attention, processing speed, hearing issues, or a distinct auditory-processing difficulty. | Consider **Delayed Processing of Spoken Information** to avoid implicitly identifying a separate disorder without assessment. |
| T26 | `symptom-087` Clumsiness | Dropping/bumping into objects due to inattention is not identical to a motor-coordination condition. | Keep as a concrete experience but avoid suggesting every form of clumsiness is ADHD-caused. |

## D. Category-level problems

| Issue | Categories | Problem | Proposed action |
|---|---|---|---|
| C01 | `category-09` Associated patterns and other reported conditions | A catch-all containing organizational outcomes (`095`), coping (`096`), learning difficulties (`097`), flexibility (`098`), hormonal modifier (`099`), and physical conditions (`100`). These are **different kinds of things**, not a coherent category. | Distribute symptoms to relevant domains; separate coping, moderators, and associated conditions into tags or a non-rated section. |
| C02 | `category-01` Executive functions... ↔ `category-09` | Not duplicate categories, but 095/096 belong much closer to the executive function domain. | Relocate 095; treat 096 as compensation. |
| C03 | `category-02` Attention, concentration and stimuli ↔ `category-08` Sensory regulation, body and movement | Both contain input overload/sensitivity. | Establish explicit boundary: *attention and arousal state* versus *sensitivity to sensory input*; remove `stimuli` from 02 title if needed. |
| C04 | `category-03` Time, memory and continuity ↔ `category-05` Relationships... | `041` and `057` describe similar relationship-maintenance failures from different angles. | Merge or choose one home plus a cross-category tag. |
| C05 | `category-04` Emotional regulation... ↔ `category-07` Sleep, fatigue and energy | `053`, `081`, and `082` may overlap, but the categories themselves are not duplicate. | Define distinct dimensions of emotional, cognitive, and generalized fatigue. |
| C06 | `category-06` Habits, impulsivity and addictions | Mixes a core ADHD dimension, risk factors, substance-use motivations, food experiences, and sexuality. | Consider **Impulses, Rewards and Repetitive Behaviors**, and tag risks/conditions separately. |
| C07 | `category-08` Sensory regulation, body and movement | Mixes sensory discomfort, motor restlessness, associated learning conditions, face recognition and joint hypermobility. | Keep sensory and motor experiences; move distinct conditions to contextual material. |
| C08 | *All categories* | Single-category nesting forces awkward placement of items that legitimately cross domains. | Retain one **primary category** for UI, but allow **secondary tags**, **parent-child relationships**, and **entry type**. |

**Finding on duplicate categories:** There are **no outright duplicate categories**. The major issue is unclear boundaries and a heterogeneous catch-all category, not two identically defined categories.

## E. Optional completeness checks (not defects if the scope is strictly the source thread)

If Figured aims to cover common ADHD manifestations beyond the thread, consider whether these deserve explicit entries or better examples: frequently **misplacing everyday objects**; **missing parts of spoken instructions / appearing not to listen**; **excessive talking or difficulty waiting one’s conversational turn**; and **forgetting everyday obligations/appointments**. Some of these are only indirectly represented by broader existing entries.

## F. Recommended sequence of revisions

1. **First pass — merge / resolve D01, D03, D08, D11, D12, D14, D15, D21**. These most directly affect duplicate ratings.
2. **Second pass — remove mixed content types from the rated symptom list:** `005` (umbrella), `069` (risk), `084` (substance response), `088` / `089` / `100` (conditions), `096` (compensation), `099` (modifier); decide how to present them without discarding useful context.
3. **Third pass — resolve category-09** by relocating `095` and `098`, and designing metadata or a non-rated associated-experiences section for the rest.
4. **Fourth pass — tighten descriptions** for near-duplicates D02, D04–D07, D09–D10, D13, D16–D20, D22–D24.
5. **Fifth pass — add evidence/role metadata** before this becomes a scored self-profile. Suggested fields: `entryType` (`core-feature`, `reported-pattern`, `consequence`, `coping-strategy`, `associated-condition`, `context-modifier`), `evidenceLevel` or at least `evidenceNote`, `relatedSymptomIds`, and `sourceCommentUrl` where available.

## Editorial principle

**Do not treat all 100 entries as equally diagnostic or independent.** This is particularly important if the tool uses aggregate ratings. A user who rates several nested descriptions highly should not automatically appear to have a “stronger ADHD profile” than someone with one of those experiences captured by a single item.

**External context consulted:** the original AskReddit thread; the U.S. National Institute of Mental Health’s *ADHD in Adults: 4 Things to Know*; the 2025 *World Psychiatry* review *ADHD in adults: evidence base, uncertainties and controversies*; and the 2026 expert-reviewed Understood article on rejection sensitive dysphoria. This audit assesses structure and wording; it does not clinically validate every association in the source thread.
