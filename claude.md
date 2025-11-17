# Quiz App - Codebase Documentation

## Project Overview

A lightweight, standalone multi-category quiz application built with vanilla JavaScript, HTML5, and CSS3. This is a zero-dependency, single-page application designed for educational assessments and learning tools. The app features multiple quiz categories including Web Technology, General Knowledge, Basic Maths, and History.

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

### index.html (~140 lines)
- Bootstrap-based responsive layout
- Category selection screen with 4 quiz categories
- Quiz container with card design
- Progress bar and question counter
- Dynamic question and option display areas
- Results modal for score presentation
- Navigation buttons (Next/Submit, Restart, Back to Categories)

### script.js (~540 lines)
- Multi-category quiz data structure
- Category selection logic
- Quiz state management
- Question rendering logic
- Answer selection and validation
- Score calculation
- Results display with detailed breakdown
- Quiz restart functionality
- Navigation between categories and quiz
- **Quiz Data**: Contains 4 categories with 8 questions each (32 total questions)

### styles.css (~230 lines)
- Gradient background styling
- Category selection card styling with grid layout
- Button states and hover effects
- Responsive design with media queries
- Smooth transitions and animations
- Custom card and modal styling
- Mobile-optimized category grid

## Application Architecture

### Quiz Categories

The app now supports multiple quiz categories:
- **Web Technology** (💻) - HTML, CSS, JavaScript & Bootstrap
- **General Knowledge** (🌍) - World facts, science, and culture
- **Basic Maths** (🔢) - Arithmetic, algebra, and geometry
- **History** (📚) - Historical events, dates, and civilizations

Each category contains 8 carefully curated questions.

### State Variables

```javascript
let currentCategory = null;    // Track selected category
let currentQuestionIndex = 0;  // Current position in quiz
let selectedAnswer = null;     // Currently selected option
let userAnswers = [];          // Array of user responses
let score = 0;                 // Number of correct answers
let quizQuestions = [];        // Questions for selected category
```

### Core Application Flow

1. **Category Selection** - User selects a quiz category from the homepage
2. **Category Load** - `selectCategory()` loads questions for chosen category
3. **Initialization** - `initQuiz()` sets up the quiz
4. **Question Display** - `showQuestion()` renders current question
5. **Option Selection** - `selectOption()` tracks user choice
6. **Navigation** - `handleNext()` moves to next question or submits
7. **Scoring** - `calculateScore()` compares answers
8. **Results** - `showResults()` displays modal with breakdown
9. **Restart/Change** - `restartQuiz()` retakes same category or `showCategorySelection()` returns to category menu

### Key Functions

- `selectCategory(categoryKey)` - Load and start quiz for selected category
- `showCategorySelection()` - Return to category selection screen
- `initQuiz()` - Initialize quiz with selected category
- `showQuestion()` - Render current question and options
- `selectOption(index)` - Handle option selection
- `handleNext()` - Navigate to next question or submit quiz
- `calculateScore()` - Calculate final score
- `showResults()` - Display results modal with detailed breakdown
- `restartQuiz()` - Reset quiz to initial state (same category)

## Quiz Data Structure

Questions are organized by category in script.js:

```javascript
const quizCategories = {
  webtech: {
    name: "Web Technology",
    icon: "💻",
    questions: [
      {
        question: "Question text here",
        options: ["Option 1", "Option 2", "Option 3", "Option 4"],
        correctAnswer: 0  // Index of correct option (0-3)
      },
      // ... more questions
    ]
  },
  general: { /* General Knowledge questions */ },
  maths: { /* Basic Maths questions */ },
  history: { /* History questions */ }
}
```

## Features

- **Multi-category quiz system** with 4 distinct categories
- Beautiful category selection screen with icon-based cards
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
- Quiz restart functionality (same category)
- Change category option after quiz completion
- Modal-based results presentation
- Fully responsive design for mobile and desktop
- Smooth animations and hover effects on category cards

## Design Patterns

- **Event-Driven Architecture** - Button clicks trigger state changes
- **Separation of Concerns** - HTML (structure), CSS (presentation), JS (logic)
- **Procedural Style** - Sequential function calls
- **Direct DOM Manipulation** - No virtual DOM or reactive framework

## Adding New Questions

To add questions to an existing category, edit the `quizCategories` object in script.js:

```javascript
const quizCategories = {
  webtech: {
    name: "Web Technology",
    icon: "💻",
    questions: [
      // ... existing questions
      {
        question: "Your new question?",
        options: ["Answer A", "Answer B", "Answer C", "Answer D"],
        correctAnswer: 2  // Index 2 = "Answer C"
      }
    ]
  },
  // ... other categories
}
```

## Adding New Categories

To add a new category:

1. **Add to `quizCategories` in script.js:**
```javascript
newcategory: {
  name: "Category Name",
  icon: "🎯",
  questions: [
    // Add 8 questions here
  ]
}
```

2. **Add category card in index.html:**
```html
<div class="category-card" data-category="newcategory">
  <div class="category-icon">🎯</div>
  <h5>Category Name</h5>
  <p>Brief description</p>
</div>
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
- Timer functionality per question or per quiz
- Question randomization within categories
- Difficulty levels (Easy, Medium, Hard)
- Leaderboard system
- User authentication and profiles
- Backend integration for score tracking
- Question import from JSON files
- More quiz categories (Science, Geography, Sports, etc.)
- Analytics and progress tracking across categories
- Dark mode support
- Sound effects for correct/incorrect answers
- Share results on social media
- Accessibility improvements (ARIA labels, keyboard navigation)
- Multilingual support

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
3. Select a quiz category from the homepage
4. Answer the questions and view your results
5. Choose to restart the same quiz or try a different category

That's it! No installation or build process required.

## User Flow

```
Homepage (Category Selection)
    ↓
Select Category (Web Tech / General / Maths / History)
    ↓
Quiz Interface (8 questions)
    ↓
Submit Quiz
    ↓
Results Modal
    ↓
[Restart Same Quiz] or [Change Category]
```

## Known Issues & Fixes

### Button Visibility Fix (2025-11-17)
**Issue**: Action buttons ("Back to Categories" and "Restart Quiz") were barely visible against the purple gradient background due to using outline button styles.

**Solution**: Changed button styles from outline to solid:
- `btn-outline-secondary` → `btn-light` (Back to Categories)
- `btn-outline-primary` → `btn-primary` (Restart Quiz)
- Modal "Change Category" button also updated to `btn-light`

This provides better contrast and visibility against the purple gradient background.

## Changelog

### Version 2.0.0 (2025-11-17) - Multi-Category Update
- ✨ Added 4 quiz categories (Web Technology, General Knowledge, Basic Maths, History)
- ✨ Created category selection screen with beautiful card-based UI
- ✨ Expanded question database to 32 total questions (8 per category)
- ✨ Added "Back to Categories" and "Change Category" functionality
- ✨ Implemented category-based quiz state management
- 🎨 Added category grid layout with hover effects
- 🎨 Made category cards responsive for mobile devices
- 📝 Created README.md for user-facing documentation
- 🐛 Fixed button visibility issue with solid button styles

### Version 1.0.0 (2025-11-17) - Initial Release
- 🎉 Initial quiz application with single set of questions
- ✨ Basic quiz functionality with scoring
- ✨ Results modal with detailed breakdown
- 🎨 Purple gradient background design
- 📱 Responsive design for all devices

---

**Last Updated**: 2025-11-17
**Version**: 2.0.0 - Multi-Category Update
