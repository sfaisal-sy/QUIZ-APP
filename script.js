const quizData = [
  {
    question : 'What is the capital of France ?',
    options : ['Berlin', 'Madrid', 'Paris', 'Rome'],
    answer : 'Paris'
  },
  {
    question : 'Which planet is closest to the Sun ?',
    options : ['Venus', 'Earth', 'Mercury', 'Mars'],
    answer : 'Mercury'
  },
  {
    question : 'How many sides does a hexagon have ?',
    options : ['5', '6', '7', '8'],
    answer : '6'
  },
  {
    question : 'What is the capital of France ?',
    options : ['Berlin', 'Madrid', 'Paris', 'Rome'],
    answer : 'Paris'
  },
  {
    question : 'What is the capital of France ?',
    options : ['Berlin', 'Madrid', 'Paris', 'Rome'],
    answer : 'Paris'
  },
]

// ── STATE VARIABLES ──────────────────────────────────────────
// These are the "memory" of your quiz at any given moment.
// JavaScript reads and updates them as the user plays.

let currentIndex = 0;   // which question we're on (starts at 0)
let score = 0;          // how many correct answers so far
let answered = false;   // did the user already click an option?
                        // prevents clicking multiple options per question

const quizContainer    = document.getElementById('quiz-container');
const progressText     = document.getElementById('progress-text');
const progressFill     = document.getElementById('progress-fill');
const questionText     = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn          = document.getElementById('next-btn');
const resultContainer  = document.getElementById('result-container');
const scoreText        = document.getElementById('score-text');

function loadQuestion () {
  // Reset the answered lock;

  answered = false;

  const quizDataObject = quizData[currentIndex];

  progressText.textContent = `Quistion ${currentIndex + 1} of ${quizData.length}`;
  //  porgressFill

  questionText.textContent = quizDataObject.question;

  optionsContainer.innerHTML = '';

  quizDataObject.options.forEach(option => {
    const quizOptionbtn = document.createElement('button');
    quizOptionbtn.classList.add('option-btn')
    quizOptionbtn.textContent = option;

    quizOptionbtn.addEventListener ('click', () => {

        selectAnswer(option);

    })


    optionsContainer.appendChild(quizOptionbtn)
  })
  
  nextBtn.style.display = 'none'

}
loadQuestion();



function selectAnswer (selectedOptin) {

  if (answered) return;

  answered = true;

  const quizDataObject = quizData[currentIndex];
  const correctAnswer = quizDataObject.answer;

  const allOptions = document.querySelectorAll('.option-btn');

  allOptions.forEach(option => {
      if (option.textContent === correctAnswer) {
          option.classList.add('correct');
      } else if (option.textContent === selectedOptin) {
          option.classList.add('wrong')
      }
  });

  if (selectedOptin === correctAnswer) {
    score++
  }

  nextBtn.style.display = 'block'

}


nextBtn.addEventListener('click', () => {
    currentIndex++

    if(currentIndex < quizData.length) {
      loadQuestion();
    } else {
      showResult();
    }
});

function showResult () {
  quizContainer.style.display = 'none';

  resultContainer.style.display = 'block';

  scoreText.textContent = `You scored ${score} out of ${quizData.length}`
}

document.getElementById('restart-btn').addEventListener('click', () => {
  currentIndex = 0;
  score = 0;
  answered = false;

  resultContainer.style.display = 'none';
  quizContainer.style.display = 'block'

  loadQuestion();
})
















