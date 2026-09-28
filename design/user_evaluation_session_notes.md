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
N/A

## Participant ID 5 ("4307")
N/A

## Participant ID 6
- Suggested having it take you to the line when clicking on the smell, and also temporarily highlighting a specific set of columns in the line rather than the whole line.
- Said that the "Redundant for loop indexing" description wasn't detailed enough.
    - Said in general the smell descriptions could include more of a "why" and a better explanation, not just "what" to do.
- Was not clear to them when and how the code smells would get refreshed.
- The function of the Critical/Minor/Major buttons seemed obvious to him.
