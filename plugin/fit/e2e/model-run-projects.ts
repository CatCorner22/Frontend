// The three fixed projects of the model runs (decision D106; SPEC.md section 2.35). A model run builds each project twice with the
// building model and measures every build, so that a model that builds worse shows as higher deviation counts (row SW-A5-08).
// The projects never change: a run compares with the runs before it only while the projects stay the same. A change of the
// Studio's rules can still change the files that a project writes; each run therefore keeps the files that its builder received.
import { applyDirection, createProject, pick, type Project } from '@refraction/core';
import { trialProject } from './trial-project.ts';

const WHEN = '2026-12-18T09:00:00.000Z';

/** The id of each project, its folder name in a run, and what it is for. */
export const MODEL_RUN_PROJECTS: readonly { id: string; what: string; project: () => Project }[] = [
  // The project of build trial 001, so that the runs carry on from that first measurement.
  { id: 'dental-light', what: 'The project of build trial 001: the plain start, six Decisions, one reason, the sample texts, the Floor for people with disabilities left out (weak colors listed).', project: () => trialProject('advise') },
  // The same design with the Floor for people with disabilities written, so that contrast is required and every Floor is read.
  { id: 'dental-floors', what: 'The same design with “Include, and fix colors”: every Floor is written and contrast is required.', project: () => trialProject('enforce') },
  // Another Direction: a dark page, so that a builder that falls back to light defaults shows in the color counts.
  { id: 'night-direction', what: 'The Direction “Midnight Aurora” (a dark page) with two Decisions, and “Include, and fix colors”.', project: () => pick(pick(applyDirection(createProject('Night direction model run'), 'midnight-aurora'), 'nav', 'side-rail', WHEN), 'radius', 'soft', WHEN) },
];

/** How many times each project is built in one run. */
export const BUILDS_PER_PROJECT = 2;
