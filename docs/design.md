[Home](../README.md) · [简体中文](design.zh-CN.md)

# Design and engineering notes

## Agreed direction

Apply the engraved financial atlas style to the cover, walkthroughs and entries. Each language should read independently. Language switches preserve the entry and step.

## Official mark

The MoneyAtlas mark is a dark brown engraved roundel on ivory. A milled rim frames interwoven banknote curves, four symmetrical palmettes and a central disc. Inside the disc, two squares sit at a 45° angle to one another. Their axes and diagonals meet at the centre. The MoneyAtlas serif wordmark sits beneath the emblem.

Preserve the original proportions, negative space and single-ink appearance. Keep the central construction lines visible. The site’s vermilion accent stays outside the mark.

## Proposed visual settings

| Element | Use |
| --- | --- |
| Paper #FFF6E6 | Page background with clear reading areas |
| Ink #261D15 | Titles, prose and primary figures |
| Vermilion #AC321E | Active step, highlighted links and primary action |
| Brown #92704A | Double ledger rules and dividers |

Use Song-style type for Chinese and Georgia for English. Set serif headings and right-align tabular numbers. Crop the engraved cityscape to a narrow banner inside the book. Keep essential information in text.

At 390 pixels, show the explanation above the ledger. Support keyboard controls. Mark the current step with its number, text and colour. Start in manual mode and allow playback to pause.

## First implementation

Keep articles in Markdown paired by stable case ID. Start with static HTML, CSS and a small JavaScript module. Defer accounts, databases and payment integrations.

The current wire.js file holds the amount and account changes. For the next data model, store step ID, actor, action, account, currency, integer amount in minor units and source IDs. Use null for unknowns and zero for confirmed unchanged balances. Never sum across ledgers. Switching languages changes only the text.

Check amounts and sequence across languages. Test forward, back, pause, glossary round trips and mobile layouts. Revisit framework choices after the first walkthrough.

## Candidate tagline

From a single coin to the entire financial system.

## Masthead and header

![MoneyAtlas masthead](../assets/masthead.webp)

Preserve the full 3:1 aspect ratio on GitHub. The site header displays the roundel from the left of the masthead alongside scalable text. Keep MoneyAtlas as the accessible button name. Use at least 36 CSS pixels for the seal and keep text and controls clear of the engraving.

This edition uses a generated adaptation of the selected geometric seal. The original WebP is pending archival. Do not treat this rendition as the master. See [asset scope](../RIGHTS.md).
