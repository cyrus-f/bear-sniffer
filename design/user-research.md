# User Research Report

# 1.0 Purpose

This report uses existing computing education research to work out what beginner Python students and their teachers are likely to need from the tool. It is important that the points made below are verified later through interviews or usability testing with representative students and teaching staff.

# 2.0 Primary Target Audience: Beginner Student Python Programmers

## 2.1 Audience Profile

The primary user is a student in an introductory Python course. They may be able to get a program working or pass given test cases yet still be in the process of figuring out how to judge code quality factors like decomposition, readability, abstraction, and maintainability.

In an Australian university context, this audience is likely to include many students entering higher education soon after secondary school, as well as older students. In 2024, school leavers made up 48% of domestic commencing undergraduate students, while about 39% of Australian 18-year-olds and 40% of 19-year-olds were enrolled in undergraduate courses (Australian Government Department of Education, 2026). However, these figures describe higher education generally rather than introductory Python courses specifically.

The audience is also likely to be male dominated, with women only making up 23% of Australian university Information Technology enrolments in 2024 (Australian Government Department of Industry, Science and Resources, 2026b), the data also recognising non-binary and gender-diverse students as being in the minority.

## 2.2 User Stories

| **ID** | **User Story and Evidence/Rationale** |
| --- | --- |
| 1 | As a beginner Python student, I want the tool to check code quality even when my program passes its tests, so that I can find problems that correctness testing does not show.<br><br>**Evidence/Rationale:** Effenberger and Pelánek (2022) analysed 114,000 correct introductory Python solutions and found that many still contained code quality defects. |
| 2 | As a beginner Python student, I want each warning to point to the relevant code and explain why it may be a problem, so that I understand the idea instead of following a rule blindly.<br><br>**Evidence/Rationale:** Blok and Fehnker (2017) found that novice mistakes can reflect misunderstandings of programming concepts. |
| 3 | As a beginner Python student, I want the feedback to suggest a realistic next step, so that I know how I could improve the code.<br><br>**Evidence/Rationale:** Keuning et al. (2018) found that automated programming-feedback systems more commonly identify mistakes than help students fix problems or determine what to do next. |
| 4 | As a beginner Python student, I want the most important warnings shown first, so that I am not overloaded by a long list of issues that all look equally serious.<br><br>**Evidence/Rationale:** A survey of 72 programming educators found substantial differences in how important different code-quality defects were considered, while later work found broader agreement on many issues alongside individual variation (Řechtáčková et al., 2024, 2025). |
| 5 | As a beginner Python student, I want context-dependent code smells described as suggestions rather than definite errors, so that I learn when a pattern is actually a problem.<br><br>**Evidence/Rationale:** Defect prevalence varies substantially by programming topic and exercise (Effenberger & Pelánek, 2022), and some code-quality issues depend on context (Řechtáčková et al., 2024). Presenting these more cautiously is a design response to this evidence. |

## 2.3 Design Implications

- Point to the exact file, line, or code fragment that caused the warning.

- Use plain (i.e. not overly advanced or technical) language and explain both why the issue matters and how the student could practically resolve it.

- Prioritise findings by usefulness, and separate stronger concerns from context-dependent suggestions (e.g. function length).

# 3.0 Secondary Target Audience: Teachers of Beginner Python Programmers

## 3.1 Audience Profile

The secondary user is a teacher of these students (e.g. the course coordinator or tutors). They may want to see common problems across a class so they know what needs more or better teaching.

There is not enough evidence to give this audience a useful narrow age range. As a broader Australian benchmark, women made up 34% of university staff in STEM teaching and research roles in 2024, and men outnumbered women at every academic staffing level (Australian Government Department of Industry, Science and Resources, 2026a). This covers STEM university staff rather than introductory-programming teachers specifically, so it should be treated as an indication rather than an exact demographic profile.

## 3.2 User Stories

| **ID** | **User Story and Evidence/Rationale** |
| --- | --- |
| 1 | As a teacher of introductory Python, I want to enable or disable checks for an assignment or teaching stage.<br><br>**Evidence/Rationale:** Code-quality defect prevalence changes across programming topics and exercises (Effenberger & Pelánek, 2022), while Keuning et al. (2018) found that teachers often cannot easily adapt automated programming-feedback tools. |
| 2 | As a teacher of introductory Python, I want to adjust thresholds and reuse simple rule profiles, so that the tool matches the expectations of a particular course or assignment.<br><br>**Evidence/Rationale:** Educators vary in how severely they judge individual code-quality defects, although there is broader agreement about the relative importance of many issues (Řechtáčková et al., 2024, 2025). Adjustable thresholds and reusable profiles are proposed ways of providing this configurability. |
| 3 | As a teacher of introductory Python, I want an aggregate view of recurring issues across submissions, so that I can see which code quality problems may need a whole-class explanation.<br><br>**Evidence/Rationale:** Effenberger and Pelánek (2022) found clear topic-specific patterns in code-quality defects. A group-level summary is a proposed way of making similar patterns visible to teachers. |
| 4 | As a teacher of introductory Python, I want consistent feedback to be given to students at scale, so that students can get useful and predictable guidance without every submission needing the same manual review.<br><br>**Evidence/Rationale:** Řechtáčková and Pelánek (2026) identify manual code review as resource-intensive and difficult to scale, and report using EduLint across several educational settings, including a large CS1 course. |

## 3.3 Design Implications

- Provide per-check on/off controls, adjustable thresholds, and a small set of reusable profiles.

- Provide a group-level summary (e.g. for a class) including issue counts and representative examples.

- Keep student-facing wording visible to teachers and make severity levels easy to understand.

# 4.0 Overall Product Needs

- Educational feedback: explain clearly what was found, why it may matter, and one practical way to improve it.

- Beginner-friendly language: avoid using advanced technical language beyond what the students can understand.

- Prioritisation: avoid flooding students with too many warnings and distinguish strong concerns from suggestions.

- Configurability: allow checks and thresholds to be changed by the user (e.g. depending on assignment or teaching stage).

- Teacher overview: provide reusable settings and aggregate summaries.

# References

Australian Government Department of Education. (2026). *Key findings from the 2024 Higher Education Student Statistics*. https://www.education.gov.au/higher-education-statistics/student-data/selected-higher-education-statistics-2024-student-data/key-findings-2024-higher-education-student-statistics

Australian Government Department of Industry, Science and Resources. (2026a). *Teaching and research workforce in STEM and other fields*. STEM Equity Monitor. https://www.industry.gov.au/publications/stem-equity-monitor/workforce-data/teaching-and-research-workforce-stem-and-other-fields

Australian Government Department of Industry, Science and Resources. (2026b). *University enrolment and completion in STEM and other fields*. STEM Equity Monitor. https://www.industry.gov.au/publications/stem-equity-monitor/higher-education-data/university-enrolment-and-completion-stem-and-other-fields

Blok, T., & Fehnker, A. (2017). Automated program analysis for novice programmers. In J. Domenech, M. C. Vincent-Vela, E. de la Poza, & D. Blazquez (Eds.), *HEAd'17: Proceedings of the 3rd International Conference on Higher Education Advances* (pp. 1138-1146). Editorial Universitat Politècnica de València. https://doi.org/10.4995/HEAD17.2017.5533

Effenberger, T., & Pelánek, R. (2022). Code quality defects across introductory programming topics. In *Proceedings of the 53rd ACM Technical Symposium on Computer Science Education V. 1* (pp. 941-947). Association for Computing Machinery. https://doi.org/10.1145/3478431.3499415

Keuning, H., Jeuring, J. T., & Heeren, B. J. (2018). A systematic literature review of automated feedback generation for programming exercises. *ACM Transactions on Computing Education, 19*(1), Article 3. https://doi.org/10.1145/3231711

Řechtáčková, A., Pelánek, R., & Effenberger, T. (2024). Catalog of code quality defects in introductory programming. In *Proceedings of the 2024 on Innovation and Technology in Computer Science Education V. 1* (pp. 59-65). Association for Computing Machinery. https://doi.org/10.1145/3649217.3653638

Řechtáčková, A., Pelánek, R., & Effenberger, T. (2025). Code quality defects in introductory programming. *ACM Transactions on Computing Education, 25*(4), Article 52. https://doi.org/10.1145/3749996

Řechtáčková, A., & Pelánek, R. (2026). EduLint: A versatile tool for code quality feedback. In *Proceedings of the 57th ACM Technical Symposium on Computer Science Education V. 1* (pp. 922-928). Association for Computing Machinery. https://doi.org/10.1145/3770762.3772554
