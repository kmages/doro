---
title: KYT OpenBrain Brief
created: 2026-10-05
tags: [project/kyt, brand, brief]
---

# KYT brief for OpenBrain (v1, 2026-10-05)

Style guide and logo: https://claude.ai/artifact/T8x2pKvNJEGaKMn6TSK3Bb
Brand note: `KYT-Brand-Guide.md`
Related: [[Kalshi NFL Scanner]], [[PropsBot.AI]]

## Task

Make knowyourtout.com and the app make sense to a bettor in one second, and make them feel fun, not scientific. Work in `~/kyt` on a new branch off `hetzner` (the live branch, last read at commit dc638ee). Read AGENTS.md first. Deploy to staging only. Wait for Ken's approval before going live.

## The business

Touts sell confidence ("lock of the week", "5 units", "70% to win"). KYT is a free tool that checks a tout's claim against the price at Pinnacle, the sharpest sportsbook in the world, and shows the gap in plain words. KYT is not against betting. It is against paying for advice that does not beat the market. The math is free. Premium (closing-line tracking and shareable report cards) and non-gambling ads pay for it.

Who it is for:
1. A bettor about to pay a tout. One free check, no account.
2. A bettor already paying. Premium shows whether the tout is good or lucky.
3. A skeptic. The How we know page shows the math and the limits.

Why people can trust it: KYT is not a sportsbook, takes no bets, sells no picks, earns nothing when you bet, takes no money from touts, and takes no ads from gambling companies.

## Proof (use only what the How we know page states)

- 121,000 real trades on Kalshi matched to Pinnacle prices (17.3 million contracts, 1,217 games).
- 67% of the money traded within 2 cents of Pinnacle's fair price. 92% within 4 cents.
- Six weeks of data (54 million player-prop contracts, 218 million game-line contracts): every way we tried to beat the market came out at about zero or worse.
- Bettors' losses went to exchange fees, not to smart bettors. At least $48 million in fees in six weeks, a floor. $2.8 million on player props.
- Limits, stated plainly: one stretch of one season, Pinnacle snapshots up to 2 hours apart, markets tested and not any one tout, and no edge found is not proof none exists.

Do not add any statistic that is not on the How we know page. The Home counter says "7.4 billion Kalshi contracts". That figure is not in the study document, so confirm where it comes from or remove it.

## Message

- Main line: **Keep the $35.** On a tout's page, use that tout's real price when known (for example, Keep the $34.99).
- Control line (already live): "Your tout says it's a lock. See what it really is." Split-test the two.
- Proof line: "Most touts can't beat the market. We checked 121,000 trades to find out."
- Button: KYT my slip. Under it: Free. No account needed. See the math.
- Never say: every tout fails, touts are scams, bet now, or anything that tells a person to bet or not to bet. Say what was tested and what was found. A smart pass is a win, too.

## What I found reading the whole app (hetzner branch)

Voice is already half fun and half serious. Fun: "The picks are theirs. The money is yours.", "We're not here to yuck your yum", "A smart pass is a win, too", the sneakers example. Serious: Learn (formulas, long privacy list), How we know, the dark navy palette and serif headings. The restyle is mostly visual and in headings, not a rewrite.

Structure:
- **Home has two competing heroes** (HomeHero "KYT my slip" and HomeLookup "Look up your tout"), then a counter, banner, video, Smart Pass tiles and a download. The 2026-10-04 UX review asked for one starting point. Pick one primary action, move the other below it.
- **Result card** (Verdict.tsx): "On average, this bet loses X cents of every dollar." Plain and good. Keep.
- **Tout pages** (ToutProfile.tsx): honest and factual, with four questions to ask before paying. Good. Add the "Keep the $X" line and the stamp style.
- **Record checker** titles: "Looks like real skill", "Looks like luck", "Too early to tell", "Losing money", "Probably real skill", "Could still be luck". These are about a record the user enters. Word them as "this record", not "this tout", so they do not clash with the PropsBot note "We don't issue honesty ratings or verdicts".
- **Saved banner**: "Over $X saved in potential losses" (the code comment calls it McDonald's-style). It counts stakes users passed on bets the market says lose, rounded down. Define the calculation on How we know and keep the word "potential".

## Copy that contradicts itself (fix these first)

1. Learn page says "No ads are integrated". About says KYT shows Google ads. Home shows "Dinner options" tiles.
2. Learn page says "No live odds... Benchmarks are only what you type in". The slip screen says "We'll look up Pinnacle's price for you."
3. SmartPass says "Premium assessments are optional; contact info@knowyourtout.com for pricing". Premium is sold through Apple and Google (premium.tsx).
4. The Premium explainer says Premium is "coming to the KYT app". It is purchasable in the app.
5. About's "How KYT is paid for" lists Premium and Google ads only. If the Smart Pass tiles earn money in any way, say so on About and label them. A code comment says "Do not label these as paid sponsorships". If any link is paid or affiliate, it must be labeled.

## Look and feel

Files: `artifacts/know-your-tout/constants/colors.ts` (dark "night game" navy palette, Fraunces headings, DM Sans body), `components/home/HomeHero.tsx`, `components/home/SiteCounter.tsx`, `app.json` (`userInterfaceStyle` is "light" while the palette is dark: decide with Ken), `assets/images/icon.png`.

Go lighter and friendlier: bigger bold headlines, big rounded corners, stamp and sticker badges ("CHECKED", "NOT YET", "CAN'T TELL"), one warm accent. Red, amber and green stay for result states only, each with a symbol and a word. Logo and palette: see the style guide link above. No gambling imagery. Keep SiteCounter and its thresholds.

## Rules

- Plain language a teenager could follow. Wink at the tout, never at the bettor. Never joke about losing money.
- No em dashes in user-facing copy.
- Formulas and error bars sit one tap deeper than the main view.
- Ads stay away from result cards, the KYT my slip button and report cards. No gambling advertisers. No money from touts. Keep the Privacy and About promises true.
- Text contrast 4.5:1, 16 px body minimum, visible focus, reduced motion respected.
- The PropsBot case file states documented facts only: self-reported ledger, no outside auditor named, three questions unanswered.

## Steps

1. Audit every number and every promise on the site and list where each comes from. Report mismatches before changing anything.
2. Fix the five contradictions above.
3. Choose one Home hero. Rewrite hero, About and tout page headers using this brief.
4. Restyle (colors, headings, stamps, logo and icon).
5. Run `npx tsc --noEmit` and `npm test`. Report failures you caused and ones that already existed.
6. Deploy to staging. Send iPhone-width screenshots in light and dark.
7. Stop and wait for Ken's approval.

Report back: what changed, what you could not verify, test results, the staging URL.
