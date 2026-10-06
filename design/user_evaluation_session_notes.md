# User Evaluation Session Notes

## Participant ID 0
- used their own laptop
- opened csse1001 assignments and other python code etc
- had mostly positive feedback
- we should add to the docs: press “enable extension” before use
- doesnt work in restricted mode vscode
- hover diagnostic just says undefined no info ☹️
- check whether colours change based on severity in underline
- potential to make a command line tool
- happy with rerunning the command with ctrl shift p not intense demand for refresh button

## Participant ID 1
- It was a little awkward, they just pulled open a file from their old CSSE1001 assignment and it didn't show any code issues.
    - But there seems to be 2 different displays for when there are no smells?
- I had to tell them to manually add a function with the "Mutable Default Argument" smell, but the plugin window wouldn't update after saving the file.
    - I then had to tell them to reopen the Bear Sniffer window, and this time the Critical/Major/Minor tabs appeared, but it still said "no code smells". Then I had to get them to click on those tabs (toggle them on and off) for the options to appear.
- "Mutable Default Argument" showed up twice for the same line?
- They deleted the code with the smell but it wouldn't update, they found this strange.

## Participant ID 2
- Used my own laptop this time with prepared code files definitely containing smells, for easiness and so that the tool's features could properly be shown.
- They updated the code with the smell but it wouldn't update, found this strange.
- They said it would be good if clicking on the smell in the sidebar took you to the line.
- Didn't use the Critical/Minor/Major buttons on their own accord.
    - My inference is that it could be clearer that these are in fact buttons (e.g. add an on-hover effect or just make them appear more button-like).
- Didn't seem clear to them when the code smells would get refreshed?
    - Also was confused that the code smell list didn't seem to update when switching between open code files.

## Participant ID 3
- Suggested having it show the code smell name when the code is hovered over.
- For "Broad Exception" smell, it seemed to list the line of the function as the erroneous line, not the actual "except" line.
    - Note that this might only be for the specific case where the function is entirely just a try-except block?
- Suggested the idea of using an LLM to give feedback specific to your code.
- Also didn't use the Critical/Minor/Major buttons on their own accord.
- Said that the ordering of smells seemed a bit random.
- Didn't seem clear to them when the code smells would get refreshed.

## Participant ID 4 ("Jack Heard")
- Tested using my (Jordan) computer using the smelly-tests
- Didn’t know what code smells are
- Did detect the filter toggle thing, thought it was clear and good but had some issues figuring it out
- The undefined underline thing was confusing (the way the code smell line is highlighted)
- Indicating a spread of lines rather than a single line (for smells spanning multiple lines) would be clearer 
- What broad exception means isn’t fully clear (add a specific exception)
- Once you select an underline thing, you can go up and down by selecting an arrow which is cool.

## Participant ID 5 ("4307")
- Tested using my (Jordan) computer using the smelly-tests
- Doesn’t know what code smells (I forgot to put that in README oops)
- Was able to figure out how to use it fairly easily
- Liked the labelling and colour coding
- Wanted a hyperlink between an issue and the line its on
- Collapse all of the expanded code smells might be nice
- Assumed that the sniffer is correct (even when it was wrong on nested-conditionals.py)
- Got “no active editor” pop up, whatever that is we ignored it
- Accidentally selected the issues degree filter and thought it was cool
- Wanted it to show the number of error of each degree on the UI (i.e. 3 minor errors, etc)
- Different font or quotes or something to indicate code in code smell explanations would make it easier to see
- The way Bear-sniffer highlights a line doesn’t make it obvious why the line is there, it just looks like a bug currently
- Add a refresh button

## Participant ID 6
- Suggested having it take you to the line when clicking on the smell, and also temporarily highlighting a specific set of columns in the line rather than the whole line.
- Said that the "Redundant for loop indexing" description wasn't detailed enough.
    - Said in general the smell descriptions could include more of a "why" and a better explanation, not just "what" to do.
- Was not clear to them when and how the code smells would get refreshed.
- The function of the Critical/Minor/Major buttons seemed obvious to him.

---

# From the Week 10 Studio Session

## Participant ID 7
- Liked the UI
- Found bug where the the highlighting diagnostic lines do not match to the UI
- Could not make a critical code smell show up.
- Thought putting an agent (llm) into the description would be informative
- Liked the accuracy of the implementation (seeing what went wrong and why to fix it is very accurate)

## Particpant ID 8
- Found bug where the code wasn't being sorted (using the command palette to open bear sniffer, causes unsortedness)
- Counts in the issue numbers weren't updating
- Found issue with incorrect line numbering between vscode and UI
- redundant if statement spelling mistakes
- Would want to change smells when changing file (auto refresh on file change)
- was forgetting what file the smells currently show (display file name in window)

## Participant ID 9
- Wanted to use Claude to write a large python file and see how well the code sniffer works
- Did prompt for a few of the code smells we have implemented
- Highlighting code smells takes you to wrong line in big test file

## Participant ID 10
- Had to be shown the command palette to use bear sniffer (common for all testers)
- Had to be told of the refresh button after switching files (tried to relied on using the command palette again)
- Liked how it jumped you to the correct line
- Needed to close the description box and open to go back. Might want a go to button or method?
- Needed prompting on how to fix an error. At the end did manage to fix it, and liked how it said the change was fixed.
- Like the process that was done
- if was using it explanations were good, short and easy to read.
- if using this would really like it and was plenty for use.
- picked up errors well, and liked the transporting to the line.




