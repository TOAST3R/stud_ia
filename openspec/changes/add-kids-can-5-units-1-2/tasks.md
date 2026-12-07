# Tasks

Verification runs the app in a browser (`python3 -m http.server` from the repo root, then open `http://localhost:8000`). Use the Playwright tools for screenshots and console checks. There is no test framework. "No console errors" is part of every browser check. Create test players for 4.º, 5.º and 6.º, and one with no school year.

## 1. Sections limited to school years (app.js)

- [ ] 1.1 In `js/app.js`, make `sectionsOf(sub)` drop sections whose `grades` do not include `me.curso` (a player with no `curso` keeps them). Verify in the console with a temporary section `{ grades: ['5'] }` on Inglés: it is listed for a 5.º player and absent for a 4.º player.
- [ ] 1.2 In `map()`, choose as `current` first the section whose `grades` include `me.curso`, then the existing rule. Verify that a 5.º player sees that section unfolded and a 6.º player still sees "5.º y 6.º" unfolded.
- [ ] 1.3 In the exam result, set `nextTerm = null` when `ses.sec.free`. Verify by passing and failing an exam of a temporary free section with an exam: the result never says "Se abre el Nivel …", and the open Inglés levels are unchanged.

## 2. Kids Can! 5 section and Unit 1 (ingles.js)

- [ ] 2.1 Add the `kc5` section (`free: true`, `grades: ['5']`, no `level`, 10-question exam titled "Examen Kids Can! 5") and give islands an optional unit number `n`. Verify on the 5.º map: the "Kids Can! 5" sea shows "¡Siempre abierto!" and its exam node is locked.
- [ ] 2.2 Add the Unit 1 data block (the 16 book words, each with a unique emoji and Spanish meaning, and the explicit spelling list). Add the island `kc5u1` (n 1, "Adventure sports") with listen, read and spell missions. Verify by playing each mission: every word is from Unit 1, and spelling "go kayaking" asks for the letters of "kayaking".
- [ ] 2.3 Add the "choose the form" generator for Unit 1: the present simple kinds (affirmative, negative, Do/Does question, short answer) and the present continuous kinds (affirmative, negative, What question), half and half, with options deduplicated, the Spanish rule in `explain` and the sentence in `explainListen`. Verify by playing the mission and with the self-check in 4.1: every kind appears, and every question has exactly one right option.
- [ ] 2.4 Add the "order the words" generator (word tiles without the full stop, first word lower-cased unless it is a name or "I", `byLabel`, reshuffled until the order differs). Add it to Unit 1. Verify that "Tom is wearing a helmet." and "Does your sister go surfing?" are solved by tapping in order, and the feedback shows and plays the full sentence.

## 3. Unit 2 (ingles.js)

- [ ] 3.1 Add the Unit 2 data block: the 10 book words, an animal facts table (size, weight, speed, with a comment on the "adult average" values), a comparative-forming function (-er, -r after e, doubled consonant, -y → -ier) and the curated fierce/noisy/scary pairs. Add the island `kc5u2` (n 2, "Endangered animals") with listen, read and spell missions. Verify that spelling never offers "polar bear" or "polar region", and that the comparative function gives bigger, heavier, faster, fiercer, noisier, scarier and smaller.
- [ ] 3.2 Add the comparatives "choose the form" generator: the adjective gap and the is/are gap, singular and plural subjects, negatives only when the reverse is true, using only pairs that differ by at least 1.5× plus the curated pairs, with wrong forms such as "more big", "biggest" and "noisyer". Verify by playing it: "A whale is ___ than a dolphin." accepts only "bigger", "Hippos ___ heavier than dolphins." accepts only "are", and the explanation gives the rule in Spanish.
- [ ] 3.3 Add "order the words" to Unit 2 with sentences from the true pairs. Verify that "A rhino is bigger than a polar bear." accepts either "a" tile first.

## 4. Integration checks

- [ ] 4.1 Run a console self-check (a temporary snippet, not shipped): 200 challenges from every Kids Can! 5 mission. Assert exactly one right option and no duplicate options in choice questions, an order that differs from the solution in order questions, unique emoji per unit, and, for every right comparison, that the facts table agrees. Verify zero failures.
- [ ] 4.2 Play through as a new 5.º player: open Unit 2 first without playing Unit 1, finish every mission of both islands, take the exam (10 questions, both units present), and check that the Inglés levels open or locked are the same before and after. Verify with screenshots of the map before and after and of the exam result.
- [ ] 4.3 Check visibility: the 4.º and 6.º players see no Kids Can! 5 sea, and the player with no school year sees it. Verify with one screenshot per player.

## Workflow follow-up

- Archive the change after review, then add Units 3–7 in later changes using the same section.
