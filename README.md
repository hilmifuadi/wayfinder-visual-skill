# wayfinder-visual

A live map and progress tracker for [wayfinder](https://github.com/mattpocock/skills) maps, drawn as a paper-craft tree you can pan, zoom and search.

**[Live demo](https://hilmifuadi.github.io/wayfinder-visual-skill/wayfinder-visual/template.html)** (made-up 100-ticket map)

![Wayfinder visual: a 100-ticket demo map](docs/preview.jpg)

[Bahasa Indonesia](#bahasa-indonesia) · Labels auto-detect your browser language (English or Bahasa Indonesia); the ID/EN button toggles manually.

## What it is

Matt Pocock's `wayfinder` skill plans work too big for one agent session as a map of decision tickets on your issue tracker. This companion skill turns that map into one page:

- **A tree, not a list.** Tickets grow from a *start* node, branch by what blocks what, and converge through the fog to the destination. Layout by [ELK](https://eclipse.dev/elk/).
- **Built for big maps.** Pan, zoom, pinch and a minimap. From far away each ticket is a coloured dot; up close it is a card. Search, filter by type, and switch views: everything, what's left, or what you can take now.
- **Click a ticket to light its route**: everything it waits on and everything it unlocks.
- **A real tracker.** A progress chart from daily history, decisions per week, a rough arrival date, and claims stuck for more than a week.
- **Paper-craft + neo-brutalism**, light by default with a dark toggle.

It only reads your tracker. The tracker stays the source of truth, and every sync re-reads the whole map, so a missed sync heals on the next one.

## Requirements

- The `wayfinder` skill from [mattpocock/skills](https://github.com/mattpocock/skills), and a tracker set up with `/setup-matt-pocock-skills`. Its `research`, `prototype`, `grilling` and `domain-modeling` skills are used by wayfinder itself.
- An agent that loads `SKILL.md` skills (Claude Code, claude.ai, or any agent that can follow the instructions in [SKILL.md](wayfinder-visual/SKILL.md)).

## Install

Claude Code, for all projects:

```sh
git clone https://github.com/hilmifuadi/wayfinder-visual-skill
cp -r wayfinder-visual-skill/wayfinder-visual ~/.claude/skills/
```

claude.ai: zip the `wayfinder-visual` folder and upload it under **Customize → Skills**.

Preview first: open `wayfinder-visual/template.html` in a browser. It shows the bundled 100-ticket demo.

## Use

```text
/wayfinder-visual create <map>            # page + data file in docs/wayfinder/<effort>/
/wayfinder-visual create <map> artifact   # a private claude.ai link instead
/wayfinder-visual sync                    # re-read the map and refresh the page
```

`create` adds one line to the map's **Notes**. Wayfinder already tells every session to follow the skills named there, so each later wayfinder session runs `sync` on its own. Wayfinder itself is not modified.

### Two targets

| | File (default) | claude.ai artifact |
|---|---|---|
| Works with | any agent that can write files | Claude with the artifact tools |
| Update | rewrite `wayfinder-data.js` | database rows |
| Open pages refresh | every 5 s | instantly |
| History | in git, for free | in the artifact |
| Share | commit it, or GitHub Pages | a private link you share from claude.ai |

## Credits and licence

- Companion to [wayfinder](https://github.com/mattpocock/skills) by Matt Pocock (MIT). None of its code is copied here.
- Layout by [elkjs](https://github.com/kieler/elkjs) (EPL-2.0), loaded from a CDN at runtime. Fonts Bricolage Grotesque, Lexend and Caveat from Google Fonts (OFL).
- The demo data is made up.
- [MIT](LICENSE).

---

## Bahasa Indonesia

Peta hidup sekaligus tracker progres untuk peta [wayfinder](https://github.com/mattpocock/skills), digambar sebagai pohon kertas tempel yang bisa digeser, di-zoom, dan dicari.

**Isinya apa:**
- Tiket tumbuh dari titik *mulai*, bercabang mengikuti siapa memblokir siapa, lalu menyatu lewat kabut ke tujuan.
- Kuat untuk peta besar: dari jauh tiap tiket jadi titik warna, didekati jadi kartu. Ada peta mini, pencarian, filter, dan tampilan *Semua / Sisa jalan / Bisa diambil*.
- Klik satu tiket, rutenya menyala: apa yang ditunggu dan apa yang dibukanya.
- Tracker beneran: grafik progres harian, keputusan per minggu, perkiraan tiba, dan klaim yang macet lebih dari seminggu.
- Mode terang bawaan, ada tombol mode gelap.

**Cara pakai:** pasang skill `wayfinder` dari Matt dulu, salin folder `wayfinder-visual` ke `~/.claude/skills/`, lalu jalankan `/wayfinder-visual create <peta>`. Setelah itu setiap sesi wayfinder memperbarui petanya sendiri lewat baris di Notes peta.

**Mode file atau artifact?** Mode file (bawaan) cuma menimpa satu file data, jadi bisa dipakai agen apa pun, riwayatnya ikut tersimpan di git, dan halaman yang terbuka ikut berubah tiap 5 detik. Mode artifact memberi link claude.ai yang update seketika, tapi khusus Claude.

Mau lihat dulu? Buka [demo langsungnya](https://hilmifuadi.github.io/wayfinder-visual-skill/wayfinder-visual/template.html), atau buka `wayfinder-visual/template.html` di browser, isinya peta contoh 100 tiket (data rekaan).
