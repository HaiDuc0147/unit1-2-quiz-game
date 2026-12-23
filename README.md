# Quiz Quest — Share It 3 Review

A two-team classroom quiz board game for the projector. Pick the topic on the first screen.

**Play:** https://haiduc0147.github.io/unit1-2-quiz-game/

| Topic | Direct link |
|---|---|
| Unit 1 & 2 · Family & Healthy Food (36 questions) | https://haiduc0147.github.io/unit1-2-quiz-game/?topic=unit1-2 |
| Unit 3 · The Weather & Free Time (30 questions: 60% vocabulary, 40% model sentences) | https://haiduc0147.github.io/unit1-2-quiz-game/?topic=unit3 |
| Unit 4 · After School (36 questions: 14 vocabulary, 22 model sentences) | https://haiduc0147.github.io/unit1-2-quiz-game/?topic=unit4 |
| Unit 7 · At the Park (36 questions: 18 vocabulary, 18 model sentences) | https://haiduc0147.github.io/unit1-2-quiz-game/?topic=unit7 |

**Hear the sounds:** https://haiduc0147.github.io/unit1-2-quiz-game/sounds.html

## How to play
1. Choose a topic, then type the team names, pick avatars, the number of cards (4–48), surprise cards, points and timer.
2. A team picks a number. Tap the option the team says: the answer is revealed and points are given automatically, with a sound.
   (Or use ✓ Correct / ✗ Not this time, or 👀 Show answer for no points.)
3. Press Next ▶. Turns switch automatically.
4. Surprise cards: ⭐ bonus, 💣 lose points, 🎁 give points, 🧲 take points, 🔄 swap scores, 🎈 pop a balloon (5, 10 or 20 points), 🎈 free turn.

Teacher shortcuts: `1`–`4` team's answer · `C` correct · `X` not this time · `Space` show answer / next · `Esc` close.
Hover a team's score to add or take away 5 points by hand. The game saves itself (one saved game per topic), so a refresh can be resumed.

## Add a new topic
1. Copy `topics/unit3.js` to a new file, then change `id`, `key`, `title`, `subtitle` and the questions.
2. Put its pictures in `images/<topic>/`.
3. Add `<script src="topics/<your-file>.js"></script>` to `index.html`.

The new topic appears on the first screen, and `?topic=<key>` opens it directly.

Pictures are clipart from the web, used for classroom teaching only.
