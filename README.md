# GATE Prep App

A study desk for **GATE 2027**: track your syllabus, practise subject-wise quizzes and revise with flashcards, for the CS, DA and EEE papers.

**Live site:** https://gate-prep-app-ebon.vercel.app

![App preview](docs/preview.png)

## Features

- **Three papers:** switch between CS, DA and EEE, each with its own syllabus and subjects.
- **Overview:** weighted completion per subject and an exam countdown to 7 February 2027, 9:30 IST.
- **Syllabus tracker:** mark every topic as not started, in progress, revised or mastered.
- **Quiz:** pick a subject and difficulty and get a 5-question set with explanations. Every subject has its own built-in question bank.
- **Flashcards:** quick-revision cards for key formulas and concepts.
- **Dark and light mode.**
- **Private progress:** saved only in your own browser, separately for each paper. No sign-in needed.

## How progress is weighted

In progress counts as a third, revised as most of the way, and mastered as done.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | TanStack Start, React 19, TypeScript |
| Routing and data | TanStack Router, TanStack Query |
| Styling | Tailwind CSS 4, Radix UI |
| Build tool | Vite |
| Hosting | Vercel |
| Optional AI quizzes | xAI API (needs a key) |

## Run it locally

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
git clone https://github.com/valli2976/gate-prep-app.git
cd gate-prep-app
npm install
npx vite dev --port 8080
```

Then open http://localhost:8080.

## Deploy on Vercel

1. Import the repository in [Vercel](https://vercel.com).
2. Add the environment variable `VITE_AUTH_ENABLED` with the value `false`.
3. Click **Deploy**.

## Optional: AI-generated quizzes

Without a key the app uses its built-in question bank. To get fresh questions on every try, add an `XAI_API_KEY` environment variable in Vercel and redeploy. If the AI call fails, the app falls back to the built-in questions.

## Project structure

```
src/data/gate.ts   syllabus, question bank and flashcards
src/routes/        app pages
src/lib/           quiz logic and helpers
docs/              README screenshot
```
