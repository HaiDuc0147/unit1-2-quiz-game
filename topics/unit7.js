/*
  Topic: Share It 3 · Unit 7 (At the Park: things at the park & numbers 11–20).
  36 questions: 18 vocabulary + 18 model sentences.
  Format: see topics/unit3.js.
*/
(window.QUIZZES = window.QUIZZES || []).push({
  id: "share-it-3-unit7",
  key: "unit7",
  emoji: "🛝🔢",
  title: "Unit 7 Review",
  subtitle: "Share It 3 · At the Park",
  questions: [
    // ===== Vocabulary (18) =====
    // At the park (Lesson 1)
    { id: 1, topic: "At the park", level: 1, img: "images/unit7/women.jpg", q: "Who are they?", options: ["men", "women", "children", "swings"], answer: 1 },
    { id: 2, topic: "At the park", level: 1, img: "images/unit7/men.jpg", q: "Who are they?", options: ["men", "women", "children", "swings"], answer: 0 },
    { id: 3, topic: "At the park", level: 1, img: "images/unit7/lake.jpg", q: "What is it?", options: ["a slide", "a seesaw", "a lake", "a picnic table"], answer: 2 },
    { id: 4, topic: "At the park", level: 1, img: "images/unit7/picnic-table.jpg", q: "What is it?", options: ["a lake", "a slide", "a seesaw", "a picnic table"], answer: 3 },
    { id: 5, topic: "At the park", level: 1, img: "images/unit7/children.jpg", q: "Who are they?", options: ["women", "men", "children", "swings"], answer: 2 },
    { id: 6, topic: "At the park", level: 1, img: "images/unit7/swings.jpg", q: "What are they?", options: ["slides", "swings", "seesaws", "picnic tables"], answer: 1 },
    { id: 7, topic: "At the park", level: 1, img: "images/unit7/slide.jpg", q: "What is it?", options: ["a slide", "a seesaw", "a lake", "a picnic table"], answer: 0 },
    { id: 8, topic: "At the park", level: 1, img: "images/unit7/seesaw.jpg", q: "What is it?", options: ["a picnic table", "a lake", "a slide", "a seesaw"], answer: 3 },

    // Numbers 11–20 (Lesson 4)
    { id: 9, topic: "Numbers 11–20", level: 1, img: "images/unit7/number-11.jpg", q: "What number is it?", options: ["twelve", "eleven", "seven", "one"], answer: 1 },
    { id: 10, topic: "Numbers 11–20", level: 1, img: "images/unit7/number-12.jpg", q: "What number is it?", options: ["twelve", "twenty", "two", "eleven"], answer: 0 },
    { id: 11, topic: "Numbers 11–20", level: 1, img: "images/unit7/number-13.jpg", q: "What number is it?", options: ["three", "fourteen", "thirteen", "thirty"], answer: 2 },
    { id: 12, topic: "Numbers 11–20", level: 1, img: "images/unit7/number-15.jpg", q: "What number is it?", options: ["five", "fifty", "sixteen", "fifteen"], answer: 3 },
    { id: 13, topic: "Numbers 11–20", level: 1, img: "images/unit7/number-16.jpg", q: "What number is it?", options: ["sixteen", "six", "seventeen", "sixty"], answer: 0 },
    { id: 14, topic: "Numbers 11–20", level: 1, img: "images/unit7/number-18.jpg", q: "What number is it?", options: ["eight", "eighteen", "eighty", "nineteen"], answer: 1 },
    { id: 15, topic: "Numbers 11–20", level: 1, img: "images/unit7/number-20.jpg", q: "What number is it?", options: ["twelve", "two", "twenty", "ten"], answer: 2 },
    { id: 16, topic: "Numbers 11–20", level: 2, q: "thirteen, ___, fifteen", options: ["twelve", "sixteen", "four", "fourteen"], answer: 3 },
    { id: 17, topic: "Numbers 11–20", level: 2, q: "Say the next number: sixteen, seventeen, eighteen, ___", options: ["nineteen", "twenty", "nine", "fifteen"], answer: 0 },
    { id: 18, topic: "Numbers 11–20", level: 2, q: "10 + 7 = ___", options: ["sixteen", "seventeen", "seventy", "eighteen"], answer: 1 },

    // ===== Model sentences (18) =====
    // There's a slide. There are swings. (There's = There is)
    { id: 19, topic: "There's / There are", level: 3, img: "images/unit7/slide.jpg", q: "Look at the park!", options: ["There are a slide.", "There's slide.", "There's a slide.", "They're a slide."], answer: 2 },
    { id: 20, topic: "There's / There are", level: 3, img: "images/unit7/swings.jpg", q: "Look at the park!", options: ["There are swings.", "There's swings.", "There are swing.", "There's a swings."], answer: 0 },
    { id: 21, topic: "There's / There are", level: 2, img: "images/unit7/lake.jpg", q: "___ a lake.", options: ["There are", "They're", "There", "There's"], answer: 3 },
    { id: 22, topic: "There's / There are", level: 2, img: "images/unit7/children.jpg", q: "___ children.", options: ["There's", "There are", "There is", "It's"], answer: 1 },
    { id: 23, topic: "There's / There are", level: 3, img: "images/unit7/seesaw.jpg", q: "Look at the park!", options: ["There are a seesaw.", "There's seesaws.", "There's a seesaw.", "They're a seesaw."], answer: 2 },
    { id: 24, topic: "There's / There are", level: 2, q: "There's = ___", options: ["There is", "There are", "They are", "This is"], answer: 0 },
    { id: 25, topic: "There's / There are", level: 3, img: "images/unit7/count-2-dogs.jpg", q: "Look at the park!", options: ["There's two dogs.", "There are two dog.", "There are three dogs.", "There are two dogs."], answer: 3 },
    { id: 26, topic: "There's / There are", level: 3, img: "images/unit7/picnic-table.jpg", q: "Put the words in order: a / There's / picnic table / .", options: ["A picnic table there's.", "There's a picnic table.", "There's picnic table a.", "Picnic table there's a."], answer: 1 },

    // How many children are there? There are seven. How many cakes are there? There's one.
    { id: 27, topic: "How many ... are there?", level: 3, img: "images/unit7/count-12-birds.jpg", q: "How many birds are there?", options: ["There are twelve.", "There are twenty.", "There's twelve.", "There are eleven."], answer: 0 },
    { id: 28, topic: "How many ... are there?", level: 3, img: "images/unit7/count-1-cake.jpg", q: "How many cakes are there?", options: ["There are one.", "There are two.", "There's one.", "It's one."], answer: 2 },
    { id: 29, topic: "How many ... are there?", level: 3, img: "images/unit7/count-15-flowers.jpg", q: "How many flowers are there?", options: ["There are five.", "There are fifteen.", "There are fifty.", "There are fourteen."], answer: 1 },
    { id: 30, topic: "How many ... are there?", level: 3, img: "images/unit7/count-20-ducks.jpg", q: "How many ducks are there?", options: ["There are twelve.", "There's twenty.", "There are nineteen.", "There are twenty."], answer: 3 },
    { id: 31, topic: "How many ... are there?", level: 3, img: "images/unit7/count-7-children.jpg", q: "How many children are there?", options: ["There are seven.", "There's seven.", "There are seventeen.", "There are six."], answer: 0 },
    { id: 32, topic: "How many ... are there?", level: 2, q: "How many children ___ there?", options: ["is", "am", "are", "do"], answer: 2 },
    { id: 33, topic: "How many ... are there?", level: 2, q: "___ cakes are there? – There's one.", options: ["How old", "How many", "What", "Who"], answer: 1 },
    { id: 34, topic: "How many ... are there?", level: 2, img: "images/unit7/count-17-balls.jpg", q: "How many balls are there? – There are ___.", options: ["sixteen", "seventy", "eighteen", "seventeen"], answer: 3 },
    { id: 35, topic: "How many ... are there?", level: 3, q: "Put the words in order: many / are / How / there / dogs / ?", options: ["How many dogs are there?", "How dogs many are there?", "How many are dogs there?", "Are there how many dogs?"], answer: 0 },
    { id: 36, topic: "How many ... are there?", level: 3, img: "images/unit7/count-13-trees.jpg", q: "How many trees are there?", options: ["There are thirty.", "There are three.", "There are thirteen.", "There's thirteen."], answer: 2 }
  ]
});
