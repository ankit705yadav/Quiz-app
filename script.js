// ==========================================
// QUIZ QUESTIONS ARRAY - Easy to modify!
// ==========================================
// To add more questions, just copy the format below
// Each question has: question text, 4 options, and the correct answer (0-3)

const quizQuestions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
    ],
    correctAnswer: 0, // First option (index 0) is correct
  },
  {
    question: "Which CSS property is used to change the text color?",
    options: ["text-color", "font-color", "color", "text-style"],
    correctAnswer: 2, // Third option (index 2) is correct
  },
  {
    question: "What is the correct way to declare a JavaScript variable?",
    options: ["variable myVar;", "v myVar;", "let myVar;", "var: myVar;"],
    correctAnswer: 2,
  },
  {
    question: "Which Bootstrap class is used to create a button?",
    options: [".button", ".btn", ".bt", ".bootstrap-button"],
    correctAnswer: 1,
  },
  {
    question: "jhorna is also called?",
    options: ["Gadhi", "Gadhi", "Gadhi", "Gadhi"],
    correctAnswer: 2,
  },
];

// ==========================================
// QUIZ APPLICATION CODE
// ==========================================

// Quiz state variables
let currentQuestionIndex = 0; // Track which question we're on
let selectedAnswer = null; // Track which option user selected
let userAnswers = []; // Store all user's answers
let score = 0; // Track correct answers

// Get DOM elements
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const nextBtn = document.getElementById("nextBtn");
const currentQuestionSpan = document.getElementById("currentQuestion");
const totalQuestionsSpan = document.getElementById("totalQuestions");
const progressBar = document.getElementById("progressBar");
const progressPercent = document.getElementById("progressPercent");
const restartBtn = document.getElementById("restartBtn");
const restartFromModalBtn = document.getElementById("restartFromModal");

// ==========================================
// INITIALIZE QUIZ
// ==========================================
function initQuiz() {
  // Set total questions
  totalQuestionsSpan.textContent = quizQuestions.length;

  // Show first question
  showQuestion();
}

// ==========================================
// DISPLAY CURRENT QUESTION
// ==========================================
function showQuestion() {
  // Get current question data
  const question = quizQuestions[currentQuestionIndex];

  // Update question number
  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  // Update progress bar
  const progress = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progress + "%";
  progressPercent.textContent = Math.round(progress);

  // Display question text
  questionText.textContent = question.question;

  // Clear previous options
  optionsContainer.innerHTML = "";

  // Create option buttons
  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.textContent = option;
    button.onclick = () => selectOption(index);
    optionsContainer.appendChild(button);
  });

  // Reset selected answer
  selectedAnswer = null;
  nextBtn.disabled = true;

  // Update button text for last question
  if (currentQuestionIndex === quizQuestions.length - 1) {
    nextBtn.textContent = "Submit Quiz";
  } else {
    nextBtn.textContent = "Next Question";
  }
}

// ==========================================
// HANDLE OPTION SELECTION
// ==========================================
function selectOption(optionIndex) {
  // Store the selected answer
  selectedAnswer = optionIndex;

  // Remove 'selected' class from all options
  const allOptions = document.querySelectorAll(".option-btn");
  allOptions.forEach((btn) => btn.classList.remove("selected"));

  // Add 'selected' class to clicked option
  allOptions[optionIndex].classList.add("selected");

  // Enable the Next button
  nextBtn.disabled = false;
}

// ==========================================
// HANDLE NEXT BUTTON CLICK
// ==========================================
function handleNext() {
  // Save the user's answer
  userAnswers[currentQuestionIndex] = selectedAnswer;

  // Check if this is the last question
  if (currentQuestionIndex === quizQuestions.length - 1) {
    // Calculate score and show results
    calculateScore();
    showResults();
  } else {
    // Move to next question
    currentQuestionIndex++;
    showQuestion();
  }
}

// ==========================================
// CALCULATE FINAL SCORE
// ==========================================
function calculateScore() {
  score = 0;

  // Loop through all questions
  for (let i = 0; i < quizQuestions.length; i++) {
    // Check if user's answer matches correct answer
    if (userAnswers[i] === quizQuestions[i].correctAnswer) {
      score++;
    }
  }
}

// ==========================================
// SHOW RESULTS IN MODAL
// ==========================================
function showResults() {
  // Calculate percentage
  const percentage = Math.round((score / quizQuestions.length) * 100);

  // Update score display
  document.getElementById("scoreDisplay").textContent = score;
  document.getElementById("totalScore").textContent = quizQuestions.length;
  document.getElementById("percentageDisplay").textContent = percentage + "%";

  // Show message based on score
  const scoreMessage = document.getElementById("scoreMessage");
  if (percentage === 100) {
    scoreMessage.textContent = "Perfect! You got all questions correct!";
    scoreMessage.className = "alert alert-success";
  } else if (percentage >= 70) {
    scoreMessage.textContent = "Great job! You passed the quiz!";
    scoreMessage.className = "alert alert-success";
  } else if (percentage >= 50) {
    scoreMessage.textContent = "Good effort! Keep practicing!";
    scoreMessage.className = "alert alert-warning";
  } else {
    scoreMessage.textContent = "Keep studying and try again!";
    scoreMessage.className = "alert alert-danger";
  }

  // Generate detailed results breakdown
  const resultsBreakdown = document.getElementById("resultsBreakdown");
  resultsBreakdown.innerHTML = "";

  quizQuestions.forEach((question, index) => {
    const userAnswer = userAnswers[index];
    const correctAnswer = question.correctAnswer;
    const isCorrect = userAnswer === correctAnswer;

    // Create result item
    const resultDiv = document.createElement("div");
    resultDiv.className = `result-item ${isCorrect ? "correct" : "incorrect"}`;

    resultDiv.innerHTML = `
            <div class="question-number">Question ${index + 1}</div>
            <div class="question-text">${question.question}</div>
            <div class="answer-text">
                <div class="answer-label">Your Answer:</div>
                <div class="your-answer"><strong>${question.options[userAnswer]}</strong></div>
            </div>
            ${
              !isCorrect
                ? `
                <div class="answer-text mt-2">
                    <div class="answer-label">Correct Answer:</div>
                    <div class="correct-answer"><strong>${question.options[correctAnswer]}</strong></div>
                </div>
            `
                : '<div class="mt-2 text-success"><strong>✓ Correct!</strong></div>'
            }
        `;

    resultsBreakdown.appendChild(resultDiv);
  });

  // Show the modal
  const resultsModal = new bootstrap.Modal(
    document.getElementById("resultsModal"),
  );
  resultsModal.show();

  // Show restart button
  restartBtn.style.display = "block";

  // Update progress to 100%
  progressBar.style.width = "100%";
  progressPercent.textContent = "100";
}

// ==========================================
// RESTART QUIZ
// ==========================================
function restartQuiz() {
  // Reset all variables
  currentQuestionIndex = 0;
  selectedAnswer = null;
  userAnswers = [];
  score = 0;

  // Hide restart button
  restartBtn.style.display = "none";

  // Close modal if open
  const modalElement = document.getElementById("resultsModal");
  const modal = bootstrap.Modal.getInstance(modalElement);
  if (modal) {
    modal.hide();
  }

  // Show first question
  showQuestion();
}

// ==========================================
// EVENT LISTENERS
// ==========================================
nextBtn.addEventListener("click", handleNext);
restartBtn.addEventListener("click", restartQuiz);
restartFromModalBtn.addEventListener("click", restartQuiz);

// ==========================================
// START THE QUIZ WHEN PAGE LOADS
// ==========================================
window.addEventListener("DOMContentLoaded", initQuiz);
