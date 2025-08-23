# StudyGini - AI-Powered Learning Platform

StudyGini is a modern, interactive learning platform built with React and Tailwind CSS. It provides an intuitive interface for studying with flashcards, quizzes, and AI-powered insights.

## Features

### 🎯 Study Modes
- **Flashcards**: Interactive spaced repetition system with difficulty ratings
- **MCQs**: Multiple choice quizzes with instant feedback
- **Cloze Tests**: Fill-in-the-blank exercises (coming soon)
- **AI Tutor**: Interactive learning assistance (coming soon)

### 📊 Progress Tracking
- Study streak tracking
- Accuracy metrics
- Time tracking
- Performance analytics

### 🧠 Learning Techniques
- Spaced Repetition
- Active Recall
- Feynman Technique
- Interleaved Practice

### 🎨 Modern UI/UX
- Responsive design
- Dark/light theme support
- Smooth animations
- Intuitive navigation

## Tech Stack

- **Frontend**: React 19
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Package Manager**: npm

## Project Structure

```
studygini/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx           # Navigation sidebar
│   │   ├── TopBar.jsx            # Top navigation bar
│   │   ├── StudyStats.jsx        # Study statistics display
│   │   ├── DocumentViewer.jsx    # Document viewing interface
│   │   ├── StudyTools.jsx        # Study mode selection
│   │   ├── FlashcardInterface.jsx # Flashcard study interface
│   │   ├── QuizInterface.jsx     # Quiz interface
│   │   ├── FlashcardProgress.jsx # Flashcard progress panel
│   │   └── QuizProgress.jsx      # Quiz progress panel
│   ├── data/
│   │   ├── flashcards.js         # Flashcard data
│   │   └── quizQuestions.js      # Quiz questions data
│   ├── App.jsx                   # Main application component
│   ├── App.css                   # Custom styles
│   ├── index.css                 # Global styles with Tailwind
│   └── main.jsx                  # Application entry point
├── public/
├── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v8 or higher)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd studygini
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Usage

### Study Interface
1. **Select a Study Deck**: Choose from available study materials in the sidebar
2. **Choose Study Mode**: Click on Flashcards, MCQs, or other study modes
3. **Track Progress**: Monitor your performance and study statistics
4. **Review Results**: See detailed feedback and explanations

### Flashcard Mode
- Click on flashcards to flip them
- Rate your knowledge (Again, Hard, Good, Easy)
- Navigate between cards using Previous/Next buttons
- View progress in the right panel

### Quiz Mode
- Answer multiple choice questions
- Get instant feedback with explanations
- Navigate between questions
- View overall progress and score

## Customization

### Adding New Study Content

1. **Flashcards**: Add new cards to `src/data/flashcards.js`
2. **Quiz Questions**: Add new questions to `src/data/quizQuestions.js`

### Styling
- Modify `src/App.css` for custom styles
- Update `src/index.css` for Tailwind customizations
- Use Tailwind utility classes for component styling

### Components
- Each component is modular and can be easily modified
- Props are well-documented in component files
- State management is handled in the main App component

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [Lucide React](https://lucide.dev/) for beautiful icons
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [React](https://react.dev/) for the amazing framework
- [Vite](https://vitejs.dev/) for fast development experience
