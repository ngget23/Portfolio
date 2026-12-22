import { diagram, figure, head, list, section, status, table, tags } from '../ui.mjs';
import { action, booking, inference, isolation, phone } from '../diagrams.mjs';

const crumb = '<p class="crumb"><a href="/projects/">Projects</a></p>';

function study({ slug, name, lede, state, description, intro = '', parts }) {
  const titles = ['Overview', 'Problem', 'My contribution', 'Architecture', 'Challenges', 'Decisions', 'Technologies', 'Testing', 'Verified results', 'Limitations', 'Status', 'Next'];
  return {
    path: `projects/${slug}/`, title: name, description,
    body: `<header class="page-head wrap">${crumb}<h1>${name}</h1><p class="lede">${lede}</p>${status(state)}${intro}</header>
${titles.map((t, i) => section(t.toLowerCase().replaceAll(' ', '-'), t, parts[i])).join('\n')}`,
  };
}

export const callwise = study({
  slug: 'callwise', name: 'CallWise', state: 'dev',
  description: 'CallWise case study: the live site and demo inbox, a phone intake prototype and a booking engine.',
  lede: 'An AI receptionist for businesses that cannot always answer the phone. This page only describes code I can show evidence for.',
  parts: [
    `<p>CallWise is meant to answer a business’s calls, book appointments and take messages. The work shown here is in three <strong>separate codebases</strong> that are not yet joined into one product.</p>
${table('What exists today', ['Piece', 'What it does', 'State'], [
  ['Product site and demo inbox', 'Public site, sample call, demo requests, private lead follow-up', status('live')],
  ['Phone intake prototype', 'Holds a structured registration call over Twilio', status('prototype')],
  ['Booking engine', 'Availability, booking and reminders, in Nova Web Co.’s backend', status('tested')],
])}
${figure('/assets/img/callwise-home.png', 'CallWise home page with a red 3D telephone', 'The product site, captured from a local run.')}`,
    `<p>A small business loses the caller it cannot pick up. A receptionist that helps has to be trusted with two things: what the caller actually said, and what was actually booked. Sounding fluent while getting either wrong is worse than voicemail.</p>`,
    `<p>These are my repositories and product. I work with AI coding agents, and commit trailers record where Claude co-wrote code: 3 of 7 commits on the site and 13 of 19 on the intake prototype.</p>`,
    `<h3>Live: site and demo-request inbox</h3>
${list([
  'Node with its built-in SQLite and no third-party runtime packages; deployed on Railway with a persistent volume.',
  'The demo form works without JavaScript and has validation, a honeypot, rate limiting and a 15-minute duplicate check done in one SQL statement.',
  'The inbox needs a long admin key compared in constant time, uses a host-only HttpOnly SameSite cookie, sets a content security policy and rejects edits made against a stale version.',
])}
${figure('/assets/img/callwise-inbox.png', 'Demo request inbox listing sample leads with a follow-up stage for each', 'The private inbox, run locally with invented sample leads.')}
<h3>Prototype: the phone conversation</h3>
<div class="hero-diagram">${diagram(phone)}</div>
<h3>Tested: booking</h3>
${diagram(booking)}`,
    `${list([
  '<strong>Recognition is confident when wrong.</strong> The prototype reads every value back and stores only what the caller confirms.',
  '<strong>Dates are ambiguous out loud.</strong> It asks for month, day and four-digit year, accepts digits or words, and rejects impossible, future and two-digit-year dates.',
  '<strong>Some voice limits belong to the provider.</strong> Speaking rate could not be changed with the voice in use, and barge-in is disabled.',
  '<strong>Availability goes stale.</strong> The booking engine revalidates at the moment of booking and offers nothing if the calendar cannot be read.',
])}`,
    `${list([
  '<strong>No language model in the first conversation engine.</strong> Intake has a fixed set of questions, so predictability matters more than range. It cannot answer general questions, and that is the trade.',
  '<strong>Put the last guard in the database.</strong> A trigger blocks false completion; a unique index blocks a second booking at the same start time.',
  '<strong>Keep the public site small.</strong> Zero runtime packages means little to patch for a form and an inbox.',
  '<strong>Email follow-up stays manual</strong> until there is a reason to automate it.',
])}`,
    tags(['Node.js', 'SQLite', 'Python', 'FastAPI', 'Twilio Voice', 'ConversationRelay', 'Deepgram Nova-3', 'TypeScript', 'PostgreSQL', 'Google Calendar API', 'Railway']),
    `<p>The site tests cover the request flow and the inbox. The prototype tests drive the conversation and the Twilio adapter locally, including complete registrations in a row. The booking tests run against an embedded PostgreSQL.</p>`,
    `${table('Test suites run on 22 December 2026', ['Codebase', 'Result'], [
  ['Product site and inbox', '12 of 12 passing'],
  ['Phone intake prototype', '83 of 83 passing'],
  ['Booking engine and marketing backend', '132 of 132 passing'],
])}
<p>There are no customer, call-volume or accuracy figures, because I have none to report.</p>`,
    `${list([
  'The three pieces are not connected. No code shown here lets a caller book an appointment by phone.',
  'The product site describes what CallWise is being built to do. The code on this page does not yet do all of it.',
  'The intake prototype is not authorised for real patients or real personal data, and its live-call acceptance bar is not met.',
  'Booking: overlapping times with different starts are not blocked by the database, a lost race surfaces as a raw error, and rescheduling is not atomic.',
  'Not shown as built: multi-tenant accounts and tenant isolation, a language-model conversation engine, industry templates, onboarding, billing and usage metering, backup and recovery, and escalation on a production line.',
])}`,
    `<p>The product site and inbox are deployed at <a href="https://callwise.novawebco.space">callwise.novawebco.space</a>. The receptionist itself is in development.</p>`,
    `${list([
  'Make rescheduling one transaction and replace the start-time index with an overlap constraint.',
  'Connect the conversation to the booking engine behind one interface.',
  'Design tenant isolation before a second business touches the system.',
  'Complete live-call acceptance testing before any real caller.',
])}`,
  ],
});

export const zeus = study({
  slug: 'zeus', name: 'Zeus', state: 'dev',
  description: 'Zeus case study: a local-first assistant with permissions, an action ledger and independent verification.',
  lede: 'A personal assistant and task orchestrator built around one question: how would I know it really did that?',
  parts: [
    `<p>Zeus takes a goal, plans steps, runs tools under permissions and has each result checked. It runs on my own machine with local models, with a separate control plane for remote access.</p>
${figure('/assets/img/zeus.png', 'Zeus dashboard with chat and a three-dimensional memory view', 'The dashboard running locally with no model connected.')}`,
    '<p>Agents that can edit files and run commands can also do the wrong thing, do it twice after a crash, or report success that never happened.</p>',
    '<p>My project. 35 commits between August and September 2026: 26 under my account and 9 authored by Claude, with agent co-authorship noted on 22 commits.</p>',
    `<p>A local worker does the work. A small control plane, reached over a secure WebSocket with enrolment tokens, lets me talk to it remotely. State lives in SQLite.</p>
${diagram(action)}${diagram(isolation)}${diagram(inference)}`,
    `${list([
  '<strong>Crash recovery.</strong> A side effect can land just before the process dies. The executor checks for an existing effect before repeating it.',
  '<strong>Verifier contamination.</strong> A checker that reads the builder’s explanation tends to agree with it, so it is never given one.',
  '<strong>Small local models.</strong> Some print tool calls as plain text; the provider recovers them.',
  '<strong>Containment.</strong> Comparing path strings is not enough when symlinks exist.',
])}`,
    `${list([
  'One chokepoint for orchestrator tools, so permissions cannot be skipped by a new agent.',
  'Risk tiers decide who must approve. Critical actions are out of reach for agents entirely.',
  '“Inconclusive” is a real verdict that escalates to me.',
  'Routing asks for a capability, never a model name, so models can be swapped.',
])}`,
    tags(['TypeScript', 'Node.js', 'SQLite (WAL)', 'Next.js', 'WebSockets', 'Ollama', 'OpenAI-compatible APIs', 'GitHub Actions', 'Railway']),
    '<p>Node’s built-in test runner across policy, executor, ledger, verifier and providers, with continuous integration on GitHub Actions. One test asserts that no builder narrative reaches the verifier.</p>',
    '<p>450 of 450 tests passed when run on 22 December 2026. I have not published benchmarks for model speed or accuracy.</p>',
    `${list([
  'The chat interface has its own tools and guards. Its actions do not go through the policy engine described above.',
  'Speech output exists; speech recognition, phone or chat-app access, timers and reminders are not implemented.',
  'Built for one owner. It is not a multi-user product.',
  'Verification can only check criteria that were written down.',
])}`,
    '<p>In development. The source is private.</p>',
    `${list([
  'Bring chat actions under the same chokepoint as orchestrator actions.',
  'Measure local model behaviour with a repeatable evaluation.',
  'Add voice input with explicit handling for pauses and repeated words.',
])}`,
  ],
});

export const nova = study({
  slug: 'nova-web-co', name: 'Nova Web Co.', state: 'live',
  description: 'Nova Web Co. case study: the studio site, callback flow, lead inbox and booking backend.',
  lede: 'The web studio I founded. Its own site and tooling are where I practise running software that real visitors use.',
  parts: [
    `<p>Nova Web Co. designs and builds websites for businesses. This study covers Nova’s own systems. Client work is left out here because I have not recorded permission to feature it in this portfolio.</p>
${figure('/assets/img/nova-home.png', 'Nova Web Co. home page with a blue 3D computer', 'The studio home page, captured from a local build.')}`,
    '<p>A studio needs enquiries to arrive, be noticed quickly and be called back at a time that means the same thing to both people.</p>',
    '<p>Founder and developer. The main site repository has 79 commits from March to December 2026, built with help from AI coding agents.</p>',
    `${list([
  'A multi-page site in plain HTML, CSS and JavaScript, built with Vite and deployed on Vercel.',
  'Serverless functions store enquiries in Upstash Redis and send a Twilio text alert.',
  'Callback times are computed by one module shared by browser and server, so both agree across time zones and daylight saving.',
  'A private inbox with no default password, plus a privacy page.',
  'Separately, a TypeScript and PostgreSQL backend with booking, idempotent reminders, a shadow mode that records without acting and a governor that limits automated actions.',
])}
${diagram(booking)}`,
    `${list([
  '<strong>Time zones change.</strong> Clock rules are data that governments edit. Updated rules for British Columbia have left two of my older tests expecting the previous times, which I need to fix.',
  '<strong>Running automation safely.</strong> Shadow mode lets a rule run and be inspected before it is allowed to send anything.',
])}`,
    `${list([
  'Plain web files for the public site: fast, and nothing to hydrate.',
  'Embedded PostgreSQL for development, so database behaviour is real in tests.',
  'No slots are offered when the calendar cannot be read.',
])}`,
    tags(['HTML', 'CSS', 'JavaScript', 'Vite', 'Vercel Functions', 'Upstash Redis', 'Twilio SMS', 'Express', 'TypeScript', 'PostgreSQL', 'Playwright']),
    '<p>Node’s test runner for the site’s functions, Playwright for browser checks and Vitest for the backend.</p>',
    `${table('Run on 22 December 2026', ['Suite', 'Result'], [
  ['Marketing and booking backend', '132 of 132 passing'],
  ['Studio site unit tests', '31 of 33 passing; 2 expect outdated time-zone rules'],
])}`,
    `${list([
  'The booking backend is not running in production.',
  'It passes the organisation identifier from the caller behind a single shared admin key. That is not tenant isolation.',
  'It does not yet block overlapping bookings with different start times, and rescheduling is not atomic.',
])}`,
    '<p>The studio site is live at <a href="https://novawebco.space">novawebco.space</a>. The backend is in development.</p>',
    `${list(['Fix the two time-zone tests.', 'Harden booking as described in <a href="/notes/double-bookings/">the booking note</a>.', 'Add per-organisation authentication before the backend serves anyone else.'])}`,
  ],
});

export const carry = study({
  slug: 'carry-a-cake', name: 'Carry a Cake', state: 'unpublished',
  description: 'Carry a Cake case study: a server-authoritative Roblox game with offline tests.',
  lede: 'A Roblox game about carrying a wobbling stack of cake past moving hazards, engineered so its rules can be tested from a command line.',
  parts: [
    '<p>Players collect layers, cross a hazard course and bank what survives. The server decides what happened; clients draw it.</p>',
    '<p>Games that trust the client get exploited, and game rules that only run inside the editor get tested rarely.</p>',
    '<p>My project, built with Claude Code as a coding agent: all 89 commits (October to November 2026) are co-authored. It also uses third-party components, including ProfileService for saving and a licensed UI pack, which are not my work.</p>',
    `${list([
  'Shared pure modules for cake maths, hazards and protocol, used by server and client alike.',
  'Server modules for saving, the economy, run logic and movement checks, separated from the services that touch the engine.',
  'Course layout as data: server geometry, client animation and tests all read the same source.',
  'A written contract document listing module names, functions, remote shapes and saved data before code depends on them.',
])}`,
    `${list([
  '<strong>Hazard fairness.</strong> Specs simulate hazard windows over time instead of hoping a play session hits them.',
  '<strong>Engine behaviour offline.</strong> The sandbox has to reproduce details such as how coordinate frames face, or tests pass for the wrong reason.',
])}`,
    `${list([
  'Server authority with explicit movement checks.',
  'Strict Luau typing in modules.',
  'Test the built place file, not just source files.',
])}`,
    tags(['Luau', 'Rojo', 'Lune', 'ProfileService', 'Python (Studio bridge tests)', 'Blender']),
    '<p>Offline specs run the built place in a Lune sandbox. A second set of scripts drives play tests inside Studio. See <a href="/notes/testing-game-rules/">the testing note</a>.</p>',
    '<p>744 offline tests passed, none failed, across 47 spec files, run on 22 December 2026. The non-generated source is about 55,000 lines of Luau.</p>',
    `${list(['Unpublished, so there are no players, visits or revenue.', 'Studio play tests were not re-run for this portfolio.', 'Offline tests cannot judge feel, latency or phone performance.'])}`,
    '<p>Unpublished. The source is private.</p>',
    '<p>Play-test on real devices, then decide whether to publish.</p>',
  ],
});

export const automation = {
  path: 'projects/automation/', title: 'Automation and developer tools',
  description: 'Smaller automation projects: a media pipeline, bots and integrations.',
  body: `${head('Automation and developer tools', 'Smaller projects. Test counts are from runs on 22 December 2026.', crumb)}
<div class="wrap">${table('Tools', ['Project', 'What it does', 'Tests', 'State'], [
  ['Creator pipeline', 'Command-line media indexing with stable IDs, duplicate detection, contact sheets, a job worker for n8n and a small edit-plan language. Works offline.', '280 passing, 1 skipped', status('tested')],
  ['Instagram auto-reply', 'Replies to messages through the platform API. Runs in dry-run mode, so it sends nothing; setup is incomplete.', '59 passing', status('dev')],
  ['Release announcement bot', 'Polls a YouTube feed every two minutes and posts new videos to Discord, keeping state in an atomically written file.', 'None', status('live')],
  ['AETHER', 'A dashboard experiment running entirely on demonstration data.', '96 passing', status('prototype')],
])}
<p>The source for these is private.</p></div>`,
};
