// Every step here was checked against source code. Keep it that way.
export const phone = {
  id: 'phone', title: 'A phone call through the intake prototype',
  note: 'Earlier CallWise-related prototype. Test data only. Not a production phone line.',
  steps: [
    { name: 'Twilio receives the call', what: 'An inbound webhook answers and opens a ConversationRelay WebSocket. The webhook and the handshake both have their Twilio signature validated.', fail: 'A request without a valid signature is rejected.' },
    { name: 'Speech becomes text', what: 'ConversationRelay transcribes with Deepgram Nova-3 and sends each finished turn to a FastAPI adapter.', fail: 'Unusable input counts against a fixed retry limit. Names get two attempts and are never guessed.' },
    { name: 'State machine decides', what: 'Plain Python, no language model. The current state determines which answers are valid and which question comes next.', fail: 'When retries run out, the call moves to the callback or message path.' },
    { name: 'Read back and confirm', what: 'Each captured value is read back. The caller confirms or corrects it, then confirms the whole record at the end.', fail: 'Unconfirmed values are not persisted as registration data.' },
    { name: 'Store in SQLite', what: 'Only confirmed values are written. A database trigger blocks a record from being marked complete when it is not.', fail: 'A hang-up or timeout leaves an incomplete record, never a false completion.' },
  ],
};

export const booking = {
  id: 'booking', title: 'Preventing a double booking',
  note: 'Booking engine in Nova Web Co.’s marketing backend. It is not connected to a phone system.',
  steps: [
    { name: 'Idempotency check', what: 'The request carries a key. If that key already produced an appointment, the same appointment is returned before anything else runs.' },
    { name: 'Compute availability', what: 'Working hours, intersected with calendar free/busy time and the engine’s own appointments.', fail: 'If the calendar cannot be read, no slots are offered.' },
    { name: 'Revalidate the slot', what: 'The requested time is checked again at the moment of booking, not trusted from the earlier offer.', fail: 'The caller is told the slot is no longer available.' },
    { name: 'Database has the last word', what: 'A partial unique index on organisation and start time, over live statuses, rejects a second booking that starts at the same instant.', fail: 'Known gap: the index does not stop two overlapping bookings with different start times, and the loser of a race currently gets a raw constraint error.' },
  ],
};

export const isolation = {
  id: 'isolation', title: 'Keeping one project’s work out of another in Zeus',
  note: 'Project isolation on a single-owner system. This is not multi-tenant SaaS isolation.',
  steps: [
    { name: 'A task names its project', what: 'Work is created against one registered project with its own root directory.' },
    { name: 'Records are filtered by project', what: 'Lookups carry a hard project identifier filter, so one project’s history is not offered as context for another.' },
    { name: 'Paths are resolved', what: 'A requested file path is resolved through symlinks before it is compared with the project root.', fail: 'A path that resolves outside the root is refused.' },
    { name: 'Tool runs inside the root', what: 'Only then does the file or command tool act.' },
  ],
};

export const action = {
  id: 'action', title: 'What has to happen before Zeus says something was done',
  note: 'The orchestrator’s tool path. The separate chat interface has its own, simpler guards.',
  steps: [
    { name: 'Validate the request', what: 'The tool call is checked against the tool’s input schema.', fail: 'Malformed calls never reach a handler.' },
    { name: 'Classify and authorise', what: 'Risk is rated, including risk that depends on the input, then checked against the agent’s allowlist, read-only flag and ceiling. Medium risk needs plan approval; high risk needs approval for the step.', fail: 'The call is denied with a specific code. Critical actions are unreachable for agents.' },
    { name: 'Check for an earlier effect', what: 'An idempotency lookup, plus a check of the world itself, covers the case where a crash happened after the effect but before the record.', fail: 'If the effect already landed, it is not repeated.' },
    { name: 'Record, then act', what: 'A pending row is written before the side effect. The handler runs under a timeout and its output is validated.', fail: 'The outcome is stored as failed with a redacted audit entry.' },
    { name: 'Verify independently', what: 'A read-only verifier receives only the success criteria and the project, never the builder’s account of what it did, and runs its own checks.', fail: 'Verdicts are pass, fail or inconclusive. Inconclusive escalates; it is not treated as success.' },
  ],
};

export const inference = {
  id: 'inference', title: 'Routing a request to a local model',
  note: 'Zeus’s OpenAI-compatible provider, used with Ollama. No performance figures are claimed.',
  steps: [
    { name: 'Ask for a capability', what: 'Code asks for a kind of work, such as planning or a small edit, and never names a model.' },
    { name: 'Route by risk first', what: 'The routing policy treats risk as more important than size: a one-field change to a credential is not a small job.', fail: 'Unstated signals default to the cautious answer.' },
    { name: 'Call the local server', what: 'A provider speaking the OpenAI chat format streams from Ollama or any compatible server.' },
    { name: 'Recover tool calls', what: 'Some local model templates print a tool call as ordinary text. The provider parses that shape back into a structured call.', fail: 'Text that does not parse stays text and no tool runs from it.' },
  ],
};
