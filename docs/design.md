[Home](../README.md) · [简体中文](design.zh-CN.md)

# Reading and interaction

Use plain text for navigation, buttons and links. Do not add badges, logos, icon fonts or decorative images. The globe and charts explain geography and account movements. Keep the same information readable as a list or ledger without playback. Support narrow screens, keyboard navigation and offline use.

## Content workflow

The 36 paired case notes in `content/desks.txt` use a page key and bilingual headings and paragraphs. Technical notes are in `content/operations.txt`. Message fragments in `content/messages.txt` omit required fields and cannot be transmitted. Rebuild with `npm run build` and run `npm test`. Review the generated HTML, never commit source material supplied for research.

## Integrity

The USD invoice, advance, opening balances and derived amount are shared by the ledger and calculators through `content/us073.json`. Check examples in both languages when changing assumptions. Keep alternative scenarios clearly separated from the main example. Cite primary sources near the relevant mechanisms.
