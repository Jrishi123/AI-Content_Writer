import type { Config } from "@netlify/functions";
import OpenAI from "openai";

type ContentRequest = {
  goal?: string;
  format?: string;
  tone?: string;
  audience?: string;
  keywords?: string;
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json"
    }
  });

const createDemoDraft = (input: Required<ContentRequest>) => `### Strategy Snapshot
- Audience: ${input.audience}
- Format: ${input.format}
- Tone: ${input.tone}
- Keywords to include: ${input.keywords || "none provided"}

### Draft
Your audience is trying to move from scattered ideas to a repeatable content system. Position the offer as a practical way to turn one clear goal into content that can be published, tested, and improved.

Open with the problem: content creation often feels slow because teams jump straight into writing before deciding the message, audience, and conversion goal.

Then introduce the solution: ${input.goal}

Close with a simple call to action that invites readers to try the workflow, save the framework, or book a focused planning session.

### Improvement Notes
- Add one concrete proof point or customer example.
- Keep paragraphs short for mobile readers.
- Reuse the strongest sentence as a social media hook.`;

export default async (req: Request) => {
  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  const body = (await req.json()) as ContentRequest;
  const input: Required<ContentRequest> = {
    goal: body.goal?.trim() || "",
    format: body.format?.trim() || "Blog outline",
    tone: body.tone?.trim() || "Clear and helpful",
    audience: body.audience?.trim() || "startup founders",
    keywords: body.keywords?.trim() || ""
  };

  if (!input.goal) {
    return json({ error: "Please describe the content goal." }, 400);
  }

  const apiKey = Netlify.env.get("OPENAI_API_KEY");

  if (!apiKey) {
    return json({
      demo: true,
      content: createDemoDraft(input)
    });
  }

  const client = new OpenAI({ apiKey });

  const response = await client.responses.create({
    model: "gpt-5.2",
    input: [
      {
        role: "developer",
        content:
          "You are a senior content strategist. Create practical marketing copy that is specific, structured, and ready to edit. Return markdown only."
      },
      {
        role: "user",
        content: `Create a ${input.format} for this goal: ${input.goal}

Audience: ${input.audience}
Tone: ${input.tone}
Keywords: ${input.keywords || "No specific keywords"}

Return these sections:
### Strategy Snapshot
### Draft
### Improvement Notes`
      }
    ]
  });

  return json({
    demo: false,
    content: response.output_text
  });
};

export const config: Config = {
  path: "/api/generate"
};
