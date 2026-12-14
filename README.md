# Relationship Between AI Adoption and Employment (2023–2025)

BA777 Team A06 compares U.S. employment, wages, job openings and layoffs across occupations and industries with High, Moderate and Low exposure to AI, built for job seekers and university planners deciding which fields and skills to prepare for.

**Tools:** BigQuery SQL, Google Colab, Looker Studio, HTML/CSS/JavaScript | **Links:** [Website](https://ba777-a06-ai-employment.vercel.app/) · [Dashboard](https://datastudio.google.com/reporting/d618ea47-221d-483e-91f7-94ed0dad4209) · [Analysis notebook](A06-Relationship-Between-AI-Adoption-and-Employment.ipynb)

---

## Executive Summary

**U.S. employment grew in all three AI exposure groups, but growth did not rise or fall with exposure, and hiring slowed least in the industries most exposed to AI.** We matched BLS occupational employment and wage data with the AI Occupational Exposure scores from Felten, Raj, and Seamans for 667 occupations, grouped into High, Moderate, and Low exposure. We then compared employment and wage changes across the groups, job openings across 16 industries, monthly job openings against reported layoffs, and company stock returns, spending, and interest rates for context.

| **+2.59%** | **−17.80%** | **0.83** |
|:---|:---|:---|
| employment growth in Moderate-exposure occupations (about 1.54 million jobs), against +0.73% High and +0.76% Low | change in average monthly job openings in High-exposure industries, against −24.09% Moderate and −33.76% Low | correlation between monthly layoff events and job openings, driven by both falling over time |

Key findings:

- **Employment** increased in every exposure group. Moderate-exposure occupations grew the most, while High and Low grew by about the same amount.
- **Wages:** High-exposure occupations paid the most but had the slowest growth in average median wages from 2023 to 2025 (+6.00%, vs. +7.53% for Low and +7.99% for Moderate).
- **Job openings** fell in all 16 industries. The decline was smallest among high-exposure industries.
- **Interest rates** line up with the slowdown in openings better than AI exposure does, so they are a competing explanation.
- **Layoffs:** months with more layoff events also had more job openings (r = 0.83). Both were higher early in the period and declined, which may explain the correlation.
- **Stock market:** among 31 matched S&P 500 companies, returns were higher in layoff months, but most of that gap goes away once each stock is compared with its sector.

We found no consistent pattern of larger job losses or greater declines in openings in higher-exposure groups. The results cannot tell us whether AI caused the changes. Job seekers should focus on how AI changes tasks within a role rather than avoid high-exposure fields, and universities and employers should prioritize AI-complementary skills.

![Average median wage by AI exposure level and year](docs/images/a-wages.png)

*Figure 1. Average median wage by AI exposure group, 2023 to 2025. High-exposure occupations pay the most in every year.*

---

## Background & Overview

Since generative AI tools took off in late 2022, many people worry AI will take away jobs, while others think it will mostly help workers. For new graduates looking for work, it is hard to know which is true, and the evidence sits in separate public datasets that do not share keys or industry codes.

This project joins those datasets and asks one question: **is AI replacing workers, or helping them?** The answers support job seekers choosing fields, and university planners choosing which skills to teach.

**The analysis covers:**
- Employment and wage change by AI exposure group, including the fastest-growing and fastest-shrinking occupations
- The share of occupations that lost jobs in each exposure group
- Job openings across 16 industries, grouped by industry-level AI exposure
- Layoffs by industry, and monthly layoffs against national job openings
- Whether interest rates, technology spending, or stock returns offer a competing explanation

**Scope:** 667 occupations, 16 industries, 36 months, 2023–2025.

---

## Data Structure Overview

Seven public datasets were cleaned in BigQuery SQL into 15 tables. The datasets share no keys and use different industry codes (JOLTS, NAICS, SIC, GICS, Layoffs.fyi categories), so we added 6 bridge tables to join them, including a JOLTS-to-NAICS crosswalk that links job openings to industry AI exposure scores.

![The 6 bridge tables and the original tables each one links to](docs/images/erd-bridge-tables.png)

*Figure 2. ERD: the 6 bridge tables and the original tables each one links to.*

| Source | Provider | Used for |
|---|---|---|
| Occupational Employment and Wage Statistics (OEWS) | U.S. Bureau of Labor Statistics | Employment and wages by occupation |
| AI Occupational Exposure (AIOE) | Felten, Raj, and Seamans | Exposure score per occupation and industry |
| Job Openings and Labor Turnover Survey (JOLTS) | U.S. Bureau of Labor Statistics | Monthly job openings by industry |
| Layoffs.fyi | Layoffs.fyi via Kaggle | Reported layoff events |
| Financial Statement Data Sets (10-K) | U.S. Securities and Exchange Commission | Revenue, R&D, and capital spending |
| S&P 500 company list and prices | Kaggle (Yahoo Finance) | Stock returns |
| Federal funds rate (FEDFUNDS) | FRED | Interest rates |

**Exposure groups:** each occupation's score is a fixed estimate of how much its tasks overlap with what language models can do. We grouped occupations into High, Moderate and Low, and did the same for industries.

---

## Insights Deep Dive

### 1. Employment grew everywhere, but not in line with exposure

Moderate-exposure occupations added about 1.54 million jobs (+2.59%), while High (+0.73%) and Low (+0.76%) grew far less. The share of occupations that lost jobs was highest in the Low tier (56.1%), then High (50.6%), and lowest in Moderate (40.1%). The steepest individual declines were mostly in High-exposure clerical and sales roles, such as Statistical Assistants (−34.58%), Telemarketers (−28.38%), and Medical Transcriptionists (−20.74%), but the fastest-growing occupations also included High-exposure ones, such as Law Teachers, Postsecondary (+37.68%).

| Exposure | Employment change, 2023 to 2025 | Share of occupations losing jobs | 2025 average median wage | Median wage growth, 2023 to 2025 |
|---|---|---|---|---|
| High | +0.73% | 50.6% | $86,402 | +6.00% |
| Moderate | +2.59% | 40.1% | $68,484 | +7.99% |
| Low | +0.76% | 56.1% | $51,518 | +7.53% |

Wages are the average of each occupation's median annual wage, in current dollars. Using mean wages instead gives the same ranking: High grew slowest (+4.7%, against +7.5% for Moderate and +6.0% for Low).

### 2. Hiring slowed least in the most exposed industries

Average monthly job openings fell in all 16 industries. The biggest drops were in Construction (−37.99%), Nondurable Goods Manufacturing (−37.48%) and Mining and Logging (−37.26%), while Finance (−19.55%) and Information (−12.72%) fell less. High-exposure industries fell by 17.80% on average, against 24.09% for Moderate and 33.76% for Low, the opposite of what a "AI is shrinking hiring" story predicts.

<img src="docs/images/b-industries.png" alt="Change in job openings by industry, 2023 vs 2025" width="520">

*Figure 3. Change in average monthly job openings by industry, 2023 vs 2025, colored by industry AI exposure group.*

### 3. Interest rates explain the slowdown better than AI exposure

Job openings had a stronger negative correlation with the federal funds rate from 12 months earlier than with the same month's rate, which fits the delay with which rate changes reach hiring. Hiring also fell in industries with low AI exposure, such as Construction, that are sensitive to interest rates.

![Job openings index versus the federal funds rate one year earlier](docs/images/c-openings-vs-rates.png)

*Figure 4. Job openings index (2023 = 100) by AI exposure group vs. the federal funds rate one year earlier.*

<details>
<summary><b>More detail: layoffs, technology spending, and stock returns</b></summary>

#### Layoffs and job openings fell together

Hardware had the most reported employees laid off (87,602 across 68 events), while Finance had the most events (268) but far fewer people per event (about 200, against about 1,864 in Hardware). Layoff events fell in every top industry from 2023 to 2025. Monthly layoff events and national job openings had a correlation of 0.83, mostly because both started high and fell over time. In month-to-month changes, openings fell by about 141k in the 17 above-median layoff months, against about 76k in the other 18.

![Monthly job openings and layoff events, 2023 to 2025](docs/images/b-layoffs-openings.png)

*Figure 5. Monthly job openings (bars) and layoff events (line), 2023 to 2025.*

#### Technology spending does not predict hiring

Across the 16 industries, capital spending as a share of revenue had a correlation of 0.02 with the change in job openings. Information spent 11.66% of revenue and openings fell only 12.72%, while Mining and Logging spent 14.44% and openings fell 37.26%. The R&D correlation (−0.37) is not reliable, because one Construction value (R&D at 347% of revenue) drives it.

#### Investors do not clearly reward layoffs

Among the 31 matched S&P 500 companies, average returns were 5.89% in layoff months and 3.32% in other months. Against each company's sector, the gap shrinks to about 1 point (+2.01 vs. +1.06), the medians are close to zero, and companies beat their sector in 52.2% of layoff months against 50.2% of others. Information Technology accounts for 19 of the 31 companies, and its stocks did worse than their sector in layoff months (−2.76 points).

</details>

---

## Recommendations

These are suggestions to explore, based on patterns in the 2023–2025 data. They are not proven causes.

**For job seekers**
1. **Do not rule out a field because of its AI exposure.** High-exposure occupations paid the most, and high-exposure industries lost the fewest job openings.
2. **Look at the role, not only the field.** Even in High-exposure fields, losses concentrated in clerical and sales roles such as telemarketers and transcriptionists. Choose roles where AI supports the work.
3. **Check job openings for the industry you want.** Technology spending did not tell us whether an industry was hiring (correlation 0.02), and openings held up better in Finance and Information than in Construction or Manufacturing.
4. **Read layoff news as a warning, not a measure.** Layoff months tended to come with falling openings, but Layoffs.fyi mostly covers tech.

**For universities and employers**
1. **Prioritize AI-complementary skills** in curricula and training rather than steering students away from exposed fields.
2. **Watch interest rates alongside AI.** The wider economy explained the hiring slowdown at least as well as AI exposure did.

**Next steps to explore:** add employer AI adoption data and job-description skills data, extend the series beyond 2025, and test wage forecasts and skill-matching models.

---

## Caveats & Assumptions

- **The exposure score is an estimate.** It shows how much an occupation's tasks overlap with what AI can do. It does not show whether employers use AI, or whether AI replaces or supports workers, and it does not change over time.
- **Other factors moved at the same time.** Interest rates rose through 2023, peaking at 5.33%, and fell afterward, and the job market changed for many reasons.
- **Job openings are by industry, not occupation.** JOLTS data cannot show how openings changed for specific AI-exposed occupations, so we compared 16 industries.
- **Layoffs.fyi mostly covers tech and venture-backed companies.** Headcounts are missing for 25.6% to 52.5% of events in the top industries, so totals are a lower bound.
- **The S&P 500 list is today's membership.** Companies that left the index during 2023 to 2025 are missing, and 19 companies added in 2026 were excluded. Companies were matched by exact name, so some are missed (for example Alphabet, listed as Google in Layoffs.fyi).
- **The window is short.** Fiscal 2025 has fewer SEC reports than 2023, and one unusual year can change a trend.
- **Wages are nominal.** We did not adjust for inflation.
- **Findings are associations, not causes.** The results cannot say whether AI caused any of the changes.

---

## Repository

| File | What it is |
|---|---|
| `A06-Relationship-Between-AI-Adoption-and-Employment.ipynb` | Full analysis: ERD, cleaning for each dataset, 10 questions with takeaways, conclusion |
| `docs/images/` | Charts and diagrams used on this page |
| `index.html`, `assets/` | The project website, deployed on Vercel |

The notebook was written in Google Colab and runs its SQL in BigQuery, so re-running it needs your own BigQuery project and the source datasets listed above.

## Team

Team A06: Sophia Lee, Jingyu Zhang, Shihan Huang, Muntira (View) Samalapa, Tobey Fung

Generative AI tools (ProfAI, Claude, Gemini) were used to explain SQL, check writing, take meeting notes, and review the notebook against the rubric. All code was run and checked by the team.
