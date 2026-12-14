# CLAUDE.md

Personal portfolio for Wayne Austria, a self-taught developer. It should feel like a real person made it: quiet, editorial, dark by default, with a few interactions that are worth having.

## Before every task

1. Read [BLUEPRINT.md](BLUEPRINT.md). It holds the design, architecture, project facts, tasks and progress.
2. Check the decision log. **Proposed** is not **Approved**.
3. If the request and the blueprint disagree, stop and ask.

## Approval workflow

Wayne controls the pace. This matters more than speed.

1. Say what you will implement, which files you expect to touch, and the expected result.
2. Wait for approval, then do only that task. If Wayne's message already names the task and tells you to start, that is the approval: state the scope briefly and begin.
3. Verify it, using the checks in BLUEPRINT.md section 11.
4. Report what changed, including anything that failed or was skipped.
5. Update BLUEPRINT.md (checkbox, decisions, progress log), and README.md if setup or features changed.
6. Stop. Never start the next task on your own.

Also:
- Do not combine unrelated tasks or widen the scope. Suggest extras instead.
- If a task shows that the blueprint needs a significant change, stop and explain first.
- Ask before adding any dependency that BLUEPRINT.md section 8 does not list.
- Never commit, push or deploy. Wayne does all three.

## Design rules

The idea is "made for someone". The site stays charcoal, off-white and lime. Other colour comes only from project mats.

Never use:
- Gradients, blobs, glows, floating shapes or floating icons.
- Glass effects, shadows, pills or heavily rounded cards.
- Card grids, SaaS landing page layouts or logo walls.
- Skill bars, percentages or invented numbers.
- Loading screens, auto-rotating content, or text that stays hidden until an animation runs.
- Scroll effects outside the motion rules in BLUEPRINT.md section 7. One effect per section.
- Code, pictures, wording or signature details from the reference sites (D44, D48). Follow its layout and behaviour only.
- Uppercase labels above every heading, or monospace as decoration.

Always:
- Give each section its own composition. Use type, spacing and borders first.
- Give every animation a purpose, using the shared durations and easing.
- Design light mode on purpose. Lime is never text or a thin line on a light background.
- Keep information available without hover. Anything the project ring shows by scrolling or hovering must also work by keyboard and touch.
- Keep the native cursor visible.

## Writing rules

For everything a visitor reads:
- Short, plain, natural sentences, in first person.
- No em dashes.
- No jargon. Say what something does for the person using it.
- No corporate or stock phrases, such as "turning ideas into reality", "passionate developer" or "digital experiences".
- No invented features, numbers, users, clients or achievements. Claims must be supported by BLUEPRINT.md section 3 or confirmed by Wayne.

## Privacy rules

- Two projects were made for a real person. Show demo content only. No names, photos, or links to their live sites or repositories. Do not write those details in this repository either.
- Never publish screenshots showing real users, their messages, names or faces.
- B2B Billiards is a concept for a real hall. Never suggest the hall hired Wayne.
- Only publish the email address and links listed in BLUEPRINT.md section 3. Ask before adding others.

## Stack

React, Vite, JavaScript, Tailwind CSS 4, React Router DOM, Framer Motion, React Tooltip, and Lenis for smooth scrolling (from task R5). Reasons are in BLUEPRINT.md section 8.

No GSAP, Zustand, Immer, TypeScript, icon library or PWA package without a new approved decision.

## Code conventions

- Function components. One component per file, named like the file.
- `features/` for page sections, `components/` for shared parts, `data/` for copy and facts. No project copy inside components, except the long text of the project stories.
- Colours come from tokens through Tailwind utilities. No hex values in components and no `dark:` classes. Mat colours live in `data/projects.js`.
- Animation values come from `lib/motion.js`. Every animation respects reduced motion.
- Values that change on every frame use motion values, not React state.
- Semantic HTML first: real buttons, links, headings, lists and tables. Add ARIA only where HTML is not enough.
- Every image has dimensions and useful alt text.
- Keep files small. Add an abstraction when something is used twice, not before.
- Comments explain why, not what.

## Documents

| File | Purpose |
|---|---|
| CLAUDE.md | How to work on this project |
| BLUEPRINT.md | What to build, why, and current progress |
| README.md | What exists and how to run it. Never list a feature before it works |
