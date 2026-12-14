---
name: wayfinder-visual
description: Live visual map and progress tracker for a wayfinder map, as a self-updating HTML page (any agent) or a claude.ai artifact. Use when the user runs /wayfinder-visual create <map> to make one, or when a wayfinder map's Notes say to run "/wayfinder-visual sync" after recording a resolution. Also use for "visualisasi peta wayfinder", "progress wayfinder", "update peta".
---

# Wayfinder visual

A read-only **view** of a wayfinder map, built for big efforts (hundreds of tickets): a tree that grows from a Start node, branches by blocking, and converges through the fog to the destination (ELK layered layout, simple fallback offline). Pan, zoom and pinch with a minimap; far away tickets are status dots, close up they are paper cards. Search, views (all, what's left, takeable now), type filters, click a ticket to light its route. Below: progress chart from daily history, decisions per week, a naive arrival estimate, stuck claims, and lists. Papercraft + neo-brutalism look, light by default with a dark toggle.

**The tracker is the source of truth.** The page is a projection. Every sync re-reads the whole map and rewrites the data, so a missed sync or parallel sessions heal on the next one. Never edit the tracker from this skill except the one Notes line written by `create`.

Read the tracker's "Wayfinding operations" section (`docs/agents/issue-tracker.md`, from `/setup-matt-pocock-skills`) to know how this repo stores the map, children, blocking and claims. No tracker doc: assume local markdown (`.scratch/<effort>/map.md`).

## Targets

The same [template.html](template.html) serves both; it picks its data source itself.

- **file** (default; works with any agent that can write files): the page and a `wayfinder-data.js` beside it, in `docs/wayfinder/<effort>/` (or `.scratch/<effort>/visual/` for a local-markdown tracker). An open page re-reads the data file every 5 s, so it follows each sync without reload. Commit both files and the history lives in git; publish with GitHub Pages for a shareable link.
- **artifact** (Claude with the `claude-artifacts` tools only): a private claude.ai link whose database updates every open tab live. Use it when the user asks for a link or artifact.

[wayfinder-data.js](wayfinder-data.js) in this skill folder is demo data: open template.html beside it to preview. Never copy it into a user's map folder.

## Modes

### `create <map> [file|artifact]`

1. Find the map (issue URL/number, or `.scratch/<effort>/`). Refuse if it has no Destination yet: chart it first with `/wayfinder`.
2. **file:** copy template.html to `<dir>/index.html`. **artifact:** publish template.html as `index.html` (`publish_files` from a copy in the scratchpad or working folder, else `publish_version` with its content), title `Peta wayfinder: <map title>`, icon `map`; then `declare_capabilities` with `{"db":{"rules":[{"path":"","read":"view","write":"admin"}]}}`.
3. Run **sync** once.
4. Add this line to the map's `## Notes` (keep everything else as is):
   `- Visual map: <path or url> (<file|artifact>). After recording each resolution, and after creating or wiring tickets, run /wayfinder-visual sync.`
5. Tell the user where it is. A file page opens by double-click; an artifact is private until shared from claude.ai.

### `sync [map]`

Without an argument, use the map of the current wayfinder session; the target comes from the map's Notes line.

1. Read the map body and **all** its children (open and closed) with the tracker's own commands.
2. Build `meta` and `tickets` (schema below) and today's history point `{date, total, resolved}`: total counts tickets not out of scope, resolved the resolved ones, date is the local `YYYY-MM-DD`.
3. **file:** read the existing `wayfinder-data.js` (if any) to keep its `history`; replace today's point or append it; never rewrite older days. Write the whole file as
   `window.WAYFINDER_DATA = {"meta":{...},"tickets":[...],"history":[...]};`
   with every `<` in the JSON written as `<`. Write to a temp file and rename it over the old one, so an open page never reads half a file.
4. **artifact:** `db_list` collection `tickets` (limit 1000) and `db_get` `map/meta` for existing ids and versions, then `db_write`, at most 50 ops per call, one call at a time, waiting 2 s after a call of many ops: `set` every `tickets/<id>` (with `ifVersion` when it exists), `delete` docs with no ticket any more, `set` `map/meta`, `set` `history/<date>`. On a version conflict, re-read and resend; never drop rows silently.
5. Report in one line: `Peta diperbarui: X/Y keputusan selesai, Z bisa diambil.` plus the path or url.

## Data schema

`meta`
- `title`: map title
- `destination`: the Destination section, one or two lines
- `fog`: array of short strings, one per bullet of **Not yet specified**
- `tracker`: e.g. `GitHub owner/repo#12` or `.scratch/<effort>`
- `syncedAt`: ISO time

`tickets[]` (artifact: one doc per ticket at `tickets/<id>`; ids have no `/`)
- `id` (issue number or file `NN`, as a string), `n` (map order, number), `title` (its name, never a bare id)
- `type`: `research` | `prototype` | `grilling` | `task`, from the `wayfinder:<type>` label or `Type:` line
- `status`: `resolved` (closed with a resolution) | `out` (closed and listed under Out of scope) | `claimed` (open, assigned) | `open`
- `blockedBy`: array of ticket ids (open and closed blockers both; the page works out the frontier)
- `assignee`: login, only when claimed
- `claimedAt`: ISO time it was assigned (GitHub: the latest `assigned` event in `gh api repos/<o>/<r>/issues/<n>/timeline`); leave out if unknown. The page flags claims older than 7 days.
- `question`: the `## Question` text, shortened to two sentences
- `answer`: one-line gist from the map's Decisions so far (or the Out of scope line); empty when open
- `resolvedAt`: date closed, `YYYY-MM-DD`
- `url`: https link to the issue when the tracker has one

`history[]` (artifact: `history/<date>`): `{date, total, resolved}`, one per day.

Text only: no secrets, tokens or personal data beyond assignee logins. Anyone who can open the page or the repo reads all of it.
