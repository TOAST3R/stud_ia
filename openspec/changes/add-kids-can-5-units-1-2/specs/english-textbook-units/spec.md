# Spec Delta

## Purpose

Lets a child revise the English textbook used at school unit by unit, with vocabulary and grammar games that follow the book's units. It starts with Macmillan *Kids Can! 5* Units 1 and 2.

## ADDED Requirements

### Requirement: Kids Can! 5 sea for 5.º players
Inglés SHALL include a sea called "Kids Can! 5" with one island per textbook unit, in book order, each labelled with its unit number and topic. The sea MUST be shown to players in 5.º and to players with no school year set, and MUST NOT be shown to players in any other school year.

#### Scenario: A 5.º player opens Inglés
- **WHEN** a player in 5.º opens the Inglés map
- **THEN** the "Kids Can! 5" sea is listed and unfolded, showing "Unidad 1 · Adventure sports" and "Unidad 2 · Endangered animals"

#### Scenario: A 4.º player opens Inglés
- **WHEN** a player in 4.º opens the Inglés map
- **THEN** no "Kids Can! 5" sea is shown

#### Scenario: A 6.º player opens Inglés
- **WHEN** a player in 6.º opens the Inglés map
- **THEN** no "Kids Can! 5" sea is shown, and the 5.º y 6.º level is unfolded as before

### Requirement: Textbook islands open from the start
Every island in a textbook sea SHALL be open from the first visit, whatever the player has done before, so any unit can be revised on its own.

#### Scenario: Going straight to Unit 2
- **WHEN** a 5.º player with no Inglés stars taps the Unit 2 island
- **THEN** its missions open without having played Unit 1

### Requirement: Textbook sea exam
A textbook sea SHALL have one exam of 10 questions drawn from its islands. The exam opens when every mission of every island in the sea has at least one star. Its result MUST NOT open or close any Inglés level.

#### Scenario: Exam locked
- **WHEN** Unit 1 is done but a Unit 2 mission has no star
- **THEN** the Kids Can! 5 exam is locked

#### Scenario: Exam questions
- **WHEN** the player starts the Kids Can! 5 exam
- **THEN** it asks 10 questions, each from a Unit 1 or Unit 2 mission, and both units appear

#### Scenario: Exam does not change levels
- **WHEN** a 5.º player passes or fails the Kids Can! 5 exam
- **THEN** the open and locked Inglés levels are the same as before

### Requirement: Unit vocabulary missions
Each unit island SHALL have vocabulary missions using only that unit's word list: listen and tap the picture, see the picture and tap the English word, and spell a word by ordering its letters. Spelling uses one-word items of 3–8 letters (multi-word items such as "life jacket" are never spelt); a "go + activity" item is spelt as its activity word ("go kayaking" → "kayaking"). Every word MUST have its own picture, different from the others in that unit.

#### Scenario: Unit 1 listening
- **WHEN** a "listen and tap" question appears on the Unit 1 island
- **THEN** the word played is from the Unit 1 list (for example "kayaking") and every picture option is a Unit 1 word

#### Scenario: Unit 2 spelling
- **WHEN** a spelling question appears on the Unit 2 island
- **THEN** it is a one-word Unit 2 item such as "rhino" or "penguin", never "polar bear"

#### Scenario: Unit 1 spelling
- **WHEN** a spelling question plays "go kayaking"
- **THEN** the letters to order are those of "kayaking"

### Requirement: Unit 1 content
The Unit 1 island ("Adventure sports") SHALL use the pupil's book Unit 1 words: boots, flippers, helmet, mask, go caving, go kayaking, go rock climbing, go scuba diving, go snowboarding, go surfing, life jacket, wetsuit, knee pads, harness, rope, first aid kit. Its grammar is the present simple and the present continuous.

#### Scenario: Unit 1 word list
- **WHEN** the Unit 1 vocabulary missions are played many times
- **THEN** every word shown or played is one of those sixteen

### Requirement: Unit 2 content
The Unit 2 island ("Endangered animals") SHALL use the pupil's book Unit 2 words: grasslands, ocean, polar region, dolphin, hippo, lion, penguin, polar bear, rhino, whale. Its grammar is comparatives with "is/isn't" for one animal and "are/aren't" for many.

#### Scenario: Unit 2 word list
- **WHEN** the Unit 2 vocabulary missions are played many times
- **THEN** every word shown or played is one of those ten

### Requirement: Choose-the-form grammar mission
Each unit island SHALL have a grammar mission that shows an English sentence with one gap and 2 or 3 options, exactly one of them right. The feedback MUST show the whole right sentence, play it in English, and give the rule in Spanish.

#### Scenario: Present simple with a time expression
- **WHEN** a Unit 1 question shows "Tom ___ caving on Sunday." with "goes", "go" and "going"
- **THEN** only "goes" is right, and the feedback explains that "on Sunday" is a habit and that he/she adds -s

#### Scenario: Present simple negative
- **WHEN** a Unit 1 question shows "Emma ___ go surfing at the weekend." with "doesn't", "don't" and "isn't"
- **THEN** only "doesn't" is right

#### Scenario: Short answer
- **WHEN** a Unit 1 question shows "Does she go kayaking? Yes, ___." with "she does", "she do" and "she is"
- **THEN** only "she does" is right

#### Scenario: Present continuous
- **WHEN** a Unit 1 question shows "Look! Daisy ___ a helmet." with "is wearing", "wears" and "are wearing"
- **THEN** only "is wearing" is right, and the feedback explains in Spanish that "Look!" and "now" mean it is happening at this moment: am/is/are + -ing

#### Scenario: Short comparative
- **WHEN** a Unit 2 question shows "A whale is ___ than a dolphin." with "bigger", "more big" and "biggest"
- **THEN** only "bigger" is right, and the feedback explains that short adjectives add -er and that "big" doubles the "g"

#### Scenario: -y adjective
- **WHEN** a Unit 2 question asks for the comparative of "noisy"
- **THEN** "noisier" is right and "noisyer" is wrong

#### Scenario: Plural subject
- **WHEN** a Unit 2 question shows "Hippos ___ heavier than dolphins." with "are" and "is"
- **THEN** only "are" is right, and the feedback explains that "is" is for one and "are" for many

### Requirement: Order-the-words grammar mission
Each unit island SHALL have a grammar mission that shows a sentence's words shuffled and asks the player to put them in order. The shuffled order MUST differ from the right one. Repeated words are interchangeable. The sentence is played in English with the feedback.

#### Scenario: Unit 1 sentence
- **WHEN** the words "a", "wearing", "Tom", "helmet", "is" appear shuffled
- **THEN** tapping "Tom", "is", "wearing", "a", "helmet" in that order is correct

#### Scenario: Unit 2 sentence with a repeated word
- **WHEN** the sentence is "A rhino is bigger than a polar bear."
- **THEN** either "a" can be tapped first

### Requirement: True facts in comparisons
Every comparison sentence that the game presents as right SHALL be true about the real animals (for example, a whale is bigger than a dolphin, a dolphin is faster than a penguin).

#### Scenario: No false facts
- **WHEN** a Unit 2 question marks a comparison as the right answer
- **THEN** the comparison is true for those two animals

### Requirement: Original content only
Textbook islands SHALL use the book's topics, word lists and grammar points only. Pictures MUST be emoji, the audio MUST be the app's own speech, and every sentence MUST be written for the app, not copied from the book.

#### Scenario: Pictures and audio
- **WHEN** any Kids Can! 5 question is shown
- **THEN** its pictures are emoji and its English audio comes from the device's speech voice
