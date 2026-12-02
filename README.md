# Tiempos

A small static website for learning and practising verb tenses, with two courses:

- **Learn Spanish** (interface in English): 7 Spanish tenses, 48 common verbs. Link: `?learn=spanish`
- **Aprender inglés** (interfaz en español): 8 English tenses, 64 common verbs. Link: `?learn=english`

Each course has:

- **Learn**: what each tense means, when to use it, how to build it, and the tense pairs people mix up most.
- **Verb tables**: every verb in every tense, with irregular forms highlighted.
- **Practice**: conjugate, choose the tense from context, or recognise a form. Missed forms come back more often, with a sound for right and wrong answers.

No build step: open `index.html` or serve the folder. Progress is saved in the browser, separately per course.

| File | What's in it |
| --- | --- |
| `js/spanish-engine.js` | Spanish conjugation rules and verb list |
| `js/spanish.js` | Spanish course content (explanations, context sentences, notes) |
| `js/english.js` | English conjugation rules, verb list and course content |
| `js/app.js` | Shared interface, practice logic, sounds |
