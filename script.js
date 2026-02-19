const questions = [
  {
    question: "Which language is used for web apps?",
    answers: [
      { text: "Python", correct: false },
      { text: "JavaScript", correct: true },
      { text: "C++", correct: false },
      { text: "Java", correct: false }
    ]
  },
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Creative Style Sheets", correct: false },
      { text: "Cascading Style Sheets", correct: true },
      { text: "Computer Style Sheets", correct: false },
      { text: "Colorful Style Sheets", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used for JavaScript?",
    answers: [
      { text: "<js>", correct: false },
      { text: "<script>", correct: true },
      { text: "<javascript>", correct: false },
      { text: "<code>", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const prevButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");
const submitButton = document.getElementById("submit-btn");
const resultSection = document.getElementById("result-section");
const scoreElement = document.getElementById("score");
const restartButton = document.getElementById("restart-btn");

let currentQuestionIndex = 0;
let selectedAnswers = new Array(questions.length).fill(null);

function startQuiz() {
  currentQuestionIndex = 0;
  selectedAnswers.fill(null);
  resultSection.classList.add("hide");
  document.getElementById("quiz-section").classList.remove("hide");
  showQuestion();
}

function showQuestion() {
  answerButtons.innerHTML = "";

  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = 
    `Question ${currentQuestionIndex + 1} of ${questions.length}: ${currentQuestion.question}`;

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("option-btn");

    if (selectedAnswers[currentQuestionIndex] === index) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      selectedAnswers[currentQuestionIndex] = index;
      showQuestion();
    });

    answerButtons.appendChild(button);
  });

  prevButton.disabled = currentQuestionIndex === 0;
  nextButton.disabled = currentQuestionIndex === questions.length - 1;
}

function calculateScore() {
  let score = 0;

  questions.forEach((question, index) => {
    if (
      selectedAnswers[index] !== null &&
      question.answers[selectedAnswers[index]].correct
    ) {
      score++;
    }
  });

  return score;
}

function showResult() {
  document.getElementById("quiz-section").classList.add("hide");
  resultSection.classList.remove("hide");
  scoreElement.innerText = `${calculateScore()} / ${questions.length}`;
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    showQuestion();
  }
});

prevButton.addEventListener("click", () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    showQuestion();
  }
});

submitButton.addEventListener("click", showResult);
restartButton.addEventListener("click", startQuiz);

startQuiz();
