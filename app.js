"use strict";

const questions = [
  {
    question: "What is the Doctor's time machine called?",
    answers: [
      "The TARDIS",
      "The Vortex",
      "The Time Cabinet",
      "The Gallifrey Express"
    ],
    correctAnswer: "The TARDIS",
    explanation:
      "TARDIS stands for Time and Relative Dimension in Space."
  },
  {
    question: "Which enemies are famous for shouting “Exterminate”?",
    answers: [
      "Cybermen",
      "Daleks",
      "Sontarans",
      "Weeping Angels"
    ],
    correctAnswer: "Daleks",
    explanation:
      "The Daleks are among the Doctor's oldest enemies."
  },
  {
    question: "What must you avoid doing near a Weeping Angel?",
    answers: [
      "Speaking",
      "Running",
      "Blinking",
      "Using technology"
    ],
    correctAnswer: "Blinking",
    explanation:
      "Weeping Angels can move when they are not being observed."
  },
  {
    question: "Which planet is the Doctor originally from?",
    answers: [
      "Skaro",
      "Gallifrey",
      "Trenzalore",
      "Mondas"
    ],
    correctAnswer: "Gallifrey",
    explanation:
      "The Doctor is a Time Lord from Gallifrey."
  },
  {
    question: "What tool does the Doctor frequently carry?",
    answers: [
      "A sonic screwdriver",
      "A laser wand",
      "A temporal wrench",
      "A psychic compass"
    ],
    correctAnswer: "A sonic screwdriver",
    explanation:
      "Different Doctors have carried different versions of the sonic screwdriver."
  },
  {
    question: "What happens when a Time Lord's body is mortally injured?",
    answers: [
      "It becomes invisible",
      "It regenerates",
      "It travels backward in time",
      "It enters suspended animation"
    ],
    correctAnswer: "It regenerates",
    explanation:
      "Regeneration changes the Time Lord's body and personality."
  },
  {
    question: "Which organization frequently works with the Doctor on Earth?",
    answers: [
      "UNIT",
      "SHIELD",
      "Torchwood Academy",
      "The Ministry of Time"
    ],
    correctAnswer: "UNIT",
    explanation:
      "UNIT investigates extraterrestrial threats to Earth."
  },
  {
    question: "What is unusual about the TARDIS interior?",
    answers: [
      "It changes gravity",
      "It is bigger on the inside",
      "It has no doors",
      "It exists only in dreams"
    ],
    correctAnswer: "It is bigger on the inside",
    explanation:
      "The TARDIS interior exists in a different dimensional space."
  },
  {
    question: "What does a Cyberman commonly say?",
    answers: [
      "Assimilate",
      "Obey",
      "Delete",
      "Exterminate"
    ],
    correctAnswer: "Delete",
    explanation:
      "“Delete” is strongly associated with the Cybermen."
  },
  {
    question: "What is psychic paper used for?",
    answers: [
      "Writing Gallifreyan messages",
      "Showing people what they expect to see",
      "Repairing the TARDIS",
      "Predicting regenerations"
    ],
    correctAnswer:
      "Showing people what they expect to see",
    explanation:
      "Psychic paper often serves as an improvised identification document."
  }
];

const questionText = document.querySelector("#question-text");
const progressText = document.querySelector("#progress-text");
const answerButtons = document.querySelector("#answer-buttons");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-button");
const quizScreen = document.querySelector("#quiz-screen");
const resultsScreen = document.querySelector("#results-screen");
const finalRank = document.querySelector("#final-rank");
const finalScore = document.querySelector("#final-score");
const restartButton = document.querySelector("#restart-button");

let quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

function shuffle(items) {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));

    [copy[index], copy[randomIndex]] =
      [copy[randomIndex], copy[index]];
  }

  return copy;
}

function startGame() {
  quizQuestions = shuffle(questions);
  currentQuestionIndex = 0;
  score = 0;

  quizScreen.hidden = false;
  resultsScreen.hidden = true;

  showQuestion();
}

function showQuestion() {
  const currentQuestion = quizQuestions[currentQuestionIndex];

  progressText.textContent =
    `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;

  questionText.textContent = currentQuestion.question;
  feedback.textContent = "";
  nextButton.hidden = true;
  answerButtons.replaceChildren();

  const shuffledAnswers = shuffle(currentQuestion.answers);

  shuffledAnswers.forEach((answer) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "answer-button";
    button.textContent = answer;

    button.addEventListener("click", () => {
      selectAnswer(button, answer);
    });

    answerButtons.appendChild(button);
  });
}

function selectAnswer(selectedButton, selectedAnswer) {
  const currentQuestion = quizQuestions[currentQuestionIndex];
  const isCorrect =
    selectedAnswer === currentQuestion.correctAnswer;

  if (isCorrect) {
    score += 1;
    selectedButton.classList.add("correct");
    feedback.textContent =
      `Correct! ${currentQuestion.explanation}`;
  } else {
    selectedButton.classList.add("incorrect");
    feedback.textContent =
      `Not quite. ${currentQuestion.explanation}`;
  }

  [...answerButtons.children].forEach((button) => {
    button.disabled = true;

    if (button.textContent === currentQuestion.correctAnswer) {
      button.classList.add("correct");
    }
  });

  nextButton.textContent =
    currentQuestionIndex === quizQuestions.length - 1
      ? "See results"
      : "Next question";

  nextButton.hidden = false;
}

function getRank(percentage) {
  if (percentage === 100) {
    return "Lord President of Gallifrey";
  }

  if (percentage >= 80) {
    return "Time Lord";
  }

  if (percentage >= 60) {
    return "TARDIS Pilot";
  }

  if (percentage >= 40) {
    return "UNIT Cadet";
  }

  return "New Companion";
}

function showResults() {
  const percentage = Math.round(
    (score / quizQuestions.length) * 100
  );

  quizScreen.hidden = true;
  resultsScreen.hidden = false;

  progressText.textContent = "Quiz complete";
  finalRank.textContent = getRank(percentage);
  finalScore.textContent =
    `You answered ${score} of ${quizQuestions.length} correctly (${percentage}%).`;
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex += 1;

  if (currentQuestionIndex < quizQuestions.length) {
    showQuestion();
  } else {
    showResults();
  }
});

restartButton.addEventListener("click", startGame);

startGame();