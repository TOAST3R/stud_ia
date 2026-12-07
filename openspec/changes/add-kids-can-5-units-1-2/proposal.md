# Proposal

## Why

The 5.º player studies English at school with the Macmillan *Kids Can! 5* pupil's book. The Inglés subject teaches general vocabulary and pronunciation by level, so it cannot be used to revise "the unit we are doing in class" before a test, and it has no grammar practice. Units 1 and 2 are the ones in progress now.

## What Changes

- Add a new sea to Inglés, **"Kids Can! 5"**, with one island per textbook unit, in book order. This change adds Unit 1 (Adventure sports) and Unit 2 (Endangered animals). Units 3–7 come in later changes.
- The sea is shown only to 5.º players (and to players with no school year set). For a 5.º player it is unfolded by default on the Inglés map.
- Every island in the sea is open from the start, so the child can go straight to the unit being taught. The sea's exam (10 questions from its islands) opens when every island is done. Passing it does not open or close any Inglés level.
- Each unit island has vocabulary missions that reuse the existing exercises (listen and tap, picture → word, spell) with the unit's word list.
- Each unit island adds grammar missions, which are new to Inglés:
  - **Choose the form**: a sentence with a gap and 2–3 options.
  - **Order the words**: build the sentence from shuffled words.
  - Unit 1 practises the present simple (go/goes, don't/doesn't, Do/Does questions and short answers) and the present continuous (am/is/are + -ing, with wearing and carrying). Unit 2 practises comparatives of short adjectives (faster, bigger, heavier, scarier, fiercer, noisier, smaller) with is/are.
- Only the units' word lists and grammar points are used. No images, texts, audio or sentences are copied from the book. All example sentences are written for the app.
- The word lists and grammar points come from photos of the pupil's book (Unit 1 pp. 8, 9, 12, 13; Unit 2 pp. 18, 19).

## Capabilities

### New Capabilities
- `english-textbook-units`: Inglés seas that follow a school textbook unit by unit, starting with *Kids Can! 5* Units 1 and 2. Covers which players see a textbook sea, its free-open islands and exam, the unit content, and the grammar exercises.

### Modified Capabilities
- `english-subject`: the "Four levels with exams" requirement says Inglés has exactly four levels. It changes so that Inglés has four levels *plus* textbook seas, which are not levels and do not take part in level unlocking.

## Impact

- `js/subjects/ingles.js`: new word lists, sentence data, grammar generators, two islands and the new section.
- `js/app.js`: support for a section limited to some school years (`grades`) and for unfolding it by default for those players. Free-section handling already exists (`free: true`, used by Zona de juegos and the arcade).
- No new widgets: "choose the form" uses the existing `choice` question, and "order the words" uses the existing `order` question with `byLabel`.
- Progress keys are new (`ingles.kc5`, `ingles.kc5u1.*`, `ingles.kc5u2.*`), so existing progress is unaffected.
