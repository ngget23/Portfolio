import { home, projects, demos, notFound } from './main.mjs';
import { callwise, zeus, nova, carry, automation } from './cases.mjs';
import { engineering, openSource, about, notesIndex, notePages } from './more.mjs';

export const pages = [
  home, projects, callwise, zeus, nova, carry, automation,
  engineering, openSource, about, notesIndex, ...notePages, demos, notFound,
];
