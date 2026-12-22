import { diagram, head, list, section, status } from '../ui.mjs';
import { action, booking, inference, isolation, phone } from '../diagrams.mjs';
import { notes } from '../notes.mjs';

export const engineering = {
  path: 'engineering/', title: 'Engineering',
  description: 'Interactive diagrams of call handling, booking, isolation, action validation and local inference.',
  body: `${head('Engineering', 'Five problems, drawn from the code. Choose a step to see what it does and what happens when it fails.')}
${section('calls', 'Phone calls', `<p>From <a href="/projects/callwise/">CallWise</a>.</p><div class="hero-diagram">${diagram(phone)}</div>`)}
${section('booking', 'Booking conflicts', `<p>Longer explanation in <a href="/notes/double-bookings/">the booking note</a>.</p>${diagram(booking)}`)}
${section('isolation', 'Isolation', `<p>I have not built verified multi-tenant isolation, so this shows the project isolation that does exist in <a href="/projects/zeus/">Zeus</a>.</p>${diagram(isolation)}`)}
${section('actions', 'Action validation', diagram(action))}
${section('inference', 'Local inference', diagram(inference))}`,
};

export const openSource = {
  path: 'open-source/', title: 'Open source',
  description: 'An accurate account of my public and open-source work.',
  body: `${head('Open source', 'Public code and open-source software are not the same thing, so here is exactly where I stand.')}
${section('now', 'Today', list([
  'I have no open-source project yet: none of my public repositories carries a licence.',
  'No tagged releases, and no contributions to other people’s projects that I can point to.',
  'Most of my substantial work, including CallWise, Zeus and Carry a Cake, is private and proprietary.',
]))}
${section('public', 'Public code', `<p><a href="https://github.com/ngget23/Portfolio">ngget23/Portfolio</a> holds this site and the <a href="/demos/">website demos</a>. It is publicly readable and unlicensed, which means it is not open source.</p>
<p>Other public repositories on <a href="https://github.com/ngget23">my GitHub</a> are client or practice work and are not presented as projects.</p>`)}
${section('next', 'What I am working toward', `<p>A small test kit for booking correctness: scenarios any booking system can be run against, such as two requests for one slot, a retried request, or a reschedule that fails halfway. ${status('dev')}</p>
<p>It is new code, written separately from my private products. It is not published or licensed yet, so there is nothing to install and no one depending on it.</p>
<p>When it is published, the aim is a clear licence, documentation, examples, continuous integration and room for outside contributions.</p>`)}`,
};

export const about = {
  path: 'about/', title: 'About',
  description: 'About Ademide Adejumo: self-taught developer, student, entrepreneur and founder of Nova Web Co.',
  body: `${head('About', 'I’m Ademide Adejumo, a self-taught developer, student and entrepreneur in Canada, and the founder of Nova Web Co.')}
${section('story', 'How I work', `<p>I learn by building things that have to work for someone: a website a business depends on, a form that must not lose an enquiry, a phone conversation that must not record the wrong date.</p>
<p>That has pulled me from web pages toward the systems behind them: databases that enforce rules, assistants that need permission before acting, and tests that try to break things on purpose.</p>`)}
${section('ai', 'Working with AI', `<p>I build with AI coding agents, mainly Claude Code, and many of my commits say so. They let me take on more than I could type alone. They also make it important to check what actually works, which is why this site shows test results and limitations next to every project.</p>`)}
${section('contact', 'Get in touch', `<p><a href="https://github.com/ngget23">github.com/ngget23</a><br><a href="https://novawebco.space">novawebco.space</a></p>`)}`,
};

export const notesIndex = {
  path: 'notes/', title: 'Engineering notes',
  description: 'Articles on double bookings, verifying assistant actions, phone intake and testing game rules.',
  body: `${head('Engineering notes', 'Written from problems in my own projects, including the parts that are not solved.')}
<div class="wrap"><ul class="cards">${notes.map((n) => `
  <li><h2><a href="/notes/${n.slug}/">${n.title}</a></h2><p>${n.summary}</p></li>`).join('')}
</ul></div>`,
};

export const notePages = notes.map((n) => ({
  path: `notes/${n.slug}/`, title: n.title, description: n.summary,
  body: `<article><header class="page-head wrap"><p class="crumb"><a href="/notes/">Engineering notes</a></p><h1>${n.title}</h1><p class="lede">${n.summary}</p></header>
<div class="wrap prose">${n.body}</div></article>`,
}));
