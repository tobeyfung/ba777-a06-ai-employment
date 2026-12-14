# Relationship Between AI Adoption and Employment

We compared U.S. employment, wages, job openings and layoffs across occupations and industries with High, Moderate and Low exposure to AI, to help job seekers and university planners decide which fields and skills to prepare for.

**Links:** [Website](https://ba777-a06-ai-employment.vercel.app/) · [Dashboard](https://datastudio.google.com/reporting/d618ea47-221d-483e-91f7-94ed0dad4209)

[![Slides](https://img.shields.io/badge/Slides-PDF-red?logo=adobeacrobatreader)](slides/ai-employment-slides.pdf) [![Notebook](https://img.shields.io/badge/Notebook-PDF-blue?logo=jupyter)](docs/ai-employment-notebook.pdf)

---

## Executive Summary

**U.S. employment grew in all three AI exposure groups, but growth did not rise or fall with exposure, and hiring slowed least in the industries most exposed to AI.**

| **+2.59%** | **−17.80%** | **0.83** |
|:---|:---|:---|
| Employment growth in Moderate-exposure occupations (about 1.54 million jobs), against +0.73% High and +0.76% Low | Change in average monthly job openings in High-exposure industries, against −24.09% Moderate and −33.76% Low | Correlation between monthly layoff events and job openings, driven by both falling over time |

- **Wages:** High exposure paid the most but median wages grew slowest (+6.00%, vs. +7.53% Low and +7.99% Moderate).
- **Other drivers:** Interest rates line up with the slowdown better than AI exposure does.

---

## Data Structure Overview

Seven public datasets were cleaned in BigQuery SQL and joined through 6 bridge tables.

**Sources:**
- BLS Occupational Employment and Wage Statistics (OEWS)
- AI Occupational Exposure (Felten, Raj, and Seamans)
- BLS Job Openings and Labor Turnover Survey (JOLTS)
- Layoffs.fyi
- SEC 10-K filings
- S&P 500 company list and prices
- Federal funds rate (FRED)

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

### 3. Interest rates line up with the slowdown better than AI exposure

Job openings fell more closely in line with the federal funds rate from 12 months earlier than with AI exposure, so interest rates are a competing explanation.

![Job openings index versus the federal funds rate one year earlier](docs/images/c-openings-vs-rates.png)

*Figure 4. Job openings index (2023 = 100) by AI exposure group vs. the federal funds rate one year earlier.*

---

## Caveats

- **Associations, not causes.** The results cannot say whether AI caused any of the changes.
- **Other factors moved too.** Interest rates peaked in 2023 and fell after, and the period is short (2023 to 2025).
- **Estimated exposure.** Scores are fixed estimates of task overlap with AI, not measures of actual AI use. Job openings are by industry, not occupation.
- **Partial layoff and stock data.** Layoffs.fyi mostly covers tech, and the S&P 500 list is today's membership.

---

## Team

Team 6: Sophia Lee, Jingyu Zhang, Shihan Huang, Muntira (View) Samalapa, and Tobey Fung
