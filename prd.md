# Product Requirements Document - Montgomery Pulse MVP

## Product overview
Montgomery Pulse is a client-side web MVP that helps users interpret city services data through summaries, deterministic insight cards, and lightweight Q&A.

## User personas
- Residents who want clear service-status context
- Community organizers tracking city operations
- City stakeholders needing a quick, understandable data narrative

## Problem statement
City data exists, but translating it into practical insight requires time and technical skill that many users do not have.

## User stories
- As a resident, I want a simple summary so I can understand current service performance quickly.
- As a civic stakeholder, I want key insights highlighted so I can identify operational pressure points.
- As a non-technical user, I want to ask basic questions and get direct, grounded answers.

## Core features (in scope)
1. Hero/problem framing section
2. Dataset selector with exactly two datasets:
   - 311 service requests
   - sanitation operations
3. Plain-language summary panel
4. Exactly three deterministic insight cards
5. Ask Montgomery Q&A panel:
   - prompt buttons
   - basic free-text intent matching
   - explicit unsupported-query fallback
6. Why this matters section
7. Source transparency note for data provenance and fallback usage

## Non-goals (out of scope for core MVP)
- Charts
- Neighborhood comparison
- Priority scoring
- Live web integrations
- Backend infrastructure
- Full NLP or generative assistant behavior

## Technical constraints
- HTML, CSS, JavaScript only
- Local JSON datasets for reliable demo behavior
- No new dependencies unless required by a hard blocker
- No fake functionality

## Public interface contracts
- `loadDataset(datasetId)` -> normalized dataset object for supported IDs
- `generateInsights(normalizedData)` -> `{ summary, insightCards[3], whyItMatters }`
- `answerQuestion(question, normalizedData, insightOutput)` -> `{ answer, evidence, supported }`

## Success criteria
- App runs locally with no backend
- Dataset switching updates all core sections
- Exactly 3 insight cards are always shown
- Ask panel answers supported questions and gracefully handles unsupported ones
- Source/fallback data status is visible and honest
- Demo can be completed in under 3 minutes

