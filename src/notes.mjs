import { code, list } from './ui.mjs';

// Code samples are written for these articles. They are not copied from private projects.
export const notes = [
  {
    slug: 'double-bookings',
    title: 'Checking the slot is free is not enough',
    summary: 'Where double bookings come from, what the database has to enforce, and two gaps I found in my own booking code.',
    body: `
<p>The obvious way to book an appointment is to look for a conflict and, if there is none, insert a row. It works in every manual test, because a person testing by hand never sends two requests at the same instant.</p>
<h2>The race</h2>
${code(`
request A: is 10:00 free?  -> yes
request B: is 10:00 free?  -> yes
request A: insert 10:00    -> ok
request B: insert 10:00    -> ok   (double booked)
`)}
<p>No amount of care in application code closes this gap on its own, because the check and the write are two separate moments. The database is the one place that sees both requests, so the rule belongs there.</p>
<h2>A unique index, and what it cannot do</h2>
<p>A partial unique index covers the simplest case cheaply:</p>
${code(`
CREATE UNIQUE INDEX one_live_booking_per_start
  ON appointments (organization_id, start_at)
  WHERE status IN ('pending', 'booked', 'confirmed');
`)}
<p>It is partial so that a cancelled appointment does not block its old slot forever. This is the guard the booking engine in my Nova Web Co. backend uses, and writing this up made its limit plain: it compares start times only. A 10:00 to 11:00 booking and a 10:30 to 11:30 booking both pass. In PostgreSQL, the rule that matches the real requirement is an exclusion constraint over a time range:</p>
${code(`
CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE appointments ADD CONSTRAINT no_overlap
  EXCLUDE USING gist (
    resource_id WITH =,
    tstzrange(start_at, end_at, '[)') WITH &&
  ) WHERE (status <> 'cancelled');
`)}
<p>The <code>[)</code> bounds matter: they let one appointment end at 11:00 and the next begin at 11:00.</p>
<h2>Three details around the constraint</h2>
${list([
  '<strong>Retries.</strong> A network timeout makes a client send the same booking again. An idempotency key, checked before availability, returns the original result. Checked after, the retry sees its own booking and reports a conflict.',
  '<strong>Losing the race.</strong> The constraint will fire. Catch that specific error and turn it into “that time was just taken, here are others”, not a server error.',
  '<strong>Rescheduling.</strong> Cancelling the old slot and then booking the new one can leave the customer with neither. Do both in one transaction. My engine currently does them in sequence; it is on the fix list.',
])}
<h2>Test it like the failure happens</h2>
<p>Send the two requests concurrently and assert that exactly one succeeds. Then repeat for overlaps, retries, a failed reschedule and an unreachable calendar. A booking system that only has sequential tests has not been tested for the bug people notice.</p>`,
  },
  {
    slug: 'claims-and-evidence',
    title: 'An assistant saying “done” is not evidence',
    summary: 'How Zeus separates what a model says it did from what actually happened.',
    body: `
<p>A language model can write “I updated the file and the tests pass” without having done either. It is producing a likely sentence, not reporting a log. If the program around it treats that sentence as fact, the mistake becomes the user’s problem.</p>
<h2>Keep a ledger the model cannot write to</h2>
<p>In Zeus, every tool call goes through one function. It records the call as pending before the side effect, runs it under a timeout, validates the output and stores the outcome. Success is a row the program wrote, not a phrase the model produced.</p>
${code(`
const row = ledger.begin(call);            // recorded before anything happens
try {
  const output = await withTimeout(tool.run(call.input), tool.timeoutMs);
  ledger.succeed(row, tool.output.parse(output));
} catch (error) {
  ledger.fail(row, redact(error));
}
`)}
<h2>Verify with a second party that has not heard the story</h2>
<p>A ledger proves a command ran. It does not prove the goal was met. Zeus gives each step success criteria, then has a read-only verifier check them. The verifier receives the criteria and the project. It is deliberately not given the builder’s result, narrative or transcript, so it cannot be talked into agreeing.</p>
<h2>Allow “I don’t know”</h2>
<p>A check has three answers: pass, fail and inconclusive. A missing tool, an empty criteria list or an unreadable result is inconclusive, and that escalates to the person. Folding it into pass is how false completions get back in.</p>
<h2>Crashes are the awkward case</h2>
<p>If the process dies after sending an email and before writing “sent”, replaying the step sends it twice. An idempotency key covers most of this; for the rest, a tool can offer a check that looks at the world and answers whether the effect already exists.</p>
<h2>What this does not solve</h2>
${list([
  'Verification is only as good as the criteria. “A file exists” says nothing about whether it is correct.',
  'It covers the orchestrator’s tool path. The chat interface in the same project has separate, simpler guards, and I do not claim the ledger covers it.',
  'It makes false claims detectable. It does not stop a model from writing them.',
])}`,
  },
  {
    slug: 'confirmed-intake',
    title: 'A phone intake that never guesses',
    summary: 'Why the first voice prototype used a state machine and no language model.',
    body: `
<p>Registration intake asks for twelve specific things. A wrong digit in a date of birth is worse than a slow call. So the first prototype used no language model at all: a state machine chose every question and decided what counted as an answer.</p>
<h2>State decides meaning</h2>
<p>“Yes” after “is that correct?” confirms a value. “Yes” in the middle of spelling a phone number is noise. Because the machine knows which state it is in, the same word cannot drift into the wrong field.</p>
${code(`
if state is CONFIRM:
    if heard is yes:  save(pending); go to next question
    if heard is no:   discard(pending); ask again
    else:             ask yes or no
`)}
<h2>Read back, then persist</h2>
<p>Speech recognition is confident even when it is wrong. Every value is read back and only a confirmed value is stored. The database also refuses to mark a record complete when it is not, so a bug in the conversation code cannot quietly claim success.</p>
<h2>Bound the retries</h2>
<p>Asking a caller to repeat their name five times is not persistence, it is a broken product. Names get one normal ask and one slower repeat, then the call moves to a callback path. The system never fills a gap with its best guess.</p>
<h2>Limits I could not engineer away</h2>
${list([
  'Speaking rate could not be changed with the voice provider in use, and no fake pauses were added to hide it.',
  'Barge-in stays disabled, so callers hear a whole confirmation before answering.',
  'It is a test prototype with fake data. The acceptance bar of consecutive successful real calls has not been met, and it is not a production system.',
])}`,
  },
  {
    slug: 'testing-game-rules',
    title: 'Testing Roblox game rules without opening Studio',
    summary: 'Keeping the rules pure enough that a command-line runtime can run them.',
    body: `
<p>Play-testing a Roblox game by hand is slow, and it rarely reaches the awkward moments: a hazard that hits during the last frame of a jump, or a save loaded from an older version. In Carry a Cake I wanted those checked on every change.</p>
<h2>Separate rules from the engine</h2>
<p>Scoring, the economy, movement checks and run state live in modules that take plain values and return plain values. They create no parts and connect no events. Services wrap them and do the engine work.</p>
${code(`
-- pure: no engine objects, easy to test
local function bank(stack: number, multiplier: number): number
    return math.floor(stack * multiplier + 0.5)
end
`)}
<h2>Run the built place offline</h2>
<p>The project is built with Rojo into a place file. A small sandbox in Lune, a standalone Luau runtime, loads that file, provides the engine behaviour the modules need and runs the specs. Testing the built file, not loose sources, also catches mistakes in how the project is assembled.</p>
<h2>One source of positions</h2>
<p>The course layout is data. The server builds geometry from it, clients animate hazards from it and tests check against it. Nothing reads positions back from parts, and a spec confirms the built world agrees with the data.</p>
<h2>What offline tests cannot tell you</h2>
<p>Whether it is fun, how it feels on a phone, and how real physics and latency behave. Those need Studio and real players. The game is unpublished, so it has had neither players nor production traffic.</p>`,
  },
];
