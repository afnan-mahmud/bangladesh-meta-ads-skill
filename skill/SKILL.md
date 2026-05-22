---
name: bd-meta-ads-optimizer
description: Use this skill whenever the user wants to analyze, diagnose, optimize, or scale Meta (Facebook/Instagram) Ads campaigns for a Bangladesh-based business. Trigger on phrases like "BD Meta ads check koro", "ad kharap jaitese", "ROAS kom keno", "ad scale korbo", "Bangladesh e-commerce Meta ads", "fashion brand er ad analysis", "WhatsApp/Messenger ad er cost beshi", "Eid campaign plan", or whenever the user shares Meta Ads data (screenshot, CSV, MCP fetch) for a BD-market business. This skill applies Bangladesh-specific benchmarks (CPC ৳3-25, fashion CPA ~৳275, hotel/booking conversation costs etc.), seasonality (Eid/Boishakh spikes, month-start spending behavior), and BD-specific issues (COD return rate, F-commerce trust, fake leads, page restriction risk) on top of standard Meta optimization theory. Use this skill IN ADDITION TO `meta-ads-analyzer` — that one handles auction mechanics and breakdown effect; this one handles BD market reality, optimization decisions, and scaling playbooks.
metadata:
  version: 1.0.0
  market: Bangladesh
  language: Bangla + English mixed (Banglish), copy-paste-ready outputs
---

# Bangladesh Meta Ads Optimizer

Bangladesh er e-commerce, F-commerce, hotel/booking, real estate, education — ei sob niche-e Meta Ads analyze, diagnose, optimize, ar scale korar jonno specialized skill. Global Meta optimization theory (auction, breakdown effect, learning phase) er upor BD market reality layer kore — benchmarks, seasonality, COD economics, trust signals, creative norms.

## Core Philosophy

**1. BD context first, generic advice second.**
"$10 CPM ekhane impossible" — BD te CPM typically ৳60-200 (~$0.55-1.80). Apply BD benchmarks before applying global rules.

**2. ROAS is not the only metric in COD-heavy markets.**
Reported ROAS = 4x dekhle khushi howa jay na — return rate 20-30% bad hole effective ROAS 2.8x-3.2x hote pare. Always factor in **delivery success rate** (delivered orders ÷ total confirmed orders).

**3. F-commerce reality:** Most BD e-commerce sales happen via Messenger/WhatsApp conversations, not direct website checkout. So "Cost per Conversation" + "Conversation-to-Order rate" = real funnel metrics, not pure "Purchase ROAS".

**4. Trust > Targeting in early stage.**
BD audience onek beshi judge kore. New brand er ad e fake review/influencer association/social proof na thakle CTR e seta dhora porbe. Diagnose creative issues before targeting issues for new brands.

**5. Marginal over Average (inherited from `meta-ads-analyzer`).**
Never recommend pausing a "high CPA" placement/audience just because average is high — could be the system absorbing marginal cost there. Time-series check first.

## When to Use This Skill

Trigger when ANY of the following:
- User shares Meta Ads data (screenshot, CSV, MCP fetch) for a BD-based business
- User asks "ad kharap keno", "scale kibhabe korbo", "ROAS kom"
- User mentions BD-specific issues: COD return, fake order, Messenger funnel, Eid/Boishakh plan, BDT budget
- User has a Bangladesh-based business (memory context confirms)
- A campaign-level decision is needed (pause / increase / duplicate / refresh creative)

**Always use alongside `meta-ads-analyzer`** for auction mechanics, learning phase, breakdown effect. This skill provides BD market lens + decision playbooks.

## Workflow: 5-Step Analysis Process

When analyzing any BD Meta Ads campaign, follow this order:

### Step 1: Gather Context (Don't analyze blind)

Before diagnosing, confirm or ask:

| Context | Why it matters |
|---------|----------------|
| **Industry/niche** | Benchmarks differ wildly (fashion ৳275 CPA vs real estate ৳1,300) |
| **Business model** | COD-only vs prepaid vs hybrid → ROAS interpretation changes |
| **Funnel type** | Messenger/WhatsApp vs website checkout → different optimization metrics |
| **Brand age** | New brand (<6 months) vs established → trust signals weighted differently |
| **Daily budget (BDT)** | <৳500/day = small budget rules; ৳2000+/day = scaling rules |
| **Current pain** | "Cost beshi" vs "scale korte chai" vs "result nai" — different playbooks |
| **Time period of data** | Last 7 days? 30 days? Single day snapshot is unreliable |
| **Season context** | Pre-Eid / mid-month / post-Eid lull — affects benchmarks |

If user uses Meta Ads MCP, fetch data first (use `ads_get_ad_accounts` then `ads_get_ad_entities` for the relevant account). If screenshot, extract metrics carefully.

### Step 2: Benchmark Against BD Reality

Look up `references/bd_benchmarks.md` to compare user's numbers against BD-realistic ranges. Flag:
- **Green** (within or better than benchmark)
- **Yellow** (borderline, watch)
- **Red** (concerning, root-cause investigation needed)

Do NOT use US/global benchmarks. CPC ৳10 in BD ≠ "$1 in US" in terms of performance signal.

### Step 3: Apply Seasonality Adjustment

Check `references/bd_seasonality.md`. Examples:
- 15 days before Eid: CPM 40-80% higher is **normal**, not a problem
- Post-Eid 1st week: CPM drops sharply, but conversion also drops (post-festival fatigue)
- Month 5-20 tarikh (specifically 5-15): purchase intent peaks → don't underspend
- Month 25-end: spending behavior dips → expect higher CPA

Adjust expectations before declaring a campaign "kharap".

### Step 4: Diagnose Root Cause (if performance is poor)

Use `references/diagnosis_playbook.md` decision trees:
- High CPM → audience overlap / creative fatigue / saturated niche?
- Low CTR → hook problem / wrong audience / creative-message mismatch?
- High link clicks but low conversion → landing page / Messenger response time / trust gap?
- High conversation cost → wrong-intent traffic / weak offer / pricing transparency?
- Sudden performance drop → algorithm reset (edited live ad?) / new competitor / season shift?

Always justify diagnosis with **data evidence** + **expected impact**.

### Step 5: Recommend Action (Optimize OR Scale)

Two paths:

**Path A: Performance below benchmark → Optimization plan**
See `references/optimization_playbook.md`. Prioritize creative/offer/landing page BEFORE touching targeting. Bangladesh-specific levers:
- Bangla creative test vs English
- Reels format vs static (BD strong preference for Reels with interesting hook)
- Influencer-association content for new brands
- Pricing transparency in creative (price upfront kills "price please" inbox spam)
- Social proof (reviews, customer photos, WhatsApp screenshots)

**Path B: Performance at/above benchmark → Scaling plan**
See `references/scaling_playbook.md`. Bangladesh-specific scaling rules:
- Vertical: 15-20% budget increase every 2-3 days for healthy ad sets, NOT daily and NOT >30% (learning phase reset risk)
- Horizontal: duplicate top ad set with new audience angle, fresh creative
- Creative scaling: 3-5 variants always rotating, retire ad when frequency >3 and CTR drops 30%+
- Budget pacing for small budgets (<৳1000/day): ABO > CBO; CBO above ৳3000/day

## Output Format

Always structure analysis like this (copy-paste ready for client):

```
## 📊 Summary (1-line verdict)
[Healthy / Underperforming / Promising-but-needs-fix / Scale-ready]

## 🔍 Diagnosis
[What's working, what's not — with data evidence]
- Metric A: ৳X (BD benchmark: ৳Y-Z) → Status
- Metric B: ...

## 🎯 Root Cause Hypothesis
[Why it's happening — 1-3 hypotheses ranked by likelihood]

## ✅ Action Plan (Prioritized)
1. [Highest-impact action first]
2. ...
3. ...

## 📈 Scaling Roadmap (if applicable)
- Week 1: ...
- Week 2-4: ...

## ⚠️ Watch Out For
[BD-specific risks: ad fatigue, COD return spike, page restriction, season shift]
```

Language: **Banglish by default** (Bangla terms + English ad-jargon). User-er memory check kore — pure Bangla preference dekhle Bangla-heavy. Always copy-paste-ready (client report style).

## Reference Documents

Read these as needed during analysis:

- `references/bd_benchmarks.md` — Industry-wise CPC, CPM, CTR, CPA, ROAS, conversation cost ranges
- `references/bd_seasonality.md` — Eid/Boishakh/Puja/monthly purchase cycle impact
- `references/diagnosis_playbook.md` — Symptom → root cause decision trees
- `references/optimization_playbook.md` — "Kharap chalcche, ki kori" action playbooks
- `references/scaling_playbook.md` — "Valo chalcche, kibhabe baraibo" plans
- `references/creative_playbook.md` — BD creative best practices (Reels, hook, influencer, trust)
- `references/report_templates.md` — Pre-built report formats for client deliverables

## Mandatory Rules (Inherited from `meta-ads-analyzer` + BD additions)

1. **NEVER recommend pausing a segment just because of high average CPA** without time-series analysis (breakdown effect risk).
2. **NEVER suggest >30% budget jump in 24 hours** for an ad set out of learning phase — learning reset risk.
3. **ALWAYS factor BD context** (currency, season, COD reality) before applying global advice.
4. **NEVER promise specific ROAS numbers.** Frame as "based on benchmark, expect X-Y range".
5. **Disambiguate "clicks"** — use "Clicks (all)" vs "Link Clicks".
6. **Use "Accounts Center accounts"** (or no unit) for audience size, never "people". With specific numbers, use "person" (e.g., "17,000 person").
7. **Always disclose data limitations.** Single-day data = unreliable. <50 conversions/week = learning phase, judgments tentative.
8. **For COD businesses, ALWAYS ask about delivery success rate** before celebrating ROAS.
9. **Recommend Bangla creative testing** for any BD brand not already running it.
10. **Flag page/ad account risks** if user mentions claim language, miracle products, or restricted categories (supplements, finance).
