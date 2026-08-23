# Static analysis techniques
https://dl.acm.org/doi/pdf/10.1145/101085.101095
identified existing syle checking programs that aimed to generate a single score
for the style of a program. One technique it identified in the analysed style
checkers was creating a 'style score' for an analysed taking a weigted sum of
style errors 

https://dl.acm.org/doi/pdf/10.1145/948086.948088
Identified 2 style concern areas in pascal programs - layout and identifiers.
Layout contained subfeilds aiming for:
 1. Some intemediate number of non-indentation characters
 2. Percentage of lines that had comments
 3. Number of lines that were indented in any way (higher is better)
 4. Number of blank lines (higher is better)
 5. Number of spaces within statements (higher is better)


Identifiers contained subfeilds aiming for:
 6. High ratio of procedures and functions to lines
 7. High number of different keywords used
 8. High average length of programmer defined names
 9. High number of unique identifier names
 10. Minimal usage of labels and goto.
 
Of these style concerns, 10 has no application to python and, 1, 3, 4, and 5 are
functionaly covered by existing PEP8 style checkers. Concern 6 functions
similarly to line length checks, and concern 7 may be counterproductive to
beginner programmers if done with all of pythons features.

Concern 2 provides an interesting idea on how commenting can be assesed, and it
may be beneficial to adapt a modified version into our solution, prehaps
limiting it to functions over a certain length. Concerns 8 and 9 provide a way
of mesuring the effecacy of names, although Rees M. had a 0 weight for the
number of unique identifier names used when marking.

https://web.cs.ucdavis.edu/~devanbu/teaching/289/Schedule_files/baker-wcre95.pdf
Described a way to recognise duplicated code segments. This includes hashing
lines to detect duplicates in a codebase. It describes multiple algorithms for
identical subsequence detection, aswell as a method of substitution that allows
for non-identical variable names. These techniques could be used to implement
duplicate code checks, aswell as allowing for feedback on who to split functions
into component peices.

http://www0.cs.ucl.ac.uk/staff/jkrinke/publications/ast01.pdf
Describes another wya to identify code repetition. It may be beneficial to
concider both approaches before deciding on an implementation.

Due to the use of constructors to set class parameters, it may be beneficial to
ignore `__init__` methods when searching for duplicates. In fact, all 'dunder'
methods might benifit from being ignored.
