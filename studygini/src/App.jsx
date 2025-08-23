import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import StudyStats from './components/StudyStats';
import DocumentViewer from './components/DocumentViewer';
import StudyTools from './components/StudyTools';
import FlashcardInterface from './components/FlashcardInterface';
import QuizInterface from './components/QuizInterface';
import FlashcardProgress from './components/FlashcardProgress';
import QuizProgress from './components/QuizProgress';
import AITutor from './components/AITutor';
import { flashcards } from './data/flashcards';
import { quizQuestions } from './data/quizQuestions';
import { ArrowLeft } from 'lucide-react';

const App = () => {
  const [selectedDeck, setSelectedDeck] = useState('New Chat');
  const [activeTab, setActiveTab] = useState('Study');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState(12);
  const [totalPages] = useState(45);
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [userAnswers, setUserAnswers] = useState({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [showFlashcards, setShowFlashcards] = useState(false);
  const [currentFlashcard, setCurrentFlashcard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [flashcardStats, setFlashcardStats] = useState({
    completed: 0,
    correct: 0,
    total: 15
  });
  const [flashcardAnswers, setFlashcardAnswers] = useState({});
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [showAITutor, setShowAITutor] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState(null);

  // Quiz Functions
  const handleQuizTabClick = () => {
    setActiveTab('Quiz');
    setShowQuiz(true);
  };

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer !== null) {
      setUserAnswers({
        ...userAnswers,
        [currentQuestion]: selectedAnswer
      });
      setShowResult(true);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(userAnswers[currentQuestion - 1] || null);
      setShowResult(false);
    }
  };

  const handleQuestionSelect = (questionIndex) => {
    setCurrentQuestion(questionIndex);
    setSelectedAnswer(userAnswers[questionIndex] || null);
    setShowResult(!!userAnswers[questionIndex]);
  };

  const closeQuiz = () => {
    setShowQuiz(false);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setUserAnswers({});
    setQuizCompleted(false);
    setActiveTab('Study');
  };

  const getScore = () => {
    let correct = 0;
    Object.keys(userAnswers).forEach(questionIndex => {
      if (userAnswers[questionIndex] === quizQuestions[questionIndex].correctAnswer) {
        correct++;
      }
    });
    return correct;
  };

  // Flashcard Functions
  const handleFlashcardClick = () => {
    setShowFlashcards(true);
    setCurrentFlashcard(0);
    setIsFlipped(false);
    setFlashcardStats({ completed: 0, correct: 0, total: 15 });
    setFlashcardAnswers({});
    setSessionCompleted(false);
  };

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  const handleFlashcardResponse = (difficulty) => {
    const updatedAnswers = {
      ...flashcardAnswers,
      [currentFlashcard]: difficulty
    };
    setFlashcardAnswers(updatedAnswers);
    
    const newStats = {
      ...flashcardStats,
      completed: flashcardStats.completed + 1,
      correct: difficulty >= 3 ? flashcardStats.correct + 1 : flashcardStats.correct
    };
    setFlashcardStats(newStats);

    if (currentFlashcard < flashcards.length - 1) {
      setCurrentFlashcard(currentFlashcard + 1);
      setIsFlipped(false);
    } else {
      setSessionCompleted(true);
    }
  };

  const nextFlashcard = () => {
    if (currentFlashcard < flashcards.length - 1) {
      setCurrentFlashcard(currentFlashcard + 1);
      setIsFlipped(false);
    }
  };

  const prevFlashcard = () => {
    if (currentFlashcard > 0) {
      setCurrentFlashcard(currentFlashcard - 1);
      setIsFlipped(false);
    }
  };

  const closeFlashcards = () => {
    setShowFlashcards(false);
    setCurrentFlashcard(0);
    setIsFlipped(false);
    setFlashcardStats({ completed: 0, correct: 0, total: 15 });
    setFlashcardAnswers({});
    setSessionCompleted(false);
  };

  // Flashcard Interface
  if (showFlashcards) {
    return (
      <div className="flex h-screen bg-gradient-to-br from-orange-50 to-white">
        <div className="flex-1 flex flex-col">
          {/* Flashcard Header */}
          <div className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={closeFlashcards}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft size={20} className="text-gray-600" />
                </button>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Physics Chapter 12 - Flashcards</h2>
                  <p className="text-sm text-gray-500">
                    Card {currentFlashcard + 1} of {flashcards.length} • Active Recall & Spaced Repetition
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-sm text-gray-600">
                  Progress: {flashcardStats.completed}/{flashcardStats.total}
                </div>
                <div className="w-48 bg-gray-200 h-2 rounded-full">
                  <div 
                    className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(flashcardStats.completed / flashcardStats.total) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 flex">
            {/* Main Flashcard Area */}
            <div className="flex-1 flex items-center justify-center p-8">
              <FlashcardInterface
                closeFlashcards={closeFlashcards}
                currentFlashcard={currentFlashcard}
                flashcards={flashcards}
                isFlipped={isFlipped}
                flipCard={flipCard}
                handleFlashcardResponse={handleFlashcardResponse}
                prevFlashcard={prevFlashcard}
                nextFlashcard={nextFlashcard}
                flashcardStats={flashcardStats}
                flashcardAnswers={flashcardAnswers}
                sessionCompleted={sessionCompleted}
              />
            </div>

            {/* Flashcard Progress Panel */}
            <FlashcardProgress
              flashcardStats={flashcardStats}
              flashcardAnswers={flashcardAnswers}
              currentFlashcard={currentFlashcard}
              flashcards={flashcards}
            />
          </div>
        </div>
      </div>
    );
  }

  // Quiz Interface
  if (showQuiz) {
    return (
      <div className="flex h-screen bg-gray-50">
        {/* Quiz Interface */}
        <div className="flex-1 flex flex-col">
          {/* Quiz Header */}
          <div className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={closeQuiz}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft size={20} className="text-gray-600" />
                </button>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Physics Chapter 12 Quiz</h2>
                  <p className="text-sm text-gray-500">
                    Question {currentQuestion + 1} of {quizQuestions.length}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-sm text-gray-600">
                  Score: {getScore()}/{Object.keys(userAnswers).length}
                </div>
                <div className="w-48 bg-gray-200 h-2 rounded-full">
                  <div 
                    className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 flex">
            {/* Quiz Content */}
            <div className="flex-1 p-6">
              <QuizInterface
                closeQuiz={closeQuiz}
                currentQuestion={currentQuestion}
                quizQuestions={quizQuestions}
                selectedAnswer={selectedAnswer}
                handleAnswerSelect={handleAnswerSelect}
                handleSubmitAnswer={handleSubmitAnswer}
                handleNextQuestion={handleNextQuestion}
                handlePreviousQuestion={handlePreviousQuestion}
                handleQuestionSelect={handleQuestionSelect}
                showResult={showResult}
                userAnswers={userAnswers}
                quizCompleted={quizCompleted}
                getScore={getScore}
              />
            </div>

            {/* Question Grid */}
            <QuizProgress
              quizQuestions={quizQuestions}
              currentQuestion={currentQuestion}
              userAnswers={userAnswers}
              handleQuestionSelect={handleQuestionSelect}
            />
          </div>
        </div>
      </div>
    );
  }

  // Main Study Interface
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        selectedDeck={selectedDeck}
        setSelectedDeck={setSelectedDeck}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <TopBar
          selectedDeck={uploadedFileName || selectedDeck}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          handleQuizTabClick={handleQuizTabClick}
        />

        <div className="flex-1 flex">
          {/* Main Content Area */}
          <div className="flex-1 p-6">
            {showAITutor ? (
              <div className="h-full">
                <AITutor onBack={() => setShowAITutor(false)} />
              </div>
            ) : (
              <>
                {/* Study Stats */}
                <StudyStats />

                {/* Document Viewer */}
                <DocumentViewer
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onFileUpload={(fileName) => setUploadedFileName(fileName)}
                  onFileRemove={() => setUploadedFileName(null)}
                />
              </>
            )}
          </div>

          {/* Right Panel - Study Tools */}
          {!showAITutor && (
            <StudyTools
              setShowFlashcards={setShowFlashcards}
              setShowQuiz={setShowQuiz}
              setShowAITutor={setShowAITutor}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
