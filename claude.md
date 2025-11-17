# Quiz App - Codebase Documentation

## Project Overview

A lightweight, standalone interactive quiz application built with vanilla JavaScript, HTML5, and CSS3. This is a zero-dependency, single-page application designed for educational assessments and learning tools.

## Tech Stack

- **HTML5** - Semantic markup and structure
- **CSS3** - Custom styling with animations and responsive design
- **Vanilla JavaScript** - Pure JS with no frameworks or build tools
- **Bootstrap 5.3.0** - UI framework (loaded via CDN)

## Project Structure

```
quiz-app/
├── index.html      # Main HTML markup and UI layout
├── script.js       # Core application logic and quiz data
└── styles.css      # Custom styling and animations
```

## File Breakdown

### index.html (113 lines)
- Bootstrap-based responsive layout
- Quiz container with card design
- Progress bar and question counter
- Dynamic question and option display areas
- Results modal for score presentation
- Navigation buttons (Next/Submit, Restart)

### script.js (278 lines)
- Quiz state management
- Question rendering logic
- Answer selection and validation
- Score calculation
- Results display with detailed breakdown
- Quiz restart functionality
- **Quiz Data**: Currently contains 5 hardcoded questions

### styles.css (168 lines)
- Gradient background styling
- Button states and hover effects
- Responsive design with media queries
- Smooth transitions and animations
- Custom card and modal styling

## Application Architecture

### State Variables

```javascript
let currentQuestionIndex = 0;  // Current position in quiz
let selectedAnswer = null;     // Currently selected option
let userAnswers = [];          // Array of user responses
let score = 0;                 // Number of correct answers
```

### Core Application Flow

1. **Initialization** - `initQuiz()` triggered on page load
2. **Question Display** - `showQuestion()` renders current question
3. **Option Selection** - `selectOption()` tracks user choice
4. **Navigation** - `handleNext()` moves to next question or submits
5. **Scoring** - `calculateScore()` compares answers
6. **Results** - `showResults()` displays modal with breakdown
7. **Restart** - `restartQuiz()` resets state and returns to first question

### Key Functions

- `initQuiz()` - Initialize quiz on page load
- `showQuestion()` - Render current question and options
- `selectOption(index)` - Handle option selection
- `handleNext()` - Navigate to next question or submit quiz
- `calculateScore()` - Calculate final score
- `showResults()` - Display results modal with detailed breakdown
- `restartQuiz()` - Reset quiz to initial state

## Quiz Data Structure

Questions are stored as a constant array in script.js:

```javascript
const quizQuestions = [
  {
    question: "Question text here",
    options: ["Option 1", "Option 2", "Option 3", "Option 4"],
    correctAnswer: 0  // Index of correct option (0-3)
  },
  // ... more questions
]
```

## Features

- Dynamic question rendering
- Single-select answer mode
- Visual progress tracking with percentage bar
- Real-time button state management
- Score calculation with percentage
- Performance-based feedback messages:
  - 100% = "Perfect!"
  - 70-99% = "Great job!"
  - 50-69% = "Good effort!"
  - Below 50% = "Keep studying!"
- Detailed results review showing all answers
- Visual distinction of correct/incorrect answers (green/red)
- Quiz restart functionality
- Modal-based results presentation
- Responsive design for mobile and desktop

## Design Patterns

- **Event-Driven Architecture** - Button clicks trigger state changes
- **Separation of Concerns** - HTML (structure), CSS (presentation), JS (logic)
- **Procedural Style** - Sequential function calls
- **Direct DOM Manipulation** - No virtual DOM or reactive framework

## Adding New Questions

To add questions, edit the `quizQuestions` array in script.js:

```javascript
const quizQuestions = [
  // ... existing questions
  {
    question: "Your new question?",
    options: ["Answer A", "Answer B", "Answer C", "Answer D"],
    correctAnswer: 2  // Index 2 = "Answer C"
  }
];
```

## Deployment

This application requires no build process:

1. Simply upload all 3 files to any web server
2. Open index.html in a browser
3. Works with any static file hosting (GitHub Pages, Netlify, etc.)

## Browser Compatibility

Requires modern browsers supporting:
- ES6+ JavaScript
- CSS3 features (flexbox, grid, transitions)
- Bootstrap 5.3.0 compatibility

## Limitations

- No data persistence (scores not saved)
- No backend integration
- Questions reset on page reload
- No user authentication
- No progress tracking across sessions
- Hardcoded quiz content (not database-driven)

## Future Enhancement Ideas

- Local storage for score persistence
- Timer functionality
- Question randomization
- Multiple quiz categories
- User authentication
- Backend integration for score tracking
- Question import from JSON files
- Analytics and progress tracking
- Dark mode support
- Accessibility improvements (ARIA labels)

## Development Notes

- No package manager required (no package.json)
- No build tools or transpilers needed
- Bootstrap loaded via CDN (no local installation)
- Self-contained and portable
- Ideal for embedding in learning platforms
- Easy to customize and extend

## Getting Started

1. Clone or download the project
2. Open index.html in a web browser
3. Start taking the quiz

That's it! No installation or build process required.

---

**Last Updated**: 2025-11-17
**Version**: 1.0.0
