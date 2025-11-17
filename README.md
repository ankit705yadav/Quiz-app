# Interactive Quiz App

A beautiful, multi-category quiz application built with vanilla JavaScript, HTML5, and CSS3. Test your knowledge across multiple subjects with an intuitive and responsive interface.

![Version](https://img.shields.io/badge/version-2.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **4 Quiz Categories**: Web Technology, General Knowledge, Basic Maths, and History
- **32 Total Questions**: 8 carefully curated questions per category
- **Beautiful UI**: Gradient backgrounds, smooth animations, and hover effects
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Instant Feedback**: See your score and detailed results immediately
- **Performance Tracking**: Get motivational feedback based on your score
- **Easy Navigation**: Switch between categories or restart quizzes with one click

## Quick Start

1. **Download or Clone** this repository
2. **Open** `index.html` in your web browser
3. **Select** a quiz category
4. **Start** answering questions!

No installation, no build process, no dependencies to install. Just open and play!

## Quiz Categories

### 💻 Web Technology
Test your knowledge of HTML, CSS, JavaScript, and Bootstrap fundamentals.

### 🌍 General Knowledge
Explore questions about world facts, science, geography, and culture.

### 🔢 Basic Maths
Challenge yourself with arithmetic, algebra, geometry, and percentages.

### 📚 History
Journey through historical events, dates, civilizations, and important figures.

## How It Works

1. **Choose a Category** - Select from 4 different quiz topics on the homepage
2. **Answer Questions** - 8 multiple-choice questions per quiz
3. **Track Progress** - Visual progress bar shows how far you've come
4. **View Results** - Detailed breakdown showing correct/incorrect answers
5. **Try Again** - Restart the same quiz or choose a different category

## Scoring System

- **100%**: Perfect! You got all questions correct!
- **70-99%**: Great job! You passed the quiz!
- **50-69%**: Good effort! Keep practicing!
- **Below 50%**: Keep studying and try again!

## Technology Stack

- **HTML5** - Semantic markup and structure
- **CSS3** - Custom styling with gradients and animations
- **Vanilla JavaScript** - No frameworks, pure JS
- **Bootstrap 5.3.0** - UI components (loaded via CDN)

## Project Structure

```
quiz-app/
├── index.html      # Main HTML file with UI structure
├── script.js       # Quiz logic and question data
├── styles.css      # Custom styling and animations
├── README.md       # Project documentation (this file)
└── claude.md       # Technical documentation
```

## Customization

### Adding Questions

Edit `script.js` and add questions to the desired category:

```javascript
const quizCategories = {
  webtech: {
    name: "Web Technology",
    icon: "💻",
    questions: [
      // Add your questions here
      {
        question: "Your question here?",
        options: ["Option 1", "Option 2", "Option 3", "Option 4"],
        correctAnswer: 0  // Index of correct answer (0-3)
      }
    ]
  }
}
```

### Adding New Categories

1. Add category data in `script.js`:
```javascript
yourcategory: {
  name: "Category Name",
  icon: "🎯",
  questions: [ /* 8 questions */ ]
}
```

2. Add category card in `index.html`:
```html
<div class="category-card" data-category="yourcategory">
  <div class="category-icon">🎯</div>
  <h5>Category Name</h5>
  <p>Brief description</p>
</div>
```

### Styling

Customize colors, fonts, and animations in `styles.css`. The main gradient can be changed here:

```css
body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

## Browser Compatibility

Works on all modern browsers supporting:
- ES6+ JavaScript features
- CSS3 (flexbox, grid, transitions)
- Bootstrap 5.3.0

Tested on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Deployment

### GitHub Pages
1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select branch and root folder
4. Your quiz will be live!

### Netlify
1. Drag and drop the project folder to Netlify
2. Instant deployment!

### Any Web Host
Upload all files to your web server. That's it!

## Screenshots

### Category Selection
Beautiful card-based category selection with hover effects.

### Quiz Interface
Clean, distraction-free quiz interface with progress tracking.

### Results Modal
Detailed results showing all questions with correct/incorrect answers highlighted.

## Future Enhancements

- [ ] Timer functionality
- [ ] Local storage for score history
- [ ] Question randomization
- [ ] Difficulty levels (Easy, Medium, Hard)
- [ ] Leaderboard system
- [ ] More quiz categories
- [ ] Dark mode support
- [ ] Sound effects
- [ ] Social media sharing

## Contributing

Contributions are welcome! Feel free to:
- Add more questions to existing categories
- Create new quiz categories
- Improve UI/UX
- Fix bugs
- Enhance documentation

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Credits

Built with ❤️ using vanilla JavaScript and Bootstrap.

## Support

For issues, questions, or suggestions, please open an issue in the repository.

---

**Version**: 2.0.0
**Last Updated**: November 2025

Enjoy testing your knowledge! 🎯
