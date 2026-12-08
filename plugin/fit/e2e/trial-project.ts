// The fixed project of the first build trial (SPEC.md section 2.11): the plain start, six Decisions that each differ from the start,
// one reason in the owner's words, and the sample content. A fixed project and a fixed time make the same seven files every day.
import { createProject, pick, setReason, type Project } from '@refraction/core';

const WHEN = '2026-11-16T09:00:00.000Z';

/** The six Decisions: Step, then Option. Each Option differs from the Step's start, so that a builder cannot pass by ignoring the files. */
export const TRIAL_DECISIONS: readonly (readonly [string, string])[] = [
  ['nav', 'top-centered'],
  ['hero', 'split-media'],
  ['density', 'comfortable'],
  ['typeface', 'warm-editorial'],
  ['accent', 'forest'],
  ['radius', 'soft'],
];

/** `a11y` is the setting “Use by people with disabilities” (it was called “Contrast checks”); trials 001 and 002 ran with the start's setting, trial 003 with “Include, and fix colors” (so that the Floors for people with disabilities are written). */
export function trialProject(a11y?: Project['a11y']): Project {
  // The trials ran when a new project started at “Leave out, but list weak colors”; since decision D96 it starts at “Include, and fix colors”, so the setting is named here.
  let project: Project = { ...createProject('Harbor Street Dental trial'), a11y: a11y ?? 'advise' };
  for (const [step, option] of TRIAL_DECISIONS) project = pick(project, step, option, WHEN);
  return setReason(project, 'accent', 'A calm green, so that the practice does not feel clinical.');
}
