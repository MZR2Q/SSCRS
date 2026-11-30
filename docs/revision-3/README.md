# Revision 3 — the board's choices, applied to the site

`docs/SSCRS-Final-Design.pdf` (8 landscape pages) shows the site after these
five changes. Everything here is live in the source, not a mock-up.

The site otherwise looks exactly as it did before: the navy panels, the
footer, the colours and the page typography are untouched.

| # | Request | What changed |
|---|---|---|
| 1 | Hero card should be moving news slides | The navy hero card keeps its look and now carries news: `events.js` holds a list of items (category, headline, date, image, link) that slide across sideways every 5.5 s, pausing on hover, focus or touch. A small "Latest news" label is the only addition to the card. |
| 2 | Numbers before the membership cards on the home page | Home page gains "The Society in Numbers" and "Membership categories", in that order, after the four tiles. Both come from shared partials (`partials/numbers.html`, `partials/tiers.html`) via `{{> name}}`. |
| 3 | Navbar 1, with navbar 2's hover/active | Header in Inter / IBM Plex Sans Arabic at 16px semibold; links are full-height blocks with a pale green fill and a green bottom rule on hover and on the current page; the About menu hangs from that rule. |
| 4 | Two of the four boxes not filled | The second and fourth home tiles are outlined (white, hairline border, coloured icon and link); the first and third stay filled in their original colours. |
| 5 | "Members" leads to applying; "Membership" holds the current members and their photos | `membership.html` split into `join.html` (nav: Members — categories + how to apply) and `directory.html` (nav: Membership — photo cards, searchable). |

## Decisions made without an explicit instruction

- **Nav labels follow the request literally** (Members → apply, Membership →
  directory). In everyday English the two would usually be the other way
  round; swapping them is a two-line change in `partials/header.html` and
  `partials/mobile-nav.html`.
- **"The four boxes" was read as the four home tiles.** The large navy
  panels were left filled.
- **Member login became an icon** in the header to make room for seven
  larger links; it keeps its label for screen readers.

## Also fixed along the way

A comment had been pasted into the middle of a selector in `styles.css`,
which left the login button unstyled and hid the hamburger whenever the nav
collapsed on a wide screen. Both rules are restored.

## Rebuilding the deck

`tools/cap.js tools/shots.json` (site on `localhost:8765`) writes the
screenshots; `tools/build_pdf.py` then `tools/pdf.js <out.pdf>` assemble it.
