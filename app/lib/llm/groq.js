// Groq provider. Implements the chat() contract in ./types.js using the official
// groq-sdk (OpenAI-compatible API). Streams text and runs a short tool-calling
// loop so the model can call capture_lead and then produce a final reply.

import Groq from "groq-sdk";

// One place to change the model. llama-3.3-70b-versatile gives the best
// sales-conversation quality on Groq's free tier. Swap via GROQ_MODEL if a
// higher daily allowance (e.g. llama-3.1-8b-instant) is ever needed.
const MODEL = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
const MAX_TOOL_ROUNDS = 3;
// Cap output tokens: keeps replies short (better chat UX) and limits how fast
// we burn Groq's per-minute token budget.
const MAX_TOKENS = 500;

let client;
function getClient() {
  if (!client) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error("GROQ_API_KEY is not set");
    client = new Groq({ apiKey });
  }
  return client;
}

// Our portable tool declarations use a plain JSON schema (Gemini's shape).
// Groq/OpenAI wants { type:'function', function:{ name, description, parameters } }.
function toGroqTools(tools) {
  if (!tools || !tools.length) return undefined;
  return tools.map((t) => ({
    type: "function",
    function: {
      name: t.name,
      description: t.description,
      parameters: t.parameters,
    },
  }));
}

// Map our portable {role:'user'|'assistant'} messages to OpenAI chat messages,
// with the system prompt as the first message.
function toMessages(system, messages) {
  const out = [{ role: "system", content: system }];
  for (const m of messages) {
    out.push({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content ?? ""),
    });
  }
  return out;
}

export async function* chat({ system, messages, tools, onToolCall }) {
  const groq = getClient();
  const convo = toMessages(system, messages);
  const groqTools = toGroqTools(tools);

  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    const stream = await groq.chat.completions.create({
      model: MODEL,
      messages: convo,
      temperature: 0.7,
      max_tokens: MAX_TOKENS,
      stream: true,
      ...(groqTools ? { tools: groqTools, tool_choice: "auto" } : {}),
    });

    // Tool-call deltas arrive fragmented across chunks; accumulate them by index.
    const toolCalls = []; // [{ id, name, args }]

    for await (const chunk of stream) {
      const choice = chunk.choices?.[0];
      const delta = choice?.delta;
      if (!delta) continue;

      if (delta.content) yield { type: "text", value: delta.content };

      if (delta.tool_calls) {
        for (const tc of delta.tool_calls) {
          const i = tc.index ?? 0;
          if (!toolCalls[i]) toolCalls[i] = { id: "", name: "", args: "" };
          if (tc.id) toolCalls[i].id = tc.id;
          if (tc.function?.name) toolCalls[i].name += tc.function.name;
          if (tc.function?.arguments) toolCalls[i].args += tc.function.arguments;
        }
      }
    }

    const calls = toolCalls.filter(Boolean);

    // No tool calls -> the assistant's turn is complete.
    if (!calls.length) return;

    // Record the assistant's tool-call turn, execute each call, and feed the
    // results back so the model can produce its final natural-language reply.
    convo.push({
      role: "assistant",
      content: "",
      tool_calls: calls.map((c) => ({
        id: c.id,
        type: "function",
        function: { name: c.name, arguments: c.args || "{}" },
      })),
    });

    for (const c of calls) {
      yield { type: "tool", name: c.name };

      let parsedArgs = {};
      try {
        parsedArgs = c.args ? JSON.parse(c.args) : {};
      } catch {
        parsedArgs = {};
      }

      let result;
      try {
        result = onToolCall
          ? await onToolCall({ name: c.name, args: parsedArgs })
          : { ok: false };
      } catch (err) {
        result = { ok: false, error: String(err?.message || err) };
      }

      convo.push({
        role: "tool",
        tool_call_id: c.id,
        content: JSON.stringify(result || { ok: true }),
      });
    }
  }

  // Tool-round budget exhausted while the model still wanted to call tools
  // (e.g. a tool kept failing and it retried). Make one final pass WITHOUT
  // tools so the visitor always gets a closing reply instead of a blank bubble.
  const finalStream = await groq.chat.completions.create({
    model: MODEL,
    messages: convo,
    temperature: 0.7,
    max_tokens: MAX_TOKENS,
    stream: true,
  });
  for await (const chunk of finalStream) {
    const t = chunk.choices?.[0]?.delta?.content;
    if (t) yield { type: "text", value: t };
  }
}
