---
title: "Research"
description: "Research interests and working papers by Hiromu Sugiyama."
showDate: false
showReadingTime: false
---

## Research Interests

Conjoint experiments, bureaucratic accountability, voting systems, multiple equilibria, sanctions.

## Working Papers

{{< paper-filter label="Filter by topic" all="All" count="Showing {shown} of {total} papers" empty="No papers match the selected topics." >}}

{{< paper title="Using Conjoint for Voting Advice Applications" coauthors="**with** [Teppei Yamamoto](https://www.waseda.jp/fpse/faculty-en/2024/06/01/2566/), [Airo Hino](https://www.waseda.jp/fpse/faculty-en/2019/08/15/776/), Yuto Kitano, [Rob Fahey](https://robfahey.github.io/), Taketo Hara" topics="conjoint|Conjoint experiments;voting|Voting and elections" image="img/conjoint-for-vaas_fig1.png" alt="Figure 1 from Using Conjoint for Voting Advice Applications" caption="Figure 1" >}}
Voting advice applications (VAAs) typically ask voters about individual policy issues and compute
match scores with parties or candidates using additive, often arbitrarily weighted formulas. This
approach ignores interactions between issues and can invite socially desirable responding on
sensitive topics such as gender and ethnicity. We propose a conjoint-based VAA that instead
presents voters with bundled policy packages and asks which hypothetical party or candidate they
would support, capturing both the direction and intensity of preferences ([Bansak et al. 2023](https://doi.org/10.1017/pan.2022.16))
while drawing on established conjoint analysis methods. The central challenge is producing an
individual match score immediately after a single round of responses, without the repeated-choice
data typical conjoint analysis relies on. We develop a new algorithm that computes a voter's
proximity to policy bundles from their own conjoint responses alone, and show via simulation that
it is simple, fast, and scalable. We implement it for Japan's national elections in July 2025 and
February 2026.
{{< /paper >}}

{{< paper title="The Influence of Teachers' and Parents' Preferences on High School Students' Job Choices: A Conjoint Survey of Students under the School Recommendation System" coauthors="**with** Hiroaki Sato, Taketo Hara, Makiko Nakamuro" topics="conjoint|Conjoint experiments;school-to-work|School-to-work transition;information-asymmetry|Information asymmetry" >}}
Under the school recommendation practice known as the "one student, one company" system, students cannot compare multiple job offers before choosing, so the opportunity cost of applying to the wrong firm is large. How, then, do teachers influence students' job choices? We conducted a conjoint survey of about 1,000 third-year high school students seeking employment, asking them to choose among hypothetical firms whose attributes, including teachers' preferences, were randomly combined. The survey ran twice: in June, before job hunting began, and in October, when job offers were largely settled. In October, a firm that a teacher "strongly recommended" was 4.7 percentage points more likely to be chosen, equivalent to about 100,000 yen in starting salary or about nine additional days off per year. This effect was concentrated in firms with no alumni known to the student, and did not vary with whether the job would make use of the student's strengths. The effect of parents' preferences was the reverse: it did not vary with whether the student knew of alumni at the firm, and parental opposition was larger for firms that would make use of the student's strengths. These results suggest that teachers' recommendations work as information about ties between the school and the firm rather than about fit, whereas parents' preferences may work as information about the fit between the student and the firm.
{{< /paper >}}

{{< paper title="Preference or Friction? Tracking Non-College-Bound Youths' Choice of Job Location Before and After Job Search" coauthors="**with** Hiroaki Sato, Taketo Hara, Makiko Nakamuro" topics="conjoint|Conjoint experiments;school-to-work|School-to-work transition;regional-mobility|Regional mobility" >}}
Do young people who stay in rural areas prefer those areas, or are they held back by frictions in information and search? This study examines the question for the first jobs of youths who do not go to college. We conducted a conjoint survey of third-year high school students seeking employment in Aomori Prefecture, asking them to choose among hypothetical firms with 20 randomly combined attributes, including work location and starting salary. The survey ran in June, before job postings were released, and in October, after selection when job offers were largely settled. For the 650 students who responded to both waves, we link preferred work location, the value of work location, workplace-visit experience, and actual job offers. First, across the period in which opportunities to obtain information are concentrated (job postings, workplace visits, interviews), the same students' clear location preferences barely changed, and even among students who made their first workplace visit in this period, few changed their preferences. Second, the value of work location, holding other attributes constant, also did not change once we account for the uniform attenuation of effects due to response error. Third, the value of work location diverged sharply by students' June preferences: students who preferred to work outside the prefecture valued firms in the Tokyo area about 80,000 yen more in starting salary than firms within commuting distance of their family home in the prefecture. Fourth, June preferences strongly predicted the job offers students held four months later. At least at the stage of third-year high school job search, the choice of job location among non-college-bound youths appears to be determined by preferences formed before job search rather than by information frictions.

**Keywords**: regional mobility; preference and friction; high school graduate employment; conjoint survey; panel data
{{< /paper >}}
