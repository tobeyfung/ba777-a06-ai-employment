# Relationship Between AI Adoption and Employment

BA777 Team A06 compares U.S. employment, wages, job openings and layoffs across occupations and industries with High, Moderate and Low exposure to AI, built for job seekers and university planners deciding which fields and skills to prepare for.

**Links:** [Website](https://ba777-a06-ai-employment.vercel.app/) · [Dashboard](https://datastudio.google.com/reporting/d618ea47-221d-483e-91f7-94ed0dad4209)

---

## Executive Summary

**U.S. employment grew in all three AI exposure groups, but growth did not rise or fall with exposure, and hiring slowed least in the industries most exposed to AI.**

| **+2.59%** | **−17.80%** | **0.83** |
|:---|:---|:---|
| employment growth in Moderate-exposure occupations (about 1.54 million jobs), against +0.73% High and +0.76% Low | change in average monthly job openings in High-exposure industries, against −24.09% Moderate and −33.76% Low | correlation between monthly layoff events and job openings, driven by both falling over time |

- **Jobs:** employment rose in every group, most in Moderate exposure.
- **Wages:** High exposure paid the most but median wages grew slowest (+6.00%, vs. +7.53% Low and +7.99% Moderate).
- **Hiring:** job openings fell in all 16 industries, least in high-exposure ones.
- **Other drivers:** interest rates line up with the slowdown better than AI exposure does.

---

## Data Structure Overview

Seven public datasets were cleaned in BigQuery SQL and joined through 6 bridge tables.

![The 6 bridge tables and the original tables each one links to](docs/images/erd-bridge-tables.png)

*Figure 1. ERD: the 6 bridge tables and the original tables each one links to.*

---

## Key Insights

### 1. High-exposure occupations pay the most, but their wages grew slowest

Median wages rose in every group, but High exposure grew +6.00%, against +7.99% for Moderate and +7.53% for Low.

![Average median wage by AI exposure level and year](docs/images/a-wages.png)

*Figure 2. Average median wage by AI exposure group, 2023 to 2025.*

### 2. Hiring slowed least in the most exposed industries

Job openings fell in all 16 industries. High-exposure industries fell 17.80% on average, against 24.09% for Moderate and 33.76% for Low.

<img src="docs/images/b-industries.png" alt="Change in job openings by industry, 2023 vs 2025" width="520">

*Figure 3. Change in average monthly job openings by industry, 2023 vs 2025, colored by industry AI exposure group.*

<details>
<summary><b>More detail: employment, interest rates, layoffs, spending, stock returns, and data sources</b></summary>

#### Employment and wages by exposure group

| Exposure | Employment change, 2023 to 2025 | Share of occupations losing jobs | 2025 average median wage | Median wage growth, 2023 to 2025 |
|---|---|---|---|---|
| High | +0.73% | 50.6% | $86,402 | +6.00% |
| Moderate | +2.59% | 40.1% | $68,484 | +7.99% |
| Low | +0.76% | 56.1% | $51,518 | +7.53% |

Wages are the average of each occupation's median annual wage, in current dollars. Using mean wages instead gives the same ranking: High grew slowest (+4.7%, against +7.5% for Moderate and +6.0% for Low).

#### Interest rates explain the slowdown better than AI exposure

Job openings had a stronger negative correlation with the federal funds rate from 12 months earlier than with the same month's rate, which fits the delay with which rate changes reach hiring. Hiring also fell in industries with low AI exposure, such as Construction, that are sensitive to interest rates.

![Job openings index versus the federal funds rate one year earlier](docs/images/c-openings-vs-rates.png)

*Figure 4. Job openings index (2023 = 100) by AI exposure group vs. the federal funds rate one year earlier.*

#### Layoffs and job openings fell together

Hardware had the most reported employees laid off (87,602 across 68 events), while Finance had the most events (268) but far fewer people per event (about 200, against about 1,864 in Hardware). Layoff events fell in every top industry from 2023 to 2025. Monthly layoff events and national job openings had a correlation of 0.83, mostly because both started high and fell over time. In month-to-month changes, openings fell by about 141k in the 17 above-median layoff months, against about 76k in the other 18.

![Monthly job openings and layoff events, 2023 to 2025](docs/images/b-layoffs-openings.png)

*Figure 5. Monthly job openings (bars) and layoff events (line), 2023 to 2025.*

#### Technology spending does not predict hiring

Across the 16 industries, capital spending as a share of revenue had a correlation of 0.02 with the change in job openings. Information spent 11.66% of revenue and openings fell only 12.72%, while Mining and Logging spent 14.44% and openings fell 37.26%. The R&D correlation (−0.37) is not reliable, because one Construction value (R&D at 347% of revenue) drives it.

#### Investors do not clearly reward layoffs

Among the 31 matched S&P 500 companies, average returns were 5.89% in layoff months and 3.32% in other months. Against each company's sector, the gap shrinks to about 1 point (+2.01 vs. +1.06), the medians are close to zero, and companies beat their sector in 52.2% of layoff months against 50.2% of others. Information Technology accounts for 19 of the 31 companies, and its stocks did worse than their sector in layoff months (−2.76 points).

#### Data sources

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

</details>

---

## Caveats

- **Associations, not causes.** The results cannot say whether AI caused any of the changes.
- **Other factors moved too.** Interest rates peaked in 2023 and fell after, and the period is short (2023 to 2025).
- **Estimated exposure.** Scores are fixed estimates of task overlap with AI, not measures of actual AI use. Job openings are by industry, not occupation.
- **Partial layoff and stock data.** Layoffs.fyi mostly covers tech, and the S&P 500 list is today's membership.

---

## Team

Team A06: Sophia Lee, Jingyu Zhang, Shihan Huang, Muntira (View) Samalapa, Tobey Fung
