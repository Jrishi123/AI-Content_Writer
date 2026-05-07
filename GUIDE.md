# Step-by-Step Guide: AI Content Studio

This guide explains how to build, run, customize, and deploy the AI Content Studio project for your portfolio.

## 1. Project Idea

Build an AI-powered content writing assistant for marketers, founders, and creators. The user enters a campaign idea, chooses a format, tone, audience, and keywords, then receives a structured content draft.

This works well in a portfolio because it shows:

- frontend form design
- API integration
- prompt engineering
- serverless backend development
- deployment skills
- product thinking

## 2. User Flow

1. User enters a content goal.
2. User chooses a content format.
3. User selects tone and audience.
4. User adds optional keywords.
5. App sends the request to `/api/generate`.
6. Netlify Function calls the OpenAI API.
7. App displays a structured markdown draft.
8. User copies the result.

## 3. Folder Structure

```text
ai-content-studio/
├── netlify/
│   └── functions/
│       └── generate.ts
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── .env.example
├── GUIDE.md
├── netlify.toml
├── package.json
└── README.md
```

## 4. What Each File Does

`public/index.html`

Creates the main UI: project title, content form, selectors, generate button, status message, output area, and copy button.

`public/styles.css`

Styles the app with a polished portfolio-ready layout. It includes responsive behavior for mobile screens.

`public/app.js`

Collects form data, sends it to the backend, renders the generated draft, handles loading state, and copies output to the clipboard.

`netlify/functions/generate.ts`

Receives the form data securely on the server, builds a strong content prompt, calls OpenAI, and returns the generated text. If no API key exists, it returns a demo draft.

`netlify.toml`

Tells Netlify where the static site and functions live.

`package.json`

Stores scripts and dependencies.

## 5. Install Dependencies

Run this in the project folder:

```bash
npm install
```

## 6. Add API Key

Create a `.env` file:

```bash
cp .env.example .env
```

Add your OpenAI API key:

```text
OPENAI_API_KEY=your_api_key_here
```

The key is used only inside the Netlify Function. It is never exposed in browser JavaScript.

## 7. Run Locally

Use Netlify Dev so the static frontend and serverless function run together:

```bash
npm run dev
```

Open:

```text
http://localhost:8888
```

Try this sample prompt:

```text
Launch an AI study planner for college students who need help turning exam goals into weekly study plans.
```

## 8. How the AI Prompt Works

The backend gives the model a clear role:

```text
You are a senior content strategist.
```

Then it sends the user inputs:

- content goal
- format
- audience
- tone
- keywords

The response is requested in three sections:

- Strategy Snapshot
- Draft
- Improvement Notes

This makes the output easier to scan and more useful than a single block of text.

## 9. Deploy to Netlify

Install dependencies first:

```bash
npm install
```

Log in to Netlify:

```bash
npx netlify login
```

Create or link a Netlify site:

```bash
npx netlify init
```

Deploy to production:

```bash
npx netlify deploy --prod
```

## 10. Add Environment Variable on Netlify

In the Netlify dashboard:

1. Open your site.
2. Go to Site configuration.
3. Go to Environment variables.
4. Add:

```text
OPENAI_API_KEY=your_api_key_here
```

5. Redeploy the site.

## 11. Portfolio Case Study Outline

Use this structure on your portfolio page:

### Problem

Many creators and small teams struggle to turn rough ideas into consistent publishable content.

### Solution

AI Content Studio guides users through goal, format, tone, audience, and keyword choices before generating a structured draft.

### My Role

Designed and built the full app, including frontend UI, serverless API, prompt structure, and Netlify deployment.

### Technical Decisions

- Used Netlify Functions to keep API keys secure.
- Used the OpenAI Responses API for text generation.
- Added demo mode so recruiters can test the interface without an API key.
- Kept the frontend dependency-free for clarity and fast loading.

### Future Improvements

- Save content history.
- Add brand voice presets.
- Export drafts as Markdown or PDF.
- Add SEO scoring.
- Add content calendar planning.

## 12. Resume Bullet

Built and deployed an AI content writing studio using HTML, CSS, JavaScript, Netlify Functions, and the OpenAI Responses API, enabling users to generate structured marketing drafts from goal, audience, tone, and keyword inputs.
