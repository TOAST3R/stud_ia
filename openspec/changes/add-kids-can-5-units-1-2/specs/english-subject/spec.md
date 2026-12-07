# Spec Delta

## MODIFIED Requirements

### Requirement: Four levels with exams
Inglés SHALL have four levels: Infantil, 1.º y 2.º, 3.º y 4.º, 5.º y 6.º. Each level is a sea of islands with one exam of 10 questions drawn from that level's islands. Levels open by the same rules as Lógica and Geometría. Inglés MAY also have textbook seas (see `english-textbook-units`); they are not levels, and their islands and exams MUST NOT affect which levels are open.

#### Scenario: Levels open by school year
- **WHEN** a player in 3.º opens Inglés for the first time
- **THEN** the Infantil, 1.º y 2.º and 3.º y 4.º levels are open, the 3.º y 4.º level is unfolded, and 5.º y 6.º is locked

#### Scenario: Higher level unlocked by exam
- **WHEN** that player passes the 3.º y 4.º exam with 5 or more
- **THEN** the 5.º y 6.º level opens

#### Scenario: Islands open in order
- **WHEN** a level is open
- **THEN** its first island is open, each next island opens when every mission of the previous one has at least one star, and the exam opens when every island is done

#### Scenario: Textbook sea beside the levels
- **WHEN** a player in 5.º opens Inglés
- **THEN** the four levels open by the rules above, and the Kids Can! 5 sea is shown as well, without changing them
