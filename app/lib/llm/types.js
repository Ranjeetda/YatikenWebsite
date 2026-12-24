// Shared contract every LLM provider in this folder implements.
//
// A provider exports an async generator `chat(opts)` that yields streaming
// parts so the route handler can pipe them to the browser as they arrive.
//
// chat(opts):
//   opts.system     {string}              system instructions (persona + facts)
//   opts.messages   {{role,content}[]}    conversation so far ('user' | 'assistant')
//   opts.tools      {object[]}            function declarations the model may call
//   opts.onToolCall {(call) => Promise<object>}
//                                         executes a tool call, returns a JSON-able
//                                         result that is fed back to the model
//
// yields one of:
//   { type: 'text', value: string }      a chunk of assistant text
//   { type: 'tool', name: string }       a tool was invoked (for UI hints, optional)
//
// Swapping providers = add a sibling file with the same `chat` signature and
// point app/lib/llm/index.js at it via the LLM_PROVIDER env var.

export {};
