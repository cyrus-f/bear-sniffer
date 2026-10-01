# User Evaluation Report

## Summary

## Key Findings

- Code smell list refreshing needs to be far more intuitive and responsive, as it didn't seem obvious how the code smell list could be refreshed, including when moving between different files. Note that all participants voted for refresh-on-save.
    - (Jordan) Participants also suggested a button on the UI to refresh
- The ordering of smells in the tool window seems a bit random.
- They said it would be good if clicking on the smell in the sidebar took you to the line.
- Suggested having it show the code smell name when the text is hovered over.
- Users who didn't know about code smells were confused when using the tool
- Users didn't automatically find out about the filter buttons

### Bugs and Mistakes Found

- A few things with "Mutable Default Argument" smell:
    - If you launch the tool on a code file with this smell, you need to toggle the "Critical" display off and on again before it appears.
    - The smell is listed twice for the same line?
    - The line number associated with the smell seems to be one before the function header. If the function header is on line 1, it lists line 0!
    - I wonder if these issues are for all "Critical" smells, not just this one?
- The highlighted lines show up with "undefined" which was confusing

## Moving Forward

- Make sure the code smell list is refreshed on file save, and that it also updates when switching between files.
    - Either this or have a refresh button
- There should only be a single "no code smells found" visual, and it should ideally have the 3 buttons still showing. If you open a file where there are no code smells, it should still show the buttons, just for consistency.
- Critical/Minor/Major buttons need to provide more interactive feedback, consider reworking the appearance to make them more like conventional filters, and give them a hover effect.
    - Showing the number of errors of each type on the UI would also be great
- Decide on a clearer, consistent way of ordering the code smells. Considering that the smells are listed vertically, I think ordering based on line number might make the most sense.
- Make it so that clicking on the smell in the sidebar takes you to the line in the code.
- Show the code smell name when the underlined code is hovered over.
- For consistency, the command for tool should probably be "Bear Sniffer", not just "Bear Sniff".
- Present code snippets in the code smells description in a different font for clarity
- Update the README to include desciption of code smells

### Bugs and Mistakes to Fix

- There are spelling and punctuation mistakes in the code smells that make the tool seem a bit amateur.
- Make sure "Mutable Default Argument" is not showing up duplicated, and that it is properly appearing when first launching the tool rather than needing you to toggle the "Critical" smell display off and on before it shows. It also needs to be associated with the correct line number (that of the function header).
