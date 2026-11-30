# Revision 3 — the board's choices, applied to the site

`docs/SSCRS-Final-Design.pdf` (8 landscape pages) shows the site after these
five changes. Everything here is live in the source, not a mock-up.

Apart from these, the site looks as it did before: the four coloured home
tiles, the goals band, the honorary tier, the footer and the page typography
are untouched.

| # | Request | What changed |
|---|---|---|
| 1 | Hero card should be moving news slides | `events.js` is a news slider: slides travel sideways, a bar per item fills over 6 s and advances it, pauses on hover/focus. The card is light — photo, category chip, date, headline, link. |
| 2 | Numbers before the membership cards on the home page | Home page gains "The Society in Numbers" and "Membership categories", in that order, after the four tiles. Both come from shared partials (`partials/numbers.html`, `partials/tiers.html`) via `{{> name}}`. |
| 3 | Navbar 1, with navbar 2's hover/active — in blue | Header in Inter / IBM Plex Sans Arabic at 16px semibold; links are full-height blocks with a pale blue fill and a navy bottom rule on hover and on the current page; the About menu hangs from that rule. Proposal 2 showed this in green; the board wanted the style, not the colour. |
| 4 | Two of the four large rectangles not filled | Numbers panel and forum announcement are now white with a thin blue border and blue details. Goals band and footer stay navy. |
| 5 | "Members" leads to applying; "Membership" holds the current members and their photos | `membership.html` split into `join.html` (nav: Members — categories + how to apply) and `directory.html` (nav: Membership — photo cards, searchable). |

## Decisions made without an explicit instruction

- **Nav labels follow the request literally** (Members → apply, Membership →
  directory). In everyday English the two would usually be the other way
  round; swapping them is a two-line change in `partials/header.html` and
  `partials/mobile-nav.html`.
- **Which two rectangles are outlined** (numbers, forum announcement) was
  chosen so that no page shows two filled panels in a row: About has numbers
  then goals, Education has the announcement then the footer.
- **Member login became an icon** in the header to make room for seven
  larger links; it keeps its label for screen readers.

## Also fixed along the way

A comment had been pasted into the middle of a selector in `styles.css`,
which left the login button unstyled and hid the hamburger whenever the nav
collapsed on a wide screen. Both rules are restored.

## Rebuilding the deck

`tools/cap.js tools/shots.json` (site on `localhost:8765`) writes the
screenshots; `tools/build_pdf.py` then `tools/pdf.js <out.pdf>` assemble it.
The "before" column on page 5 comes from `tools/shots-before.json`, run
against a checkout of the previous commit (`CAP_BASE=http://localhost:8766/`).
