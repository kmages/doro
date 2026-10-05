---
title: KYT Brand Guide
created: 2026-10-05
tags: [project/kyt, brand]
---

# KYT Brand Guide (v1 draft)

Know Your Tout (KYT) helps people avoid bad bets and bad advice. The brand should feel like a fact-checker or a nutrition label: calm, plain and exact. It must never look like a sportsbook.

Related: [[Kalshi NFL Scanner]] (KYT build history and decisions).
Visual version: https://claude.ai/artifact/T8x2pKvNJEGaKMn6TSK3Bb

**Status:** draft made 2026-10-05 without seeing the live app. Reconcile colors and fonts with the app's theme file before shipping. No trademark search done. Icon not yet tested in an Expo build.

## Logo

A rounded square holding a K. The K has two arms leaving the same point.
- Pale arm = what the tout claims.
- Teal arm = what the numbers say.
- The space between them = the gap KYT measures.

Lockup: mark on the left, "KYT" in Bricolage Grotesque 800 on the right, with "KNOW YOUR TOUT" in small caps underneath.

Mark source (96 x 96 grid):

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
  <rect width="96" height="96" rx="22" fill="#12201F"/>
  <rect x="27" y="22" width="10" height="52" rx="5" fill="#F4F6F1"/>
  <path d="M37 50 L67 23" stroke="#F4F6F1" stroke-width="10" stroke-linecap="round" fill="none"/>
  <path d="M45 46 L69 73" stroke="#4FD1C5" stroke-width="10" stroke-linecap="round" fill="none"/>
</svg>
```

On a dark page, use ground `#1B2F2D` instead of `#12201F` so the tile stays visible.

Rules:
- Clear space: 2 x the K stem width (20 units on the 96 grid) on every side.
- Smallest size: mark 16 px, full lockup 80 px wide.
- App stores: export the square without rounded corners (the store masks it). Keep the K inside the middle 66% so Android adaptive icons do not crop it.
- Do not recolor or swap the arms, add dice, chips, cards, money or a ball, stretch, rotate, add shadows, or place on busy photos.

## Color

Ink and Paper carry the brand. Teal is the one accent and means "the checked number". Red, amber and green are only for results.

| Name | Hex | Use | Contrast |
|---|---|---|---|
| Ink | #12201F | Text, icon ground | 15.4:1 on Paper |
| Paper | #F4F6F1 | Page ground | |
| Lens | #0B7A75 | Buttons and links on light | 4.8:1 on Paper |
| Lens Bright | #4FD1C5 | Accent on dark | 9.0:1 on Ink |
| Signal Red | #E5645F fill, #C23B3B text on light | Costs you money | text 4.9:1 on Paper |
| Signal Amber | #F2B134 fill, #8A5A00 text on light | Close to break-even | text 5.5:1 on Paper |
| Signal Green | #43B97A fill, #1F7A45 text on light | Beats break-even | text 4.9:1 on Paper |

Use the bright signal fills only for bars and chips with Ink text inside (5.1 to 8.9:1). Use the deeper shades for text on Paper. On dark, use the bright shades for text.

Dark theme tokens: background #0C1514, panel #12201F, text #EDF2EE, muted text #9DB0AC, line #2A3C3A.
Light theme tokens: background #F4F6F1, panel #FFFFFF, text #12201F, muted text #4A5A58, line #CFD7D2.

## Result bar

The bar measures a bet against break-even, as defined in the 2026-10-04 build. Color is never the only signal.

| State | Symbol | Word | Meaning |
|---|---|---|---|
| Red | - | Costs you | The price needs more than the odds say it should win |
| Amber | ~ | Close | Within a point or two of break-even |
| Green | + | Beats it | The price pays more than the odds require |

## Type

| Role | Face | Weights |
|---|---|---|
| Display, wordmark, big numbers | Bricolage Grotesque | 700, 800 (tracking -1% to -2%) |
| Body, buttons, forms | IBM Plex Sans | 400, 500, 600 |
| Odds, percentages, labels | IBM Plex Mono | 400, 500 |

Scale: hero number 40/40, title 28/32, section 20/26, body 16/24, small 14/20, label 12/16 caps with +10% tracking. Phone body text is never under 16 px. In Expo, load fonts with `expo-font` and fall back to the system font until they load.

## Components

- Buttons: 6 px corners, 44 px minimum height, one primary button per screen. Primary is Lens on light and Lens Bright on dark. Secondary is an outlined button in the text color.
- Result card order: state (symbol, word), bar, three numbers ("Tout says", "You need", "Market says"), one plain sentence.
- Focus: a visible 3 px outline on every control.

## Voice and rules

- Plain language. Short words, real numbers, one idea per sentence. A teenager should be able to follow it.
  - Yes: "You need 60% to break even. The market says 54%."
  - No: "Negative expected value detected versus de-vigged closing line."
- No em dashes in any user-facing copy.
- Put formulas one tap deeper than the main view.
- Report facts about a tout. Never call anyone a liar or a scammer.
- No gambling imagery and no urging to bet. KYT never says "bet now".
- Ads stay away from results, the "KYT my slip" button and report cards. Gambling advertisers stay blocked, and the privacy and About pages promise no money from touts.
- Every color-coded state also carries a word and a symbol.

## Open items

- [ ] Compare with the live app's theme and adjust.
- [ ] Export `icon.png` (1024), adaptive icon foreground, and favicon from the SVG.
- [ ] Test the 16 px and 32 px icon in an Expo build.
- [ ] Check the name and mark for conflicts before relying on them.
