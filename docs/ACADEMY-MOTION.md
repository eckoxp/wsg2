# Academy motion design
- Public layout mounts `AcademyMotion` once. It is progressive enhancement: content is visible server-side and without JavaScript.
- GSAP/ScrollTrigger are existing dependencies. Entrances are one-shot and content-aware: masked headings, paragraph movement, staggered cards and icon accents, optional masked images and scroll-synced 1.05→1 image depth. No new pinning, no Lenis or wheel interception; native input is preserved.
- Hero remains autoplaying, muted and looping. No text is split into letters; explicit hero lines are intact Arabic phrases.
- Smaller/coarse pointer displays use reduced durations/distances; user reduced-motion preference disables the system. Reinitialization on route or media changes reverts animation instances, observers, inline styles and listeners.
- Real numeric metrics can opt into count-up by setting `data-wsg-count="123"` on the numeric text element only. Existing 01/02/03 ordinal labels are not statistics and remain unchanged.
- Service cards are semantic single anchors, support keyboard focus, equal heights, 32px padding and swipe click suppression; the news carousel remains unchanged in content.
- Reproducible local tests: `WSG_TEST_BASE=http://127.0.0.1:3283 WSG_CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npx playwright test tests/academy-motion.spec.ts`. Test server is local; no production form submission.
- Deployment is reserved to Yusuf in VS Code. No push or deploy was performed.
