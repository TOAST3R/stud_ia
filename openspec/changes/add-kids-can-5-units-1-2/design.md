# Design

## Context

- Inglés (`js/subjects/ingles.js`) is a list of islands (`UNITS`) grouped into four level sections `n0`–`n3`. Each section has `level` (0–3) and a 10-question exam. Missions are `{ id, title, desc, gen, rounds }`, and `gen` returns a challenge object for a widget (`choice`, `order`, `memory`).
- `js/app.js` already supports **free sections** (`free: true`, used by Zona de juegos and the arcade). All of a free section's units are open, `termSecs()` excludes it from term or level unlocking, and the map renders it after the normal sections with the status "¡Siempre abierto!".
- There is no section visibility by school year. `forAge()` filters whole subjects only. The unfolded section is chosen in `map()` as "the level of the player's school year, else the first open, not-passed term".
- The `order` widget takes `items: [{ label, rank }]` and `byLabel` (equal labels are interchangeable). That is all "order the words" needs.
- The `choice` widget takes HTML option labels, `listen`, `explain` and `explainListen`. That is all "choose the form" needs.
- The app has no test framework. Verification is in the browser plus console self-checks, as in the archived `add-ingles-ocean-theme` change.

## Goals / Non-Goals

**Goals:**
- One textbook section that can grow to Units 3–7 by adding data and islands only.
- Grammar generators that are data-driven, so each later unit adds sentence data rather than code.

**Non-Goals:**
- No new widget types, no typing or free-text answers, no microphone.
- No phonics, reading or listening-comprehension missions from the book.
- No change to how the four Inglés levels unlock.

## Decisions

### 1. The textbook sea is a free section limited to some school years
Section: `{ id: 'kc5', key: 'ingles.kc5', free: true, grades: ['5'], title: 'Kids Can! 5 · Pupil\'s Book', subtitle: …, exam: { title: 'Examen Kids Can! 5', … , rounds: 10 } }`, with no `level`.

- `free: true` gives "every island open" and "does not affect levels" for free.
- New `grades` on a section: `sectionsOf(sub)` drops a section whose `grades` does not include `me.curso` (a player with no `curso` sees it). Every caller (map, locks, exams, progress) then agrees on what exists.
- In `map()`, `current` first looks for a section whose `grades` include `me.curso`, then falls back to today's rule. So a 5.º player sees Kids Can! 5 unfolded, and the 5.º y 6.º level is still listed and can be unfolded with one tap.

*Alternative:* a separate subject "Kids Can! 5" on the home screen. Rejected because it splits Inglés progress and theme, and the proposal asks for it inside Inglés.
*Alternative:* islands inside level `n3`. Rejected because they would follow the "open in order" rule and be shown to 6.º players too.

### 2. Fix the exam result for free sections
At the end of an exam, `nextTerm` is `terms[indexOf(...) + 1]`. For a free section, `indexOf` is -1, so it would announce "Se abre el Nivel Infantil". Set `nextTerm = null` when `ses.sec.free`. This is a latent bug that shows up as soon as a free section has an exam.

### 3. Unit data lives in one block per unit
The word lists come from the pupil's book pages the user photographed (Unit 1 pp. 8 and 12, Unit 2 p. 18). Only the words are used. Pictures are emoji, and each one is unique within its unit.

**Unit 1** (16 words): boots 🥾, flippers 🩴, helmet ⛑️, mask 🥽, go caving 🦇, go kayaking 🛶, go rock climbing 🧗, go scuba diving 🤿, go snowboarding 🏂, go surfing 🏄, life jacket 🦺, wetsuit 🩱, knee pads 🦵, harness 🧷, rope 🪢, first aid kit 🩹. The spelling list is explicit: the activity word of each "go …" phrase (caving, kayaking, climbing, diving, surfing) plus the one-word items of 3–8 letters (boots, flippers, helmet, mask, wetsuit, harness, rope). "snowboarding" has 12 letters and is left out.

**Unit 2** (10 words): grasslands 🌾, ocean 🌊, polar region 🧊, dolphin 🐬, hippo 🦛, lion 🦁, penguin 🐧, polar bear 🐻‍❄️, rhino 🦏, whale 🐋. Spelling uses the existing `spellable()` filter, which keeps ocean, dolphin, hippo, lion, penguin, rhino and whale.

### 4. Unit 1 grammar: two halves, as in the book
**Present simple (Lesson 2).** Generated from subject × "go + activity" × time expression.
- Subjects: `I`, `You`, `We`, `They`, `My brother and sister`, and third person `Tom`, `Emma`, `My mum`, `My grandpa`.
- Time expressions: `at the weekend`, `in the morning`, `on Sunday`, `on Monday`, `on Saturday`.
- Question kinds, picked at random:
  - Affirmative: `Tom ___ caving on Sunday.` Options: goes / go / going.
  - Negative: `Emma ___ go surfing at the weekend.` Options: doesn't / don't / isn't. The plural form is `don't`.
  - Question: `___ your sister go kayaking?` Options: Does / Do / Is.
  - Short answer: `Does she go kayaking? Yes, ___.` Options: she does / she do / she is, and the negative variants (she doesn't / she don't / she isn't).
- Explain: "Con he/she el verbo añade -s (goes) y en negativa usa doesn't + verbo sin -s."

**Present continuous (Lesson 5).** Generated from subject × verb × object, with `Look!`, `now` or `at the moment`.
- Verbs and objects: `wearing` + {boots, flippers, a helmet, a mask, a life jacket, a wetsuit, knee pads, a harness}; `carrying` + {a rope, a first aid kit, a harness}; and activities without an object: `surfing`, `kayaking`, `snowboarding`, `climbing`, `diving`.
- Forms: `am`/`'m`, `is`/`'s`, `are`/`'re`, and the negatives `'m not`/`isn't`/`aren't`. Options show the full form (`is wearing`).
- Question kinds:
  - Affirmative: `Look! Daisy ___ a helmet.` Options: is wearing / wears / are wearing.
  - Negative: `I ___ a wetsuit now.` Options: 'm not wearing / isn't wearing / don't wearing.
  - Question: `What ___ Tom carrying?` Options: is / are / does.
- Explain: "Look!, now = está pasando ahora → am/is/are + verbo con -ing."

**Choose the form** mixes both halves, half and half. **Order the words** builds sentences from both halves: `Tom is wearing a helmet.`, `My mum goes caving on Sunday.`, `Does your sister go surfing?`. They have 4–7 words and are reshuffled until the order differs.

### 5. Unit 2 grammar: comparatives with true facts
- Each animal has approximate `size` (length in m), `weight` (kg) and `speed` (km/h). The adjectives pair up with them: big/small ↔ size, heavy ↔ weight, fast/slow ↔ speed. These are the book's adjectives (Lesson 2), plus small and slow as opposites.
- **Truth rule**: two animals are compared on a measured attribute only when the larger value is at least 1.5 × the smaller. For the adjectives that are not measurable (fierce, noisy, scary), there is a small curated list of clearly true pairs written for the app, such as "A lion is noisier than a penguin." and "A polar bear is fiercer than a dolphin." Pairs that experts dispute (rhino against hippo weight, hippo against rhino fierceness) are not used.
- The comparative is built by a function that covers add -er (fast → faster, small → smaller), add -r after a final e (fierce → fiercer), double the consonant (big → bigger), and -y → -ier (heavy → heavier, noisy → noisier, scary → scarier). Wrong options are made from typical mistakes: `more big`, `biggest`, `bigest`, `noisyer`, `more noisy`.
- Singular or plural: half of the sentences use `A rhino is` and half use `Rhinos are`. A third question kind gaps the verb: `Hippos ___ heavier than dolphins.` Options: are / is (and isn't/aren't when the sentence is negative).
- Negative sentences (`isn't` / `aren't`) are used only when the reversed comparison is true: "Penguins aren't faster than dolphins."
- **Order the words**: sentences built from the true pairs. Tiles show the words without the final full stop. The first word is lower-cased unless it is a name or "I", so the capital letter gives no clue and the two "a" tiles are identical (`byLabel` lets either go first). The explanation shows the sentence with its capital letter and full stop. Unit 1 sentences use the same rule.

### 6. Island and mission layout
```
island('kc5', 0, 'kc5u1', 'Adventure sports', 'Adventure Island', '🧗', [listen, read, spell, forma, ordena])   n: 1
island('kc5', 1, 'kc5u2', 'Endangered animals', 'Wild Island', '🦏', [listen, read, spell, forma, ordena])        n: 2
```
`u.n` makes the map show "Unidad 1 · Adventure sports" through the existing `unitLabel()`. `island()` sets `young: false` for this section.

## Risks / Trade-offs

- [Emoji for some words are approximate (🦇 caving, 🩴 flippers, 🧷 harness)] → Each picture is unique within its unit, the word is played and its Spanish meaning shown in feedback, and listening questions never put two items with the same picture side by side (existing `others()` rule).
- [Animal facts are approximate] → The 1.5× rule avoids close calls. The values are averages for adult animals (blue whale for "whale", emperor penguin for "penguin"), noted in a comment.
- [Speech engines read "Look!" or names oddly] → Names are common English names. The sentence is played with the feedback only, not as the question.
- [Free sections now have an exam for the first time in Inglés] → Decision 2 fixes the one place that assumed otherwise. Verification covers the result screen.

## Migration Plan

No data migration: the new progress keys (`ingles.kc5u1.*`, `ingles.kc5u2.*`, exam `ingles.kc5`) do not collide with existing ones. Rollback is reverting the commit. Stars earned in the sea stay in storage harmlessly.

