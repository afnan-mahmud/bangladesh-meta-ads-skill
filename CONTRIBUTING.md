# Contributing to Bangladesh Meta Ads Skill

Tomar contribution kothai shuru — welcome 🇧🇩. Ei skill community-built — tomar BD market experience theke ja shikhecho seta valuable.

## 🎯 Ki bhabe contribute korte paro

### 1. Data contributions (most valuable)

- **Real benchmarks** (anonymized): "fashion brand er e CPM ৳X dekhechi Y season e"
- **Niche additions**: real estate / education / B2B etc. specific benchmarks
- **Seasonality observations**: Pohela Boishakh / Puja / Ramadan er kon point e ki dekhecho
- **Failed campaign learnings**: keno fail holo + ki kore solve holo

### 2. Playbook improvements

- Existing decision tree e missing branch add koro
- Diagnosis pattern jeta amader miss hoyeche
- Optimization trick ja kaj kore
- Scaling story (ja worked, ja worked na)

### 3. Bug fixes / corrections

- Bhul benchmark, outdated info, typo
- Markdown formatting issues
- Installer bug

### 4. New reference files

Notun playbook idea? Open ekta issue first to discuss, then PR.

---

## 🛠 Setup (development)

```bash
git clone https://github.com/afnan-mahmud/bangladesh-meta-ads-skill.git
cd bangladesh-meta-ads-skill

# Installer test (no install, just preview)
node bin/install.js --dry-run

# Test install to tmp folder
node bin/install.js --path /tmp/test-install --force
ls -R /tmp/test-install
node bin/install.js --uninstall --path /tmp/test-install --force
```

No build step. No dependencies. Pure markdown + one Node script.

---

## 📝 Contribution workflow

1. **Fork** the repo
2. **Branch** banao with a clear name:
   - `data/add-real-estate-benchmarks`
   - `fix/typo-in-seasonality`
   - `feature/restaurant-niche-playbook`
3. **Edit** the relevant file(s) in `skill/` or `skill/references/`
4. **Test** the installer still works: `node bin/install.js --dry-run`
5. **Commit** with a clear message:
   ```
   data: add real estate CPL benchmarks for Dhaka

   - Added range ৳800-1500 per lead based on aggregated agency data
   - Updated diagnosis playbook for real estate symptom 4
   ```
6. **Pull Request** kholo against `main` branch
7. PR template fill koro (we'll add this)

---

## ✅ PR Checklist

Tomar PR submit korar age confirm koro:

- [ ] Markdown files render properly (preview check)
- [ ] No private/identifying client data in contributions
- [ ] If adding benchmarks — note the source (your experience, agency report, etc.)
- [ ] If contradicting existing data — explain why your data is more current/accurate
- [ ] Installer test passes (`node bin/install.js --dry-run`)
- [ ] Language style consistent (Banglish-friendly, copy-paste-ready)

---

## 🚫 What NOT to contribute

- Client-identifying information (names, exact spend numbers from real accounts) — anonymize first
- Affiliate links or promotional content for specific agencies/tools
- Black-hat tactics (fake reviews, page hijacking, policy violations)
- Unverifiable claims ("Always get 10x ROAS with this trick")
- Content from copyrighted sources without permission

---

## 💬 Discussion

- 💡 **Idea** ache but PR korar age discuss korte chao → open an **Issue** with label `discussion`
- 🐛 **Bug** peyecho → open an **Issue** with label `bug`
- 📊 **Data dispute** — tomar data benchmark er sathe match korche na → open **Issue** with label `benchmark-update`

---

## 🎨 Style guide

### Markdown

- Banglish primary, English-only ok for technical sections
- Tables for benchmarks/ranges
- Code blocks for templates
- Emoji judiciously (not in every header)
- Headers: `##` for major sections, `###` for sub-sections

### Data presentation

- Always show ranges, not single numbers (e.g., "৳60-120" not "৳90")
- Note timeframe when relevant ("Q1 2026", "Pre-Eid 2025")
- Flag uncertainty: "approximate", "based on limited sample", "industry-wide average"

### File naming

- All lowercase, underscore-separated: `bd_benchmarks.md`
- Match existing patterns

---

## 🌟 Recognition

All contributors will be added to a Contributors section in README.md (we'll set this up). High-impact contributions may also be highlighted in release notes.

---

## ❓ Questions?

Open an issue with the `question` label, or reach out to the maintainer.

Eta shudhu code na — eta BD marketing community er shared knowledge base. Tomar contribution onek important. 🙏
