// ==========================================
// QUIZ QUESTIONS BY CATEGORY
// ==========================================
// Organized quiz questions into different categories
// Each category has its own set of questions

const quizCategories = {
  webtech: {
    name: "Web Technology",
    icon: "💻",
    questions: [
      {
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Tech Modern Language",
          "Home Tool Markup Language",
          "Hyperlinks and Text Markup Language",
        ],
        correctAnswer: 0,
      },
      {
        question: "Which CSS property is used to change the text color?",
        options: ["text-color", "font-color", "color", "text-style"],
        correctAnswer: 2,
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
        question: "What does CSS stand for?",
        options: [
          "Cascading Style Sheets",
          "Computer Style Sheets",
          "Creative Style System",
          "Colorful Style Sheets",
        ],
        correctAnswer: 0,
      },
      {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<hyperlink>"],
        correctAnswer: 1,
      },
      {
        question: "In JavaScript, which method is used to select an element by ID?",
        options: [
          "getElement()",
          "selectById()",
          "getElementById()",
          "queryId()",
        ],
        correctAnswer: 2,
      },
      {
        question: "Which Bootstrap grid class creates a full-width column?",
        options: ["col-12", "col-full", "col-100", "col-width"],
        correctAnswer: 0,
      },
    ],
  },

  general: {
    name: "General Knowledge",
    icon: "🌍",
    questions: [
      {
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correctAnswer: 2,
      },
      {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correctAnswer: 1,
      },
      {
        question: "How many continents are there in the world?",
        options: ["5", "6", "7", "8"],
        correctAnswer: 2,
      },
      {
        question: "What is the largest ocean on Earth?",
        options: [
          "Atlantic Ocean",
          "Indian Ocean",
          "Arctic Ocean",
          "Pacific Ocean",
        ],
        correctAnswer: 3,
      },
      {
        question: "Who painted the Mona Lisa?",
        options: [
          "Vincent van Gogh",
          "Leonardo da Vinci",
          "Pablo Picasso",
          "Michelangelo",
        ],
        correctAnswer: 1,
      },
      {
        question: "What is the smallest country in the world?",
        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
        correctAnswer: 1,
      },
      {
        question: "Which element has the chemical symbol 'O'?",
        options: ["Gold", "Oxygen", "Osmium", "Oxide"],
        correctAnswer: 1,
      },
      {
        question: "How many days are there in a leap year?",
        options: ["365", "366", "364", "367"],
        correctAnswer: 1,
      },
    ],
  },

  maths: {
    name: "Basic Maths",
    icon: "🔢",
    questions: [
      {
        question: "What is 15 + 27?",
        options: ["42", "41", "43", "40"],
        correctAnswer: 0,
      },
      {
        question: "What is 12 × 8?",
        options: ["84", "96", "104", "88"],
        correctAnswer: 1,
      },
      {
        question: "What is 144 ÷ 12?",
        options: ["11", "12", "13", "14"],
        correctAnswer: 1,
      },
      {
        question: "What is the square root of 64?",
        options: ["6", "7", "8", "9"],
        correctAnswer: 2,
      },
      {
        question: "What is 25% of 200?",
        options: ["25", "50", "75", "100"],
        correctAnswer: 1,
      },
      {
        question: "What is 7³ (7 cubed)?",
        options: ["21", "49", "343", "147"],
        correctAnswer: 2,
      },
      {
        question: "If a triangle has angles of 60°, 60°, what is the third angle?",
        options: ["30°", "45°", "60°", "90°"],
        correctAnswer: 2,
      },
      {
        question: "What is the perimeter of a square with side length 5 cm?",
        options: ["15 cm", "20 cm", "25 cm", "10 cm"],
        correctAnswer: 1,
      },
    ],
  },

  history: {
    name: "History",
    icon: "📚",
    questions: [
      {
        question: "In which year did World War II end?",
        options: ["1943", "1944", "1945", "1946"],
        correctAnswer: 2,
      },
      {
        question: "Who was the first President of the United States?",
        options: [
          "Thomas Jefferson",
          "George Washington",
          "Abraham Lincoln",
          "John Adams",
        ],
        correctAnswer: 1,
      },
      {
        question: "Which ancient civilization built the pyramids?",
        options: ["Romans", "Greeks", "Egyptians", "Mayans"],
        correctAnswer: 2,
      },
      {
        question: "In which year did India gain independence?",
        options: ["1945", "1946", "1947", "1948"],
        correctAnswer: 2,
      },
      {
        question: "Who discovered America in 1492?",
        options: [
          "Vasco da Gama",
          "Christopher Columbus",
          "Ferdinand Magellan",
          "Marco Polo",
        ],
        correctAnswer: 1,
      },
      {
        question: "Which empire was ruled by Julius Caesar?",
        options: [
          "Greek Empire",
          "Roman Empire",
          "Ottoman Empire",
          "Persian Empire",
        ],
        correctAnswer: 1,
      },
      {
        question: "The Great Wall of China was built primarily to protect against which group?",
        options: ["Mongols", "Japanese", "Europeans", "Indians"],
        correctAnswer: 0,
      },
      {
        question: "Who was known as the 'Iron Lady'?",
        options: [
          "Queen Elizabeth I",
          "Indira Gandhi",
          "Margaret Thatcher",
          "Golda Meir",
        ],
        correctAnswer: 2,
      },
    ],
  },
};

// Current quiz questions (will be set based on selected category)
let quizQuestions = [];

// ==========================================
// QUIZ APPLICATION CODE
// ==========================================

// Quiz state variables
let currentCategory = null; // Track selected category
let currentQuestionIndex = 0; // Track which question we're on
let selectedAnswer = null; // Track which option user selected
let userAnswers = []; // Store all user's answers
let score = 0; // Track correct answers

// Get DOM elements
const categorySelection = document.getElementById("categorySelection");
const quizContainer = document.getElementById("quizContainer");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const nextBtn = document.getElementById("nextBtn");
const currentQuestionSpan = document.getElementById("currentQuestion");
const totalQuestionsSpan = document.getElementById("totalQuestions");
const progressBar = document.getElementById("progressBar");
const progressPercent = document.getElementById("progressPercent");
const restartBtn = document.getElementById("restartBtn");
const restartFromModalBtn = document.getElementById("restartFromModal");
const backToCategoriesBtn = document.getElementById("backToCategoriesBtn");
const backToCategoriesFromModalBtn = document.getElementById("backToCategoriesFromModal");

// ==========================================
// CATEGORY SELECTION
// ==========================================
function selectCategory(categoryKey) {
  // Store selected category
  currentCategory = categoryKey;

  // Load questions for selected category
  quizQuestions = quizCategories[categoryKey].questions;

  // Hide category selection and show quiz
  categorySelection.style.display = "none";
  quizContainer.style.display = "block";

  // Initialize the quiz
  initQuiz();
}

function showCategorySelection() {
  // Reset quiz state
  currentCategory = null;
  currentQuestionIndex = 0;
  selectedAnswer = null;
  userAnswers = [];
  score = 0;
  quizQuestions = [];

  // Hide quiz and buttons, show category selection
  quizContainer.style.display = "none";
  restartBtn.style.display = "none";
  backToCategoriesBtn.style.display = "none";
  categorySelection.style.display = "block";

  // Close modal if open
  const modalElement = document.getElementById("resultsModal");
  const modal = bootstrap.Modal.getInstance(modalElement);
  if (modal) {
    modal.hide();
  }
}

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

  // Show restart and back to categories buttons
  restartBtn.style.display = "inline-block";
  backToCategoriesBtn.style.display = "inline-block";

  // Update progress to 100%
  progressBar.style.width = "100%";
  progressPercent.textContent = "100";
}

// ==========================================
// RESTART QUIZ
// ==========================================
function restartQuiz() {
  // Reset quiz variables (keep the category)
  currentQuestionIndex = 0;
  selectedAnswer = null;
  userAnswers = [];
  score = 0;

  // Hide buttons
  restartBtn.style.display = "none";
  backToCategoriesBtn.style.display = "none";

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

// Quiz navigation
nextBtn.addEventListener("click", handleNext);
restartBtn.addEventListener("click", restartQuiz);
restartFromModalBtn.addEventListener("click", restartQuiz);

// Back to categories
backToCategoriesBtn.addEventListener("click", showCategorySelection);
backToCategoriesFromModalBtn.addEventListener("click", showCategorySelection);

// Category selection - attach listeners to all category cards
document.addEventListener("DOMContentLoaded", function () {
  const categoryCards = document.querySelectorAll(".category-card");
  categoryCards.forEach((card) => {
    card.addEventListener("click", function () {
      const categoryKey = this.getAttribute("data-category");
      selectCategory(categoryKey);
    });
  });
});
