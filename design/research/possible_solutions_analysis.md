---
author : Cyrus
---

# MVP research for Friday meeting

# MVP Functionality outline

example we can run in the terminal:

```markdown
staticAnalysis helloworld.py
```

output:

- list of line numbers (And a code excerpt from there)
- for each assigned a code smell
- a suggested solution to that error and explanation of why its bad

Harry - code smells
will - UI
jack - TreeSitter
cyrus - exisiting solutions
willow - static analysis methods
jordan -  Concurrency in Python (threads, processes etc)

# my research

- deeper summary of the project brief to know what key features we need and inform  creation of the epics and stories within our meeting
- experiment with PyLint
- experiment with SonarQube
- find research papers to support decisions

## Summary of Brief

The final prototype should demonstrate a practical workflow for analysing student code, presenting feedback,
and supporting reflection on code quality. It should be evaluated using real, anonymised, or synthetic
student-style code submissions.

### Common issues in student code

- long functions
- duplicated logic
- unclear naming
- deeply nested conditionals
- poor decomposition
- unnecessary global state
- and inconsistent error handling

### Goals

- maintainability
- design quality
- helps students notice code quality issues and understand why they matter
- provide useful, educational feedback
- don’t just reduce programming style to a rigid checklist
- don’t discourage reasonable alternative solutions

## Brief

- design, build, and evaluate a **Prototype** Static analysis tool
- detects **selected** maintainability issues in student programming **assignments**
- code —> feedback that helps students improve readability, structure, and design.
- may focus one language (python)
- may select a set of quality concerns **(should not aim to detect every possible issue.)**
    - excessive nesting
    - long functions
    - duplicated logic
    - unclear structure
    - poor decomposition
    - or limited use
    of abstraction
- choose a focused set of checks and justify why these are useful
- provide clear, actionable explanations suitable for students
- EG “rather than only reporting that a
function is too long, the tool might identify signs that the function is doing multiple jobs and suggest ways
the student could think about separating responsibilities.”

### Teacher Features

- allow checks or thresholds to be configured
- adjust to align with the concepts being taught
- reporting view or dashboard to understand common issues

### Success Criteria

| Criterion | Decision |
| --- | --- |
| A clear target user group, such as first-year programming students, tutors, or course coordinators. | First year Programming students |
| A focused and justified set of code quality issues to detect. | CHOOSE |
| A working prototype that can analyse source code in at least one programming language. | Python |
| Feedback that explains why an issue may matter, not only that a rule has been violated. |  |
| Configurable rules, thresholds, or feedback settings for instructors. |  |
| A usable workflow for submitting or selecting code, reviewing detected issues, and interpreting feedback. | Terminal Based for now, will integrate GUI or VSCode/Github integration later |
| A reporting or summary view showing common issues across multiple submissions or projects. |  |
| A distinction, where possible, between serious maintainability concerns and stylistic preferences. |  |
| Evaluation using real, anonymised, or synthetic student code samples. | use some of our own code, and some AI generated code to evaluate the tool |
| Evidence of user-centred design, such as feedback from students, tutors, or teaching staff. | Conduct Interviews and demos |
| Justified technical decisions about parsing, analysis, rule design, reporting, and feedback generation. |  |
| Consideration of privacy, academic integrity, and responsible use of student code. |  |
| A polished final demonstration showing how the tool supports learning and teaching. |  |

## Pylint

We examine pylint as an existing solution because:

Pylint is "widely used and widely accepted in the Python community, as well as being highly configurable. It is also well integrated into IDEs such as PyCharm and VS Code." (van Oort et al., 2021)

### Limitations

"Pylint cannot reliably check for correct usage of imported dependencies, including prominent ML libraries such as PyTorch." (van Oort et al., 2021)

"the Pylint messages pointlesss-statement, expression-not-assigned and wrong-import-statement produce false positives in notebook-style code."

 (van Oort et al., 2021)

install with 

```bash
pip install pylint
```

can run 

```bash
pylint file.py
```

and receive a list in the terminal of errors and an overall **Score** for your code. 

example:

```bash
************* Module example
example.py:5:0: W0105: String statement has no effect (pointless-string-statement)
example.py:8:0: C0115: Missing class docstring (missing-class-docstring)
example.py:9:4: C0116: Missing function or method docstring (missing-function-docstring)
example.py:11:4: C0116: Missing function or method docstring (missing-function-docstring)

------------------------------------------------------------------
Your code has been rated at 5.56/10 (previous run: 6.25/10, -0.69)
```

- this is good inspiration for our first MVP sprint
- create a terminal based application that, given a short list of code smells, can output line numbers and issues like this
- can later integrate a GUI and extra features on top
- 

## SonarQube

- runs in docker
- has a web interface
- dashboard separated into maintainability, security etc
- with a score and details for each section
- 
- inspiration for our next stages after the MVP

## Ideas

- have a config.json file to choose strictness, which smells to prioritise etc
- can edit config through terminal commands or a web/GUI page to make it more user friendly

## Sources

- van Oort, B., Cruz, L., Aniche, M., & van Deursen, A. (2021). The Prevalence of Code Smells in Machine Learning projects. 2021 IEEE/ACM 1st Workshop on AI Engineering - Software Engineering for AI (WAIN), 1–8. https://doi.org/10.1109/WAIN52551.2021.00011
- https://pylint.org/
- https://www.sonarsource.com/products/sonarqube/