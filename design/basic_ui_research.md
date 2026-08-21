# Research for UI MVP

## Success Criteria from Brief
 - Configurable rules, thresholds, or feedback settings for instructors.
 - A usable workflow for submitting or selecting code, reviewing detected issues, and interpreting feedback.

## Example User Workflow
- Submit/select code
- Run analysis
- Review detected issues
- select an issue to explore further
- See/understand feeback
- Modify Code
- Re-run analysis

## Potential UI Components

#### Code Editor/Viewer
- Code import 
- Code viewing page
- line numbers
- syntax highlighting
- error highlighting

#### Issue Panel
- Issue list
- severity
- description

#### Feedback
- Dropdown from issue panel on a specific issue?
- gives suggested improvedment (e.g.` unsued variable here, are you sure you need to use this variable?`)

#### Issue Settings
- Enable/disable specific rules/issues
- Configure thresholds
- Configure feedback severity

---

## Possible Libraries

### PySide
 - More Modern
 - Heavier framework compare to Tkinter
 - More styling ability

 Will require learning a new framework, more research into using it is required to determine practicality

### Tkinter
 - Built in Python
 - Ligherweight (meant for small tools)
 - Less styling ability
 - Faster prototyping

 Simpler coding structure, very limited functionality (a large amount of build it yourself)

### Pywebview
Webviewer for python applications. Will allow to use basic web-dev languages to build a frontend, supports frameworks such as React.

Will allow for more styling and work on the experience of team members who have web-dev experience

### Non-Python Examples
 - Tauri (is rust based, but could figure out how to use python)
 - Electron (heavyweight, less recommended)

---

##### [Blog Talking about using different Python GUI](https://blog.logrocket.com/comparing-top-python-gui-frameworks/)


##### [Cool resource on GUIs built with different python GUI libraries](https://github.com/pythonguis/pythonguis-examples)

---

## MVP UI Proposal
***Place for basic UI design wireframes***