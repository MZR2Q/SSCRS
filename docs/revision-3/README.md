# Revision 3 — the board's choices, applied to the site

`docs/SSCRS-Final-Design.pdf` (8 landscape pages) shows the site after these
five changes. Everything here is live in the source, not a mock-up.

| # | Request | What changed |
|---|---|---|
| 1 | Hero card should be moving news slides | `events.js` rewritten as a news slider: slides travel sideways, a bar per item fills over 6 s and advances it, pauses on hover/focus. Card is now light — photo, category chip, date, headline, link. |
| 2 | Numbers before the membership cards on the home page | Home page gains "The Society in Numbers" and "Membership categories", in that order, after the four tiles. Both come from shared partials (`partials/numbers.html`, `partials/tiers.html`) via `{{> name}}`. |
| 3 | Navbar 1, with navbar 2's hover/active | Header in Inter / IBM Plex Sans Arabic at 16px semibold; links are full-height blocks with a pale green fill and a green bottom rule on hover and on the current page; the About menu hangs from that rule. |
| 4 | Two of the four boxes not filled | Home tiles alternate filled green / outlined white. Same rhythm on the large panels: numbers and forum announcement outlined, goals band and footer filled. Remaining dark navy fills are now `--green-900`. |
| 5 | "Members" leads to applying; "Membership" holds the current members and their photos | `membership.html` split into `join.html` (nav: Members — categories + how to apply) and `directory.html` (nav: Membership — photo cards, searchable). |

## Decisions made without an explicit instruction

- **Nav labels follow the request literally** (Members → apply, Membership →
  directory). In everyday English the two would usually be the other way
  round; swapping them is a two-line change in `partials/header.html` and
  `partials/mobile-nav.html`.
- **Filled panels are green, not navy**, following the board's earlier note
  that the navy was too dark.
- **Which two large panels are outlined** (numbers, forum announcement) was
  chosen so each page keeps one filled anchor.
- **Member login became an icon** in the header to make room for seven
  larger links; it keeps its label for screen readers.

## Also fixed along the way

A comment had been pasted into the middle of a selector in `styles.css`,
which left the login button unstyled and hid the hamburger whenever the nav
collapsed on a wide screen. Both rules are restored.

## Rebuilding the deck

`tools/cap.js tools/shots.json` (site on `localhost:8765`) writes the
screenshots; `tools/build_pdf.py` then `tools/pdf.js <out.pdf>` assemble it.
