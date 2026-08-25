# EduLint Notes

Here are some notes about EduLint that might be useful for this project.

- EduLint is explicit about NOT using LLMs and only using static analysis
- Static analysis is done with flake8 and pylint
- It provides an example set of code that you can run the tool on to illustrate it working, this might be a good thing to include in our tool
- It doesn't provide a specific solution to a problem, only provides predefined examples
    - This might be a good approach, as it encourages the user to solve it themselves, rather than just copying a generated solution
- It has a light mode vs. dark mode toggle, useful for accessiblity
- Some of the help messages are bad, such as for single-character variable names, where it doesn't explain why it's actually bad to do this
- Some of the warnings are not entirely useful or educational, for example "missing whitespace around operator" and "no newline at end of file"
