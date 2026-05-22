# Diagnosis Playbook — Symptom to Root Cause

When a campaign is underperforming, work through these decision trees. **Each symptom has multiple possible root causes — rank them by data evidence, don't jump to one fix.**

## Diagnosis Order (Always Follow This)

1. **Account-level health** (delivery issues, restrictions, billing) — check first
2. **Seasonal/temporal context** — is the timeframe even comparable?
3. **Volume sanity** — is there enough data? (<50 conversions/week = learning phase, hold judgment)
4. **Creative diagnostics** — quality/engagement/conversion rankings
5. **Audience diagnostics** — overlap, saturation, fit
6. **Funnel/post-click** — landing page, Messenger response, offer
7. **Tracking** — Pixel/CAPI events firing? Attribution windows?

## Symptom 1: High CPM (>৳200 broad, >৳400 narrow)

**Likely root causes, ranked:**

```
1. Audience saturation
   Check: Frequency >3 in 7 days? Audience size <500K?
   → If yes: refresh audience or broaden

2. Creative fatigue
   Check: CTR declined >30% over last 14 days?
   → If yes: creative refresh

3. Auction overlap (your own ads competing)
   Check: Multiple ad sets targeting overlapping audiences?
   → If yes: consolidate or use Audience Overlap tool

4. Pre-festival season
   Check: Within 30 days of Eid/Boishakh?
   → If yes: this is normal, not a bug

5. Targeting too narrow / premium
   Check: Targeting Gulshan/Banani only, or iOS-only?
   → If yes: BD high-income / iOS = premium CPM, expected

6. Below-average Quality Ranking
   Check: Ad Quality Ranking = Below Average?
   → If yes: creative or landing page issue
```

## Symptom 2: Low CTR (<1%)

**Likely root causes, ranked:**

```
1. Weak hook (first 3 seconds of video / first line of caption / thumbnail)
   Check: Watch time on Reels <30%? Static ad with no clear visual focal point?
   → Fix: hook redesign, BD-style attention grabber (problem statement, question, "ekta jinis dekhao")

2. Audience-message mismatch
   Check: Broad audience but specific product (niche fashion, specialized service)?
   → Fix: narrow to interest-aligned audience OR broaden creative appeal

3. Wrong language
   Check: English-only creative for broad BD audience?
   → Fix: test Bangla version — BD audience engages 30-60% better with Bangla creative

4. Boring/template-looking creative
   Check: Generic stock images? AI-looking visuals? No human face?
   → Fix: real product photos, real people, UGC feel

5. Creative fatigue
   Check: Same ad running >21 days, frequency >3?
   → Fix: refresh — even small angle change can revive CTR

6. Wrong placement
   Check: Static ad showing in Reels feed?
   → Fix: format-appropriate creative per placement
```

## Symptom 3: Good Click-Through, No Conversions

This is the most common BD problem. **Almost always a post-click issue, not an ad issue.**

```
1. Landing page mismatch
   Check: Ad promises X, LP shows Y?
   → Fix: align messaging exactly

2. Mobile load time
   Check: LP loads >5 seconds on 3G/4G?
   → Fix: critical for BD (mobile-first, often slow connection)

3. Trust gap (especially new brands)
   Check: No reviews on LP? No clear contact info? Generic template look?
   → Fix: add WhatsApp number visibly, customer reviews with photos, return policy

4. Price reveal shock
   Check: Ad doesn't show price, LP price is high vs market?
   → Fix: show price IN AD — pre-qualify clicks, kills "price please" inbox spam

5. COD friction
   Check: Forces signup, complicated checkout, no COD option?
   → Fix: BD users want COD, 1-page checkout, no signup wall

6. Messenger response delay (for F-commerce)
   Check: Customer messages on ad, response >30 mins?
   → Fix: BD audience expects <5-15 min response in business hours. Even Claude AI bot answering immediately beats slow human.

7. Wrong objective
   Check: Running Traffic objective for sales? Engagement for conversations?
   → Fix: Always Sales (Conversions) for purchase, Messages for chat-led funnel
```

## Symptom 4: High Conversation Cost (>৳100 fashion, >৳200 hotel)

```
1. Wrong-intent traffic
   Check: Lots of conversations starting but most are price-only inquiries, no commitment?
   → Fix: pre-qualify in ad (show price, show product details upfront)

2. Vague creative
   Check: Ad doesn't show actual product clearly?
   → Fix: clear product hero shots, specifics in caption

3. Audience too broad
   Check: Targeting all of BD, all genders, all ages?
   → Fix: narrow to interest/behavior layers — but not so much that pool <500K

4. No social proof
   Check: New brand, no reviews/testimonials visible in ad?
   → Fix: customer review screenshot in ad creative, before/after, real photos

5. Competing brands flooding
   Check: Same category (e.g., dates, skincare) saturated?
   → Fix: differentiate offer (free delivery first 50, discount with promo, bundle)
```

## Symptom 5: Sudden Performance Drop (was working, suddenly bad)

```
1. You edited a live ad
   Check: Made any change in last 48 hours? (Even tiny — caption, budget, audience)
   → Diagnosis: learning phase reset. Performance will recover in 3-7 days IF the change wasn't fundamental.

2. Increased budget >30%
   Check: Vertical scale too aggressive?
   → Diagnosis: same — learning reset. Roll back, scale slower.

3. Frequency crossed 3
   Check: Frequency now 3-5+?
   → Diagnosis: fatigue setting in. Refresh creative or audience.

4. New competitor in auction
   Check: Industry forum chatter, new ads from competitors in your niche?
   → Diagnosis: more auction pressure → CPM up.

5. Seasonal shift
   Check: Did the month change to a low-spending phase (25-31)? Post-Eid lull?
   → Diagnosis: normal seasonal pattern.

6. Pixel / tracking break
   Check: Conversion count in Ads Manager << actual orders?
   → Diagnosis: Pixel issue, CAPI broken, attribution window mismatch.
   → Fix: verify in Events Manager, re-test Test Events tool.

7. Page restriction / shadow-ban
   Check: Account Quality dashboard shows warnings? Reach dropped to near-zero?
   → Diagnosis: Meta restriction. Appeal, fix policy violations.
```

## Symptom 6: Learning Limited Status

```
Cause: Ad set not getting 50+ optimization events per 7 days.

Decision tree:
1. Daily budget too low?
   → BD reality: <৳300/day on a ৳800 CPA = mathematically impossible to exit learning. Increase budget.

2. Audience too narrow?
   → Pool <100K = expand interest layer or add lookalike.

3. Optimization event too rare?
   → "Purchase" optimization on a new pixel with <50 events ever = no signal. Switch to "Add to Cart" or "Initiate Checkout" until volume builds.

4. Too many ad sets splitting budget?
   → Consolidate. 1 campaign × 5 ad sets each ৳100/day = 500 events/week max but split across 5 = learning limited. Better: 1 campaign × 2 ad sets × ৳250/day.

5. Frequent edits?
   → Stop editing live ads in learning. Use Test & Learn or duplicate to test changes.
```

## Symptom 7: High Reported ROAS, but Business Not Profitable

**This is the COD trap. Always investigate.**

```
1. COD return rate high
   Check: Effective ROAS = Reported × (1 - return rate). 4x reported, 35% return = 2.6x effective.
   → Fix: improve delivery experience, customer confirmation calls, address-verify

2. Attribution window too long
   Check: 7-day click attribution showing conversions that would've happened anyway?
   → Fix: tighten to 1-day click for cold prospecting, 7-day for retargeting

3. Counting wrong revenue
   Check: Revenue = order value or actual money received?
   → Fix: deduct delivery cost, returns, COD fees, packaging

4. Pixel double-counting
   Check: Multiple Purchase events firing per order?
   → Fix: Events Manager → check for duplicate events, dedupe with event_id

5. Brand search cannibalization
   Check: Are you running ads on people who would've bought anyway?
   → Fix: exclude existing customers, check incremental lift via holdout test
```

## When to Tell the User "Data is Inconclusive"

Be honest if any of these apply:

- <7 days of data
- <50 results in the period (still in learning)
- Major change made in the period (creative swap, big budget shift)
- Single-day snapshot
- Mid-festival window (atypical)
- Multiple variables changed simultaneously (can't isolate cause)

In these cases, recommend gathering more data BEFORE making decisions. "Wait 5 more days, then decide" is often the correct answer.
