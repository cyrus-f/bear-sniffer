---
author: Cyrus Forudi
---
# Potential Frontend Frameworks

## Streamlit

" Turn your data scripts into shareable web apps in minutes.
All in pure Python. No front‑end experience required."

(Streamlit.io, 2026)

This will be the easiest frontend to integrate into an existing solution. It runs in pure python without having to split the development across different languages like JavaScript.

There are however limititations. You can only use the prebuilt blocks from the Streamlit library to assemble the site. If we require custom HTML elements that are not included then it may be difficult to incorporate them. 

Should judge this before starting.


## Gradio

" Create web interfaces for your ML models in minutes. Deploy anywhere "

(Gradio.io, 2026)

This is similar to streamlit, but focused on ML and AI applications. Likely less suitable. 


## Write our own React web app

This option has the most flexibility as we can create our own custom elements using JSX. I have experience in full stack development using react. 

Need to choose a framework though do we use 

- Vite
- NextJS

## Proposed Plan

We write the initial MVP in Streamlit for its ease of use and immediate visuals. Then in the coming sprints, switch over to a simple React Web App with Vite.

This will enable rapid developement feedback cycle in the early stages due to ease of use of Streamlit directly in the python codebase. 

Then stepping into a more custom and less rigid framework once we have a well defined product so we can integrate more specific features.


## References
- https://streamlit.io/
- https://gradio.app/