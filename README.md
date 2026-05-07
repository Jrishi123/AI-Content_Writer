# AI Content Studio

AI Content Studio is a portfolio-ready AI content writing app. It helps users turn a rough marketing idea into structured drafts for blogs, social posts, emails, landing pages, and captions.

The project is intentionally simple: a static frontend, a secure Netlify Function backend, and an OpenAI-powered generation endpoint. If no API key is configured, the app returns a demo draft so the UI still works during portfolio reviews.

## Features

- Content goal input for campaign or product ideas.
- Format selector for blog outlines, LinkedIn posts, email campaigns, landing page copy, and Instagram captions.
- Tone, audience, and keyword controls.
- Serverless API endpoint that keeps the OpenAI API key off the client.
- Demo mode when `OPENAI_API_KEY` is not available.
- Copy-to-clipboard output for quick editing.

## Tech Stack

- HTML, CSS, and vanilla JavaScript
- Netlify Functions
- OpenAI Responses API
- Netlify hosting

## Project Structure

```text
ai-content-studio/
├── netlify/
│   └── functions/
│       └── generate.ts
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── GUIDE.md
├── netlify.toml
├── package.json
└── README.md
```

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file:

```bash
cp .env.example .env
```

3. Add your OpenAI API key:

```bash
OPENAI_API_KEY=your_api_key_here
```

4. Run the local dev server:

```bash
npm run dev
```

5. Open:

```text
http://localhost:8888
```

## Deployment

The recommended deployment target is Netlify because the project already uses Netlify Functions.

```bash
npm install
npx netlify login
npx netlify init
npx netlify deploy --prod
```

In the Netlify dashboard, add this environment variable:

```text
OPENAI_API_KEY=your_api_key_here
```

Then redeploy the site.

## Portfolio Talking Points

- Built a real AI writing workflow instead of a generic chatbot.
- Used a serverless function to protect secrets.
- Designed graceful demo behavior so the app can be reviewed without paid API usage.
- Structured the AI output around strategy, draft, and revision notes.
- Kept the architecture small, readable, and deployment-ready.
