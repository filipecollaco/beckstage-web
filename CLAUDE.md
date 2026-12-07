# CLAUDE.md

Marketing site for Beckstage (https://beckstage.music). See `README.md` for
structure, commands and deploy.

- Copy lives in `src/data/site.ts` only. Don't hardcode strings in components.
- The site says *booking agents* and *agents* where the copy does (the old
  "never agency" rule was lifted for the site, briefing of 2026-12). The
  pictures of the app carry the app's own strings.
- `src/data/legal.ts` is approved legal text: verbatim, not product copy (the
  "agency" rule doesn't apply). Change it only from a lawyer-reviewed revision.
- Never list a plan feature that doesn't exist in the app; paid plans only lift
  the Free limits.
- Orange buttons always carry white text.
- Keep it static: interactive parts are React islands (`client:load` for what
  must work at once, like /pricing's switch and tabs; `client:idle` for the
  rest, like One show). Every word is in the HTML without script.
- The pictures of the app (`src/components/app/`) follow beckstage-fe's real
  screens and tokens, with the example show (`SHOW` in `site.ts`). Don't draw
  a screen or a feature the app doesn't have. Don't add a framework, a CSS
  library or analytics without asking.
- Verify at 390, 820, 1024 and 1320 wide before pushing; a push to `main`
  publishes.
