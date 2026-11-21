/*
  Topic: Share It 3 · Unit 3 (The Weather & Free-time Activities).
  30 questions: 18 vocabulary (60%) + 12 model sentences (40%).

  To add a topic: copy this file, change id / key / title / subtitle / questions,
  and add a <script src="topics/your-file.js"> line to index.html.
  The key is used in the link: index.html?topic=<key>

  Multiple choice:  { id, topic, q, options: [..4], answer: <index of correct option, 0 = A>, level, img?, cue? }
  Write the answer: { id, topic, q, type: "write", answer: "Full sentence.", alt?: "Other accepted form", level, img?, cue? }
  level 1 = easy (10 pts), 2 = medium (15 pts), 3 = hard (20 pts) when "By difficulty" points are chosen.
*/
(window.QUIZZES = window.QUIZZES || []).push({
  id: "share-it-3-unit3",
  key: "unit3",
  emoji: "🌦️🏄",
  title: "Unit 3 Review",
  subtitle: "Share It 3 · The Weather & Free Time",
  questions: [
    // ===== Vocabulary (18) =====
    // Weather words
    { id: 1, topic: "Weather", level: 1, img: "images/unit3/rainy.jpg", q: "It's ___.", options: ["sunny", "rainy", "windy", "snowy"], answer: 1 },
    { id: 2, topic: "Weather", level: 1, img: "images/unit3/windy.jpg", q: "It's ___.", options: ["cloudy", "hot", "rainy", "windy"], answer: 3 },
    { id: 3, topic: "Weather", level: 1, img: "images/unit3/hot.jpg", q: "It's ___.", options: ["cold", "snowy", "cloudy", "hot"], answer: 3 },
    { id: 4, topic: "Weather", level: 1, img: "images/unit3/sunny.jpg", q: "It's ___.", options: ["rainy", "cloudy", "sunny", "cold"], answer: 2 },
    { id: 5, topic: "Weather", level: 1, img: "images/unit3/snowy.jpg", q: "It's ___.", options: ["snowy", "sunny", "windy", "hot"], answer: 0 },
    { id: 6, topic: "Weather", level: 1, img: "images/unit3/cold.jpg", q: "It's ___.", options: ["hot", "cold", "sunny", "rainy"], answer: 1 },
    { id: 7, topic: "Weather", level: 1, img: "images/unit3/cloudy.jpg", q: "It's ___.", options: ["windy", "snowy", "cloudy", "hot"], answer: 2 },

    // Free-time activities
    { id: 8, topic: "Free time", level: 1, img: "images/unit3/roller-skate.jpg", q: "Let's ___!", options: ["ice skate", "roller skate", "ski", "surf"], answer: 1 },
    { id: 9, topic: "Free time", level: 1, img: "images/unit3/ice-skate.jpg", q: "Let's ___!", options: ["roller skate", "hike", "ice skate", "dive"], answer: 2 },
    { id: 10, topic: "Free time", level: 1, img: "images/unit3/surf.jpg", q: "Let's ___!", options: ["surf", "dive", "fish", "ski"], answer: 0 },
    { id: 11, topic: "Free time", level: 1, img: "images/unit3/dive.jpg", q: "Let's ___!", options: ["fish", "surf", "hike", "dive"], answer: 3 },
    { id: 12, topic: "Free time", level: 1, img: "images/unit3/ski.jpg", q: "Let's ___!", options: ["ice skate", "ski", "surf", "hike"], answer: 1 },
    { id: 13, topic: "Free time", level: 1, img: "images/unit3/hike.jpg", q: "Let's ___!", options: ["fish", "surf", "roller skate", "hike"], answer: 3 },
    { id: 14, topic: "Free time", level: 1, img: "images/unit3/fish.jpg", q: "Let's ___!", options: ["dive", "roller skate", "fish", "ice skate"], answer: 2 },

    // Guess the word
    { id: 15, topic: "Guess the word", level: 2, q: "I do this when it's snowy.", options: ["surf", "dive", "ski", "fish"], answer: 2 },
    { id: 16, topic: "Guess the word", level: 2, q: "I do this in the sea with a board.", options: ["surf", "hike", "ski", "ice skate"], answer: 0 },
    { id: 17, topic: "Guess the word", level: 2, q: "hot ↔ ___ (the opposite)", options: ["sunny", "cold", "windy", "cloudy"], answer: 1 },
    { id: 18, topic: "Guess the word", level: 2, q: "It's ___! You can fly a kite!", options: ["windy", "rainy", "snowy", "cold"], answer: 0 },

    // ===== Model sentences (12) =====
    // What's the weather like? It's windy and rainy. / It's hot and sunny.
    { id: 19, topic: "What's the weather like?", level: 3, img: "images/unit3/rainy.jpg", q: "What's the weather like?", options: ["It's rain.", "It's rainy.", "It rainy.", "They're rainy."], answer: 1 },
    { id: 20, topic: "What's the weather like?", level: 2, q: "___ the weather like? – It's sunny.", options: ["Who's", "Where's", "What's", "Whose"], answer: 2 },
    { id: 21, topic: "What's the weather like?", level: 3, img: "images/unit3/snowy.jpg", q: "What's the weather like?", options: ["It's hot and sunny.", "It's windy and rainy.", "They're cold and snowy.", "It's cold and snowy."], answer: 3 },
    { id: 22, topic: "What's the weather like?", level: 2, q: "Hi, Kevin! I'm at the beach. ___ hot!", options: ["It's", "It", "They're", "Is"], answer: 0 },
    { id: 23, topic: "What's the weather like?", level: 3, img: "images/unit3/windy-rainy.jpg", q: "What's the weather like?", options: ["It's windy and rainy.", "It's hot and sunny.", "It's cold and snowy.", "It windy and rainy."], answer: 0 },
    { id: 24, topic: "What's the weather like?", level: 3, img: "images/unit3/hot-sunny.jpg", q: "What's the weather like?", options: ["It's cold and snowy.", "It's windy and rainy.", "It's hot and sun.", "It's hot and sunny."], answer: 3 },

    // What are you doing right now? I'm roller skating. / We're fishing.
    { id: 25, topic: "What are you doing?", level: 3, img: "images/unit3/roller-skate.jpg", q: "What are you doing right now?", options: ["I roller skating.", "I'm roller skate.", "I'm roller skates.", "I'm roller skating."], answer: 3 },
    { id: 26, topic: "What are you doing?", level: 2, img: "images/unit3/fish.jpg", q: "What are you doing? – We're ___.", options: ["fish", "fishing", "fishes", "to fish"], answer: 1 },
    { id: 27, topic: "What are you doing?", level: 3, img: "images/unit3/hike.jpg", q: "What are you doing right now?", options: ["I'm hike.", "I hiking.", "I'm hiking.", "I'm hikeing."], answer: 2 },
    { id: 28, topic: "What are you doing?", level: 3, img: "images/unit3/ski.jpg", q: "What are you doing right now?", options: ["I'm sking.", "I'm skiing.", "I skiing.", "I'm ski."], answer: 1 },
    { id: 29, topic: "What are you doing?", level: 2, q: "What ___ you doing right now?", options: ["is", "am", "are", "do"], answer: 2 },
    { id: 30, topic: "What are you doing?", level: 3, q: "Put the words in order: doing / you / are / what / right now?", options: ["What you are doing right now?", "What are you doing right now?", "Are you what doing right now?", "What doing are you right now?"], answer: 1 }
  ]
});
