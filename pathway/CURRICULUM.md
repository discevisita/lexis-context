# PATHWAY — Curriculum Blueprint

## Starting profile
The initial learner profile is **A1 completion / A2 entry**. The first diagnostic task must confirm this profile rather than assume that every A1 outcome is secure.

## Programme outcomes
By the end of A2, the learner should be able to:
- understand frequently used expressions about personal and everyday topics;
- communicate in simple, routine exchanges;
- describe their background, immediate environment and immediate needs;
- understand short, simple texts and produce short, simple messages;
- understand clear, slow speech on familiar matters and participate in basic conversations.

These outcomes are aligned to the Council of Europe's CEFR descriptors. The A2 Key assessment model is used as a reference for balanced assessment of reading, writing, listening and speaking; PATHWAY content and tasks are original and are not copied from Cambridge materials.

## Course sequence

### A1+ — Consolidation
1. Present Simple: routines and facts
2. Present Continuous: actions now and temporary situations
3. Past Simple: was / were
4. Past Simple: regular and irregular verbs
5. Core question forms and short answers
6. Everyday vocabulary: time, routines, places and services
7. Functional English: introductions, requests and clarification

### A2 — Independent basic communication
1. Be going to: plans and evidence-based predictions
2. Comparatives and superlatives
3. Countable / uncountable nouns and quantifiers
4. Modal verbs: can, could, should, must, have to
5. Prepositions of place, time and movement
6. Present Perfect: experiences and present results
7. Everyday transactions: travel, accommodation, shopping and appointments
8. Reading for gist and specific information
9. Short messages and emails
10. Listening for key information
11. Speaking: asking follow-up questions and describing experiences

### A2+ — Transition
1. Present Perfect vs Past Simple
2. Future forms in context
3. Longer connected sentences and common linking words
4. Giving reasons, preferences and simple opinions
5. Short narrative and email writing
6. Listening to connected speech on familiar topics

### B1 — First progression stage
1. First Conditional
2. Relative clauses
3. Gerunds and infinitives
4. Narrative tenses in context
5. Expressing opinions and supporting them
6. Reading and listening for main ideas and detail
7. Structured speaking and paragraph writing

## Lesson design standard
Every complete lesson should contain:
1. measurable learning outcomes ("Can do" statements);
2. a short lead-in / retrieval task;
3. clear form, meaning and use explanations;
4. model examples with natural Turkish equivalents;
5. pronunciation or listening focus where relevant;
6. common errors for Turkish-speaking learners;
7. controlled practice with feedback;
8. a freer communicative task;
9. a short assessment;
10. spaced review links to earlier lessons.

## Assessment and progression
- A lesson quiz is formative evidence, not proof of full CEFR level.
- A lesson is provisionally marked complete at 70% or above; a later review task should confirm retention.
- Level completion requires a mixed-skills checkpoint, not grammar scores alone.
- Reading, listening, speaking and writing must be assessed separately and reflected in the learner dashboard.
- The dashboard must distinguish measured results from skills that have not yet been assessed.

## Verified implementation status

The active `lessons` array is assembled from 11 core lessons plus 25 records in `expandedCourse`, for **36 implemented lesson records**: 9 A1, 11 A2, 9 B1 and 7 B2. The roadmap and active application data are therefore aligned at the lesson-count level. Each lesson is shown with a level-specific CEFR communicative outcome in the lesson view.

Implementation is not the same as full four-skill assessment: the current lesson bank is still primarily lesson/topic practice with selected listening and speaking supports. The dashboard must not imply that unassessed skills have been measured. Level completion requires a mixed-skills checkpoint.

## Reference framework
- Council of Europe, CEFR Companion Volume (2020): https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-companion-volume-and-its-language-versions
- Council of Europe, CEFR descriptor search: https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors-search
- Cambridge English, A2 Key format: https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/format/
- Cambridge English, A2 Key preparation resources: https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/preparation/


## First CEFR content audit — 6 December 2026

### Verified implementation scope
The current `const lessons` array in `pathway/js/app.js` contains **11 implemented lesson records**: 4 A1, 6 A2 and 1 B1. There are no B2 lesson records in this array. The broader curriculum sequence above is a roadmap, not an implemented course. The previous initial-status note saying 11 lessons remains the accurate implementation count; do not describe the broader roadmap or other question banks as completed lessons.

### Findings from the first pass
1. **A2 modal lesson scope mismatch:** lesson `a2-04` is titled “can, could, should, must” but its topics and examples do not adequately teach `have to`, despite the curriculum title listing it. Either teach and contrast `have to / don't have to` explicitly or remove it from the lesson title and stated scope. Recommended: teach it, including the contrast between `mustn't` (prohibition) and `don't have to` (no obligation).
2. **A1 Past Simple pronunciation gap:** lesson `a1-04` introduces regular `-ed` spelling but its core lesson does not yet teach the three common `-ed` pronunciations (/t/, /d/, /ɪd/) as a listening/speaking objective.
3. **A2 quantifier rule needs a usage caveat:** lesson `a2-03` presents `some` mainly in affirmative sentences and `any` mainly in questions/negatives. Add the common offer/request use of `some` in questions (e.g. “Would you like some tea?” / “Could I have some water?”), and avoid presenting the pattern as an absolute rule.
4. **A2 future-form contrast needs context:** lesson `a2-01` gives a useful initial contrast between `be going to` and `will`, but the explanation should state that these are tendencies shaped by speaker intention and context, not a rigid one-to-one rule.
5. **Skill coverage is incomplete:** the current lesson records are grammar lessons with multiple-choice quizzes. The curriculum blueprint correctly says that reading, listening, speaking and writing must be assessed separately; these 11 lesson records do not by themselves demonstrate balanced four-skill assessment.
6. **B1/B2 coverage is not yet a complete progression:** one B1 lesson cannot represent B1, and B2 has no implemented lesson record. The roadmap must not be presented as a completed A1–B2 course.

### First-pass correction priorities
- P0: resolve the `have to` scope mismatch in `a2-04` and correct the curriculum implementation-status wording wherever it implies full course completion.
- P1: add `-ed` pronunciation practice to `a1-04` and contextual `some` question forms to `a2-03`.
- P1: refine `will / be going to` explanation in `a2-01` so it is not taught as an absolute rule.
- P1: add level-appropriate reading/listening/speaking/writing tasks and assess each skill separately before claiming a CEFR level outcome.
- P2: build the missing A1/A2 consolidation and B1/B2 course content against CEFR can-do descriptors, with prerequisite sequencing and cumulative checkpoints.

This is a first-pass editorial and structural audit of the implemented lesson data, not a complete independent review of every question, translation or spoken performance. Grammar topics are not assigned to CEFR levels by themselves; level decisions must be justified by the communicative task and overall language demand.
