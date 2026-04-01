# Prompt Generator

`prompt-generator` is a Next.js + TypeScript app for generating implementation-ready prompts for full-stack web applications. It captures product, frontend, backend, architecture, database, deployment, and delivery preferences in a structured form, then turns them into a detailed build brief.

## Features

- Structured prompt builder for product and technical requirements
- Support for backend, architecture, API, auth, database, and deployment options
- Optional AI refinement through `/api/generate`
- Clean App Router setup with responsive UI

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Optional: add an `.env.local` file if you want AI refinement:

```bash
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=your_model_here
```

3. Start the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Notes

- If `OPENAI_API_KEY` or `OPENAI_MODEL` is missing, the app still works using the built-in prompt composer.
- The generated prompt is intended for AI coding tools, technical product planning, or handoff briefs.
