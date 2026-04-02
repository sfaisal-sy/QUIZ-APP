const quizData = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris"
  },
  {
    question: "Which planet is closest to the Sun?",
    options: ["Venus", "Earth", "Mercury", "Mars"],
    answer: "Mercury"
  },
  {
    question: "How many sides does a hexagon have?",
    options: ["5", "6", "7", "8"],
    answer: "6"
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: "Pacific"
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Van Gogh", "Picasso", "Da Vinci", "Rembrandt"],
    answer: "Da Vinci"
  }
];


// ── STATE VARIABLES ──────────────────────────────────────────
// These are the "memory" of your quiz at any given moment.
// JavaScript reads and updates them as the user plays.

let currentIndex = 0;   // which question we're on (starts at 0)
let score = 0;          // how many correct answers so far
let answered = false;   // did the user already click an option?
                        // prevents clicking multiple options per question


console.log(quizData.length)          // → 5  (total questions)
console.log(quizData[0].question)
console.log(quizData[2].options)
console.log(quizData[1].answer)

     // → "What is the capital of France?"
      // → ["5", "6", "7", "8"]
       // → "Mercury"