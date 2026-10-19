# Code Smells

The brief asks for a <u>focused and justified</u> set of code-quality checks. The ranking below is our project prioritisation, based mainly on beginner relevance, prevalence and severity, and how useful and educational the resulting feedback can be.

Note that checks for each of these smells can be toggled on and off (no in-between state). Only some of them have adjustable properties.

| **Rank** | **Ease of Imp.** | **Code Smell** | **Example(s)** | **Justification** | **Adjustability** |
| --- | --- | --- | --- | --- | --- |
| 1 | **Easy**: code structure found via query | Redundant Boolean return | *if x > 5: return True / else: return False*<br><br>Better: *return x > 5* | Very strong beginner relevance, and very specific feedback can be provided. “Anti-patterns in Students’ Conditional Statements” found this to be one of the most common conditional anti-patterns in first-year Python submissions. “Code Quality Defects Across Introductory Programming Topics” also found it frequently. | N/A |
| 2 | **Hard**: difficult to match the structure of code wih different names | Duplicated code and logic | Repeated statements or calculations, the same code in several branches, or repeated blocks that could become a loop or function. | Major maintainability problem and directly related to decomposition and abstraction. “Code Quality Defects Across Introductory Programming Topics” found duplication to be one of the main defect categories across introductory Python solutions. “Code Quality Defects in Introductory Programming” also rates duplication highly. | Minimum repeated block size (e.g. default of 3 statements) |
| 3 | **Easy**: code structure found via query | Avoidable nested conditionals | *if a:<br> if b:<br> ...*<br><br>Possible: *if a and b: ...* | Common beginner conditional pattern and useful for teaching Boolean composition and clearer control flow. “Anti-patterns in Students’ Conditional Statements” found nested-if patterns across a large proportion of first-year students. | N/A |
| 4 | **Easy**: code structure found via query | Redundant indexing | *for i in range(len(items)):<br> print(items[i])<br> *<br><br>Possible: *for item in items* | Especially relevant when learning lists/strings and has a clear alternative. “Code Quality Defects Across Introductory Programming Topics” found redundant indexing particularly often in list and string exercises (pp. 944-945). | N/A |
| 5 | **Medium**: different methods of accessing global state | Unnecessary global state | A function that mutates a global score variable rather than taking it as a parameter and returning a new value. | Useful for teaching scope, parameters, return values and side effects. “Code Quality Defects in Introductory Programming” treats unnecessary global variables as an important beginner code-quality concern. Should normally be a suggestion, since globals are not always wrong. | N/A |
| 6 | **Easy**: code structure found via query | Mutable default arguments | *def f(items = []):<br> *<br><br>Better: default to None, then create the list inside | Python-specific issue that can cause real unexpected behaviour between calls, so it is more than a style preference. The Python Programming FAQ specifically warns that shared mutable defaults commonly catch novice programmers. | N/A |
| 7 | **Easy**: code structure found via query | Redundant Boolean comparisons | *if finished == True:*<br><br>Better: *if finished:* | Useful for teaching what Boolean expressions actually represent. “Code Quality Defects Across Introductory Programming Topics” found redundant Boolean comparisons in beginner solutions. | N/A |
| 8 | **Easy**: code structure found via query | Built-in name shadowing | *list = [...]<br> str = ...<br> sum = ...* | Concrete naming issue as it can hide Python built-ins and cause confusion later. “Code Quality Defects in Introductory Programming” includes built-in name shadowing as an important beginner defect. | N/A |
| 9 | **Medium**: some instances can be found via structural patterns | Unused / dead code | Unused variables, imports, or parameters, or code after an unconditional return. | Can indicate abandoned logic, unnecessary complexity or a misunderstanding of control flow. “Code Quality Defects Across Introductory Programming Topics” explicitly studied unused variables, parameters, functions/imports and unreachable code. “Catalog of Code Quality Defects in Introductory Programming” also gives unreachable code high severity. | N/A |
| 10 | **Easy**: code structure found via query | Unnecessary else | *if invalid:<br> return False<br> else:<br> process()*<br><br>Better: remove the *else* | Can make control flow more nested than necessary and has a very clear readability improvement. “Code Quality Defects in Introductory Programming” includes any unnecessary *else* and *elif* after a return, break or continue as a meaningful beginner defect. | N/A |
| 11 | **Easy**: line numbers directly accessible | Long functions / poor decomposition | Any function with a larger number of statements (not necessary lines). | Explicitly mentioned in the project brief and useful for teaching decomposition. Whether this is a problem is certainly contextual, however, and therefore should be presented as a suggestion rather than a hard error. | Function length threshold (e.g. around 20 statements as a starting default) |
| 12 | **Easy**: code structure found via query | Broad / swallowed exceptions | *except: pass<br> except Exception:* | Can make debugging difficult. A good educational check once exceptions are taught, but weaker evidence of prevailing among novice programmers compared to the higher-ranked smells, so it sits lower in the ranking. | N/A |

## Sources

Blok, T., & Fehnker, A. (2017). Automated Program Analysis for Novice Programmers.

Effenberger, T., & Pelánek, R. (2022). Code Quality Defects across Introductory Programming Topics. New York, NY, USA.

Naude, E., Denny, P., & Luxton-Reilly, A. (2024). Anti-patterns in Students' Conditional Statements. https://doi.org/10.48550/arxiv.2410.18989

Programming FAQ. (2026). https://docs.python.org/3/faq/programming.html

Řechtáčková, A., Pelánek, R., & Effenberger, T. (2024). Catalog of Code Quality Defects in Introductory Programming. New York, NY, USA.

Řechtáčková, A., Pelánek, R., & Effenberger, T. (2025). Code Quality Defects in Introductory Programming. ACM transactions on computing education, 25(4), 1-32. https://doi.org/10.1145/3749996
