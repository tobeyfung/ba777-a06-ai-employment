# Relationship Between AI Adoption and Employment

**BA777 team A06** · [Website](https://ba777-a06-ai-employment.vercel.app/) · [Dashboard](https://datastudio.google.com/reporting/d618ea47-221d-483e-91f7-94ed0dad4209)

## Executive Summary

Our project explores whether U.S. labor market patterns suggest that AI is replacing or helping workers in certain occupations. We examine U.S. employment and wages from 2023 to 2025 across AI exposure groups to help job seekers and university planners decide which fields and skills to prepare for.

We matched BLS occupational employment and wage data with the AI Occupational Exposure scores from Felten, Raj, and Seamans for 667 occupations, grouped into High, Moderate, and Low exposure. We compared employment and wage changes across these groups, examined job openings across 16 industries grouped by industry-level AI exposure, and compared monthly national job openings with reported U.S. layoffs. Finally, we looked at company stock returns, spending, and interest rates for context.

Here are the findings:

- Employment increased in all three exposure groups, but growth did not consistently decrease as AI exposure increased. Moderate-exposure occupations had the largest increase, adding about 1.54 million jobs (+2.59%). High and low-exposure occupations grew by 0.73% and 0.76%, respectively.
- High-exposure occupations had the highest average wage levels but the slowest growth in average median wages from 2023 to 2025 (+6.00%, vs. +7.53% for Low and +7.99% for Moderate).
- Average monthly job openings fell in all 16 industries. The average decline was smallest among high-exposure industries (-17.80%), followed by moderate (-24.09%) and low (-33.76%).
- Job openings fell more closely in line with the federal funds rate from 12 months earlier than with AI exposure, so interest rates are a competing explanation for the slowdown.
- Months with more layoff events also tended to have more job openings (r = 0.83). Both were higher early in the period and declined over time, which may help explain the correlation.
- Among the 31 matched S&P 500 companies, average stock returns were higher in months with a reported layoff, but most of that gap goes away once each stock is compared with its sector. This does not show that layoffs caused stock prices to rise.

Based on our results, we found no consistent pattern of larger job losses or greater declines in openings in higher-exposure groups. These results cannot tell us whether AI caused the changes. Job seekers should focus on how AI changes tasks within a role rather than avoid high-exposure fields, and universities and employers should prioritize AI-complementary skills.

## Data and ERD

Seven public datasets (BLS OEWS and JOLTS, Felten/Raj/Seamans AI exposure scores, Layoffs.fyi, SEC 10-K filings, S&P 500 prices, FRED federal funds rate) cover 2023 to 2025. We cleaned them in BigQuery SQL into 15 tables and added 6 bridge tables so they can be joined. 667 occupations are matched to an AI exposure score and grouped into High, Moderate and Low.

![The 6 bridge tables and the original tables each one links to](docs/images/erd-bridge-tables.png)

*Figure 1. ERD: the 6 bridge tables and the original tables each one links to.*

## Visuals

<img src="docs/images/b-industries.png" alt="Change in job openings by industry, 2023 vs 2025" width="520">

*Figure 2. Change in average monthly job openings by industry, 2023 vs 2025, colored by industry AI exposure group.*

![Job openings index versus the federal funds rate one year earlier](docs/images/c-openings-vs-rates.png)

*Figure 3. Job openings index (2023 = 100) by AI exposure group vs. the federal funds rate one year earlier.*

## Limits

- The exposure scores do not change over time.
- Layoffs.fyi mostly covers tech companies.
- Interest rates and other trends moved over the same period.
- Our results show a relationship, not a cause.

## Team

Team A06: Sophia, Jingyu, Shihan, View and Tobey (project manager).
