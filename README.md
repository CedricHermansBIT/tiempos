# Tiempos

A small static website for learning and practising verb tenses, with two courses:

- **Learn Spanish** (interface in English): 12 Spanish tenses and moods, including *ir a* + infinitive, the pluscuamperfecto, the imperfect subjunctive and positive and negative commands, with 57 common verbs, reflexive verbs among them. Link: `?learn=spanish`
- **Aprender inglés** (interfaz en español): 11 English tenses, including *going to*, *used to* and the present perfect continuous, plus questions and negatives with *do / does / did*, with 64 common verbs. Link: `?learn=english`

Each course has:

- **Learn**: what each tense means, when to use it, how to build it, and the tense pairs people mix up most. Example sentences can be read aloud.
- **Verb tables**: every verb in every tense, with irregular forms highlighted. Click a form to hear it.
- **Practice**, with these modes:
  - **Conjugate**: tense and person given, type the form.
  - **In context**: hand-written sentences where you work out the tense yourself.
  - **Listen**: hear a form and type it.
  - **Recognise**: pick the tense of a form.
  - **Stories**: fill in every verb in a short story.
  - **Questions & negatives**: English course only.
  - **Test**: 20 questions with your score and mistakes at the end.

Wrong answers name the mistake: wrong person, wrong tense, a regular ending on an irregular verb, a missing stem change or reflexive pronoun, a missing *-s*… Missed forms come back more often. There are sounds for right and wrong answers, answers are read aloud with the browser's built-in voices, and the Spanish course has accent shortcuts (`a'` → á, `n~` → ñ, `u"` → ü).

No build step: open `index.html` or serve the folder. Progress is saved in the browser, separately per course.

| File | What's in it |
| --- | --- |
| `js/spanish-engine.js` | Spanish conjugation rules and verb list |
| `js/spanish.js` | Spanish course content: lessons, sentences, stories, explanations |
| `js/english.js` | English conjugation rules, verb list and course content |
| `js/app.js` | Shared interface, practice modes, speech, sounds |
