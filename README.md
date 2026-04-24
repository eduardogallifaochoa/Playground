# Montgomery Pulse

## One-line pitch
Montgomery Pulse is a civic-access web prototype that turns city services data into clear, plain-language insights for residents and local stakeholders.

## Hackathon context
Built as a project for the Gen AI Hackathon 2026.

## Demo video
https://youtu.be/hgIkGnhKjbQ

## Challenge fit
- Civic Access / City Services
- Uses Montgomery-style open data structures
- Focused on transparency, readability, and demo reliability

## Problem
City open-data portals are useful but hard to interpret quickly. Most residents do not have time to parse raw records, detect trends, or infer what requires city attention.

## Solution
A lightweight client-side app that lets users switch datasets and immediately see:
- a plain-language summary
- exactly 3 deterministic insight cards
- a constrained Ask Montgomery Q&A response
- why the dataset matters for civic understanding

## Implemented MVP features
- Hero and problem framing
- Dataset selector (2 core datasets)
- Summary panel
- Exactly 3 insight cards
- Ask Montgomery panel
  - predefined prompt buttons
  - free-text intent matching
  - clear fallback for unsupported questions
- Why this matters section
- Source note that clearly labels partial derivation and fallback sample usage
- Safe DOM rendering for dataset and Q&A content (no HTML injection rendering path)
- Loading hardening:
  - controls are disabled while data is loading
  - race protection prevents stale UI updates on rapid dataset switching
  - explicit empty/error states are shown instead of blank panels

## Datasets in this MVP
1. 311 Service Requests
2. Sanitation Service Operations

Data note:
- Dataset structures and categories are derived from Montgomery open-data themes.
- Some values are fallback sample values for demo continuity.
- Fallback use is clearly labeled in app UI and docs.

## Stretch goals (not implemented in core MVP)
- Permits/service turnaround dataset
- Charts
- Neighborhood comparison
- Live web integrations
- Priority scoring

## Tech stack
- HTML
- CSS
- JavaScript (ES modules)
- Local JSON files only

## Local run instructions
1. Open a terminal in the project folder.
2. Serve files with any static server, for example:
   - `python -m http.server 8000`
3. Open `http://localhost:8000` in a browser.

Why a server is needed:
- Browsers often block `fetch()` from local JSON when opening `index.html` directly via `file://`.

## Netlify deployment (static)
This project can be deployed to Netlify **without adding any build config**.

### Option A: Deploy from GitHub (recommended)
1. Push this folder to a GitHub repository.
2. In Netlify, click **Add new site** -> **Import an existing project**.
3. Connect GitHub and select the repository.
4. Use these settings:
   - **Build command:** *(leave empty)*
   - **Publish directory:** `.`
5. Click **Deploy site**.

### Option B: Drag-and-drop deploy
1. In Netlify, open the **Sites** page.
2. Drag the project folder (containing `index.html`) into the deploy area.
3. Netlify will publish it as a static site.

### Notes
- No backend or serverless functions are required.
- No framework build step is required.
- Keep `index.html` at the repo root for the simplest deployment flow.

## Reliability notes
- If a dataset is missing or malformed, the UI shows a clear load error and stays interactive.
- If a dataset has zero records, the app shows an explicit empty-data state.
- Ask Montgomery stays deterministic and metric-backed; unsupported queries return an honest fallback.

## Project structure
- `index.html`
- `styles.css`
- `app.js`
- `src/`
  - `dataAdapter.js`
  - `insightEngine.js`
  - `qaEngine.js`
  - `ui.js`
- `data/`
  - `service-requests-311.json`
  - `sanitation-operations.json`
- `pitch.md`
- `demo-script.md`
- `prd.md`
- `manual-checklist.md`

## Future improvements
- Add permits dataset as third selectable source.
- Add small charts only after full MVP stability is confirmed.
- Add optional live Montgomery data adapter with explicit fallback mode.
