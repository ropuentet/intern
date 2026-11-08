# intern

**one question. ninety seconds. no audience.**

A minimalist, arcade-style web app for practicing internship interview answers out loud, against a clock, and then checking your answer against a clear structure.

**[Open intern →](https://intern-ropuentet.replit.app)**

![intern home screen with the role list](docs/screenshots/home.png)

## Why I built it

In the midst of applying to (literally) hundreds of internships during my junior year of college, I realized there was no specific tool for practicing the typical interview questions out loud and then seeing a clear structure of how to answer said question, in an intuitive environment. For this reason, I decided to solve this issue, and build a simple tool that would help me prepare for my interviews; the product I came up with is **intern**.

## Development approach

I defined the product concept, prioritized features, and iterated on the user experience using AI-assisted software development in Replit. I used AI tools to help implement and troubleshoot the application while directing requirements and reviewing behavior through repeated testing.

## Features

- **11 roles, 50 questions each (550 total).** Every role has its own question bank, shuffled into a new order each session with no repeats until all 50 are done.
- **90-second countdown** per question. The timer turns the accent color in the last 10 seconds. When it hits 0:00 the app shows "time's up" and reveals the answer structure automatically, to ensure understanding.
- **Answer mind maps.** Pressing *done* stops the clock (e.g. "stopped at 34s") and reveals a small mind map. It shows a core framework (such as `star` or `clarify → design → scale`), 3–5 numbered steps with short cues, and a row of keywords worth saying out loud.
- **Question categories.** Each question is labeled behavioral, situational, technical, or motivational.
- **Keyboard-first, works on mobile.** On phones the mind map switches to a vertical layout.
- **Deliberately minimal.** Black and white, all lowercase, no accounts, no scores, no stats — straight to the point.

| question + timer | answer mind map |
| --- | --- |
| ![a question with the countdown timer](docs/screenshots/question.png) | ![the mind map revealed after pressing done](docs/screenshots/mind-map.png) |

<img src="docs/screenshots/mind-map-mobile.png" alt="mind map on a phone-sized screen" width="260" />

## Supported roles

All roles have 50 questions each. More to come...

| role | focus areas |
| --- | --- |
| accounting & finance | financial statements, accounting concepts, audit, valuation, dcf, wacc |
| aerospace engineer | aerodynamics, propulsion, structures, orbital mechanics, testing |
| business development & sales | prospecting, discovery, objections, closing, negotiation, metrics |
| data scientist | statistics, a/b testing, sql, machine learning basics, metric investigations |
| electrical engineer | circuits, semiconductors, power electronics, embedded, pcb, debugging |
| machine learning engineer | deep learning, transformers, llms, training/debugging, deployment, system design |
| mechanical engineer | mechanics, materials, thermodynamics, design, manufacturing |
| product manager | product sense, prioritization, metrics, estimation, strategy |
| quantitative researcher / trader | probability, expected value, options, market making, backtesting |
| software engineer | data structures, algorithms, system design, debugging, web fundamentals |
| supply chain & logistics | inventory, forecasting, sourcing, transportation, lean, disruptions |

Across all roles: 326 technical, 91 behavioral, 68 motivational, and 65 situational questions.

## Practice flow

1. **Pick a role** on the home screen (arrow keys or click), then press **start practice** or Enter.
2. **Answer out loud** (or sketch notes) while the 90-second timer runs.
3. **Press done** (or wait for time to run out) to reveal the mind map and compare it with what you said.
4. **Press next** for the next question. A thin bar under the header shows progress through the set.
5. After all 50, choose **start practice** to reshuffle and go again.

### Keyboard controls

| key | home | practice |
| --- | --- | --- |
| ↑ / ↓ (or ← / →) | change role | — |
| enter | start practice | done → next → restart |
| space | — | done → next → restart |
| esc | — | back to home |

## Tech stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- wouter (routing)
- Pixelify Sans + JetBrains Mono (Google Fonts)

The app is **frontend only**. There is no backend, database, or login, and nothing is stored between sessions. Questions live as typed data in [`artifacts/intern/src/data/`](artifacts/intern/src/data/), one file per role.

## Running locally

Requires **Node.js 24** and **pnpm 10** (the repo blocks npm/yarn installs).

```bash
pnpm install

# dev server → http://localhost:5173
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/intern run dev

# typecheck
pnpm --filter @workspace/intern run typecheck

# production build → artifacts/intern/dist/public
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/intern run build

# preview the production build → http://localhost:4173
PORT=4173 BASE_PATH=/ pnpm --filter @workspace/intern run serve
```

`PORT` and `BASE_PATH` are required by the Vite config, including for builds. `BASE_PATH=/` serves the app at the site root.

### Project structure

This repo is a pnpm monorepo created from Replit's workspace template. The app is in **`artifacts/intern`**. The `artifacts/api-server`, `artifacts/mockup-sandbox`, and `lib/` packages come from the template and are not used by the app.

## How the content was made

The question bank and the suggested answer frameworks were written with **Replit Agent** assistance. Please keep in mind:

- **The content is static.** Questions and mind maps are fixed, hand-curated data. Nothing is AI-generated at runtime.
- **It is not expert-reviewed.** Treat the mind maps as one reasonable way to structure an answer, not the correct answer. Check technical details against your coursework and the specific company.
- **Your answers are not recorded or scored.** The app never uses the microphone, stores responses, or grades you. The comparison is up to you.

## Simple by design

- **90-second practice rounds** encourage concise, structured answers. For longer technical questions, practice outlining your approach.
- **No accounts or setup** — choose a role and begin.
- **Fresh practice each visit**, with shuffled questions and no saved history.
- **Self-guided review**, using suggested mind maps to reflect on your answer.

## Author

Built by **Rodrigo Puente Tellería** — a Mechanical Engineering student at the University of Colorado Boulder with a Minor in Business, exploring product development/management, and applied AI for making specified workflows more efficient.

Feedback and bug reports are welcome through GitHub Issues. For a bug report, include the page, expected behavior, and what happened.

[LinkedIn](https://www.linkedin.com/in/rodrigo-puente-tellería-413689251/)
