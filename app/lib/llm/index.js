// Provider registry. The rest of the app imports `chat` from here and never
// touches a specific provider, so switching LLMs is a one-line env change
// (LLM_PROVIDER) plus adding a sibling file that implements ./types.js.

import { chat as groq } from "./groq";
import { chat as gemini } from "./gemini";

const providers = {
  groq,
  gemini,
  // To add another (e.g. Cerebras, Claude): implement chat() with the same
  // signature in ./<name>.js and register it here.
};

const active = process.env.LLM_PROVIDER || "groq";

export const chat = providers[active] || groq;
export const providerName = providers[active] ? active : "groq";
