import { figure, head, status } from '../ui.mjs';

export const featured = [
  {
    href: '/projects/callwise/', name: 'CallWise', kind: 'AI receptionist for businesses that miss calls',
    status: 'dev',
    text: 'A live product site and demo-request inbox, plus the two engineering problems behind a receptionist: holding a reliable phone conversation and never double booking.',
    proof: 'Site and inbox deployed, 12 tests. Intake prototype, 83 tests. The phone product itself is still in development.',
    shot: ['/assets/img/callwise-home.png', 'CallWise home page with the headline “You’re busy. We pick up.” beside a red 3D telephone'],
  },
  {
    href: '/projects/zeus/', name: 'Zeus', kind: 'Local-first assistant and task orchestrator',
    status: 'dev',
    text: 'An assistant that has to show its work: risk-rated permissions, a ledger of every action and a separate verifier that does not trust the agent’s own report.',
    proof: '450 tests passing. Runs with local models through Ollama.',
    shot: ['/assets/img/zeus.png', 'Zeus dashboard with a chat panel beside a three-dimensional memory view'],
  },
  {
    href: '/projects/nova-web-co/', name: 'Nova Web Co.', kind: 'The web studio I founded',
    status: 'live',
    text: 'Its own production site, a callback form that handles time zones correctly, a private lead inbox and a booking backend in development.',
    proof: 'Live at novawebco.space. Marketing backend: 132 tests passing.',
    shot: ['/assets/img/nova-home.png', 'Nova Web Co. home page with the headline “You’re good. Look like it.” beside a blue 3D computer'],
  },
  {
    href: '/projects/carry-a-cake/', name: 'Carry a Cake', kind: 'Server-authoritative Roblox game',
    status: 'unpublished',
    text: 'A Luau codebase built like a service: written module contracts, pure rule modules and an offline test sandbox that runs the built place.',
    proof: '744 offline tests passing across 47 spec files.',
  },
];

const ledger = `<ul class="ledger">${featured.map((p) => `
  <li>
    <div class="solo">
      <h3><a href="${p.href}">${p.name}</a></h3>
      <p>${p.kind}</p>
      ${status(p.status)}
    </div>
    <div>
      <p class="body">${p.text}</p>
      <p class="proof">${p.proof}</p>
      ${p.shot ? figure(p.shot[0], p.shot[1], `<a href="${p.href}">Read the ${p.name} case study</a>`) : `<p><a href="${p.href}">Read the ${p.name} case study</a></p>`}
    </div>
  </li>`).join('')}
</ul>`;

export const home = {
  path: '', title: 'Home',
  description: 'Ademide Adejumo builds AI systems and software that automate real business operations.',
  body: `<div class="hero wrap">
  <h1>Ademide Adejumo</h1>
  <p class="claim">I build AI systems and software that automate real business operations.</p>
  <p class="intro">Self-taught developer and founder of Nova Web Co., based in Canada. I care most about the unglamorous part of automation: what happens when the call is unclear, the slot was just taken or the model claims work it did not do.</p>
  <div class="actions">
    <a class="button" href="/projects/">See the projects</a>
    <a href="https://github.com/ngget23">GitHub</a>
    <a href="#contact">Contact</a>
  </div>
</div>
<section class="wrap" aria-labelledby="featured">
  <h2 id="featured">Selected work</h2>
  ${ledger}
  <p>Smaller tools and bots are collected under <a href="/projects/automation/">automation and developer tools</a>.</p>
</section>
<section class="row wrap" id="contact">
  <h2>Contact</h2>
  <div class="col">
    <p>For website and automation work, use <a href="https://novawebco.space">novawebco.space</a>. For code, find me on <a href="https://github.com/ngget23">GitHub</a>.</p>
  </div>
</section>`,
};

export const projects = {
  path: 'projects/', title: 'Projects',
  description: 'Case studies: CallWise, Zeus, Nova Web Co., Carry a Cake and automation tools.',
  body: `${head('Projects', 'Chosen for engineering depth, not to list every repository. Each one says what runs, what is only tested and what is missing.')}
<div class="wrap"><h2 class="vh">Case studies</h2>${ledger}
<ul class="ledger"><li>
  <div class="solo"><h3><a href="/projects/automation/">Automation and developer tools</a></h3><p>Media pipelines and bots</p></div>
  <div><p class="body">A media-indexing pipeline, a release-announcement bot and a messaging automation that is still in dry run.</p>
  <p><a href="/projects/automation/">Read about the tools</a></p></div>
</li></ul></div>`,
};

const demoList = [
  ['clinic', 'Riverside Family Clinic', 'Appointment request, services and FAQ'],
  ['farm', 'Cedar Ridge CSA Farm', 'Sign-up, pickup options and estimate'],
  ['detailing', 'Capital Mobile Detailing', 'Instant estimate and booking request'],
  ['handyman', 'Ottawa HandyWorks', 'Quote request with job picker'],
  ['bakery', 'Glebe Bakes & Catering', 'Pre-order and pickup scheduling'],
  ['braids', 'Vanier Braids Studio', 'Style picker and booking request'],
  ['tutor', 'Ottawa StudyLab', 'Student intake and schedule request'],
  ['petgroom', 'Paws & Go Grooming', 'Pet profile and booking request'],
  ['chef', 'Ottawa Home Chef', 'Diet intake and menu request'],
  ['snow', 'Nova Snow & Lawn', 'Quote builder and request ticket'],
];

export const demos = {
  path: 'demos/', title: 'Website demos',
  description: 'Ten multi-page demo websites for fictional local businesses.',
  body: `${head('Website demos', 'Ten small multi-page sites for fictional local businesses, built as design and form demos. The businesses are not clients and the forms are demonstrations.')}
<div class="wrap"><ul class="demo-grid">${demoList.map(([slug, name, text]) => `
  <li><a href="/sites/${slug}/index.html"><strong>${name}</strong><span>${text}</span></a></li>`).join('')}
</ul></div>`,
};

export const notFound = {
  path: '404.html', title: 'Page not found', description: 'Page not found.',
  body: head('That page is not here', 'The address may have changed.', '<p><a href="/">Go to the home page</a> or <a href="/projects/">see the projects</a>.</p>'),
};
