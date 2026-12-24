// Google Gemini provider. Implements the chat() contract in ./types.js using
// the official @google/genai SDK. Streams text, and runs a short tool-calling
// loop so the model can call capture_lead and then produce a final reply.

import { GoogleGenAI } from "@google/genai";

// One place to change the model. gemini-2.5-flash is fast, cheap, and well
// within the free tier for a marketing-site chatbot.
const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const MAX_TOOL_ROUNDS = 3;

let client;
function getClient() {
  if (!client) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error("GEMINI_API_KEY is not set");
    client = new GoogleGenAI({ apiKey });
  }
  return client;
}

// Map our portable {role:'user'|'assistant'} messages to Gemini's contents.
function toContents(messages) {
  return messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: String(m.content ?? "") }],
  }));
}

export async function* chat({ system, messages, tools, onToolCall }) {
  const ai = getClient();
  const contents = toContents(messages);

  const config = { systemInstruction: system, temperature: 0.7 };
  if (tools && tools.length) {
    config.tools = [{ functionDeclarations: tools }];
  }

  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    const stream = await ai.models.generateContentStream({
      model: MODEL,
      contents,
      config,
    });

    const functionCalls = [];
    for await (const chunk of stream) {
      const text = chunk.text;
      if (text) yield { type: "text", value: text };

      const calls = chunk.functionCalls;
      if (calls && calls.length) functionCalls.push(...calls);
    }

    // No tool calls -> the assistant's turn is complete.
    if (!functionCalls.length) return;

    // Record the model's tool-call turn, execute each call, and feed the
    // results back so the model can produce its final natural-language reply.
    contents.push({
      role: "model",
      parts: functionCalls.map((fc) => ({ functionCall: fc })),
    });

    const responseParts = [];
    for (const fc of functionCalls) {
      yield { type: "tool", name: fc.name };
      let result;
      try {
        result = onToolCall ? await onToolCall(fc) : { ok: false };
      } catch (err) {
        result = { ok: false, error: String(err?.message || err) };
      }
      responseParts.push({
        functionResponse: { name: fc.name, response: result || { ok: true } },
      });
    }
    contents.push({ role: "user", parts: responseParts });
  }
}
