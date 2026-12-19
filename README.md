# Falcon recall

A spaced repetition game for exam maths, Python, machine learning and quant finance.
An independent study aid with original questions. Not affiliated with MBZUAI. Not investment advice.

## Folders

- `src/` is the code you edit
- `docs/index.html` is the finished page that GitHub Pages serves. Do not edit it by hand.
- `src/exam.js` holds the MBZUAI topic list, the courses and the exam checklist
- `src/code.js` holds the programming practice questions, with a skill, exam topics and a clue for each
- `src/explain.js` turns each line of code into plain words and holds the meaning of every function
- `src/run.js` is a small Python runner. It works out the result of every line of code in a question
- `src/logic.js` says for each programming question what it does, where to start and why that works
- `src/use.js` holds the worked example, Python code and output of every formula
- `vendor/katex/` is KaTeX 0.16.9 (MIT License), which draws the formulas

## Change something

1. Edit a file in `src/`
2. `node check.js` checks every card
3. `python3 check_code.py` runs the Python code of every formula (needs numpy)
4. `python3 build.py` rebuilds `docs/index.html`
5. Commit and push

## Publish

Settings > Pages > Deploy from a branch > `main` and `/docs` > Save
