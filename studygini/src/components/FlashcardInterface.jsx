import React from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Brain, 
  Check, 
  X, 
  RotateCcw, 
  Zap, 
  Award, 
  RefreshCw, 
  Lightbulb 
} from 'lucide-react';

const FlashcardInterface = ({
  closeFlashcards,
  currentFlashcard,
  flashcards,
  isFlipped,
  flipCard,
  handleFlashcardResponse,
  prevFlashcard,
  nextFlashcard,
  flashcardStats,
  flashcardAnswers,
  sessionCompleted
}) => {
  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 1: return 'bg-green-500';
      case 2: return 'bg-yellow-500';
      case 3: return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Laws': 'bg-purple-100 text-purple-800',
      'Basics': 'bg-blue-100 text-blue-800',
      'Concepts': 'bg-green-100 text-green-800',
      'Processes': 'bg-orange-100 text-orange-800',
      'Energy': 'bg-red-100 text-red-800',
      'Applications': 'bg-indigo-100 text-indigo-800',
      'Properties': 'bg-pink-100 text-pink-800',
      'Equations': 'bg-yellow-100 text-yellow-800',
      'Transfer': 'bg-teal-100 text-teal-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  if (sessionCompleted) {
    return (
      <div className="text-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Award size={32} className="text-green-600" />
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-4">Session Complete!</h3>
          <p className="text-lg text-gray-600 mb-6">
            You reviewed {flashcardStats.completed} flashcards
          </p>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-green-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600">{flashcardStats.correct}</div>
              <div className="text-sm text-green-700">Known Well</div>
            </div>
            <div className="bg-orange-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-orange-600">{flashcardStats.completed - flashcardStats.correct}</div>
              <div className="text-sm text-orange-700">Need Review</div>
            </div>
          </div>
          <button
            onClick={closeFlashcards}
            className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors"
          >
            Back to Study
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl">
      {/* Flashcard */}
      <div className="relative">
        <div 
          className={`relative w-full h-96 cursor-pointer transition-transform duration-700 transform-gpu ${isFlipped ? 'rotate-y-180' : ''}`}
          onClick={flipCard}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Front of card */}
          <div className={`absolute inset-0 w-full h-full rounded-2xl shadow-2xl ${isFlipped ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300 backface-hidden`}>
            <div className="h-full bg-gradient-to-br from-white via-orange-50 to-orange-100 border-2 border-orange-200 rounded-2xl flex flex-col">
              {/* Card Header */}
              <div className="flex items-center justify-between p-6 border-b border-orange-200/50">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${getDifficultyColor(flashcards[currentFlashcard].difficulty)}`}></div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(flashcards[currentFlashcard].category)}`}>
                    {flashcards[currentFlashcard].category}
                  </span>
                </div>
                <div className="text-sm text-gray-500">
                  Click to reveal answer
                </div>
              </div>
              
              {/* Card Content */}
              <div className="flex-1 flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Brain size={24} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 leading-tight">
                    {flashcards[currentFlashcard].front}
                  </h3>
                  <p className="text-gray-600 mt-4">Think about the answer, then click to flip</p>
                </div>
              </div>
            </div>
          </div>

          {/* Back of card */}
          <div className={`absolute inset-0 w-full h-full rounded-2xl shadow-2xl ${isFlipped ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300 backface-hidden`}>
            <div className="h-full bg-gradient-to-br from-white via-blue-50 to-blue-100 border-2 border-blue-200 rounded-2xl flex flex-col">
              {/* Card Header */}
              <div className="flex items-center justify-between p-6 border-b border-blue-200/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <Check size={16} className="text-white" />
                  </div>
                  <span className="text-blue-700 font-semibold">Answer</span>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(flashcards[currentFlashcard].category)}`}>
                  {flashcards[currentFlashcard].category}
                </span>
              </div>
              
              {/* Card Content */}
              <div className="flex-1 flex items-center justify-center p-8">
                <div className="text-center">
                  <p className="text-lg text-gray-800 leading-relaxed">
                    {flashcards[currentFlashcard].back}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Response Buttons */}
        {isFlipped && (
          <div className="mt-8">
            <p className="text-center text-gray-600 mb-4 font-medium">How well did you know this?</p>
            <div className="grid grid-cols-4 gap-3">
              <button
                onClick={() => handleFlashcardResponse(1)}
                className="flex flex-col items-center gap-2 p-4 bg-red-50 hover:bg-red-100 border-2 border-red-200 hover:border-red-300 rounded-xl transition-all duration-200"
              >
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <X size={16} className="text-white" />
                </div>
                <span className="text-sm font-semibold text-red-700">Again</span>
                <span className="text-xs text-red-600">&lt;1m</span>
              </button>
              <button
                onClick={() => handleFlashcardResponse(2)}
                className="flex flex-col items-center gap-2 p-4 bg-yellow-50 hover:bg-yellow-100 border-2 border-yellow-200 hover:border-yellow-300 rounded-xl transition-all duration-200"
              >
                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <RotateCcw size={16} className="text-white" />
                </div>
                <span className="text-sm font-semibold text-yellow-700">Hard</span>
                <span className="text-xs text-yellow-600">6m</span>
              </button>
              <button
                onClick={() => handleFlashcardResponse(3)}
                className="flex flex-col items-center gap-2 p-4 bg-blue-50 hover:bg-blue-100 border-2 border-blue-200 hover:border-blue-300 rounded-xl transition-all duration-200"
              >
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <Check size={16} className="text-white" />
                </div>
                <span className="text-sm font-semibold text-blue-700">Good</span>
                <span className="text-xs text-blue-600">1d</span>
              </button>
              <button
                onClick={() => handleFlashcardResponse(4)}
                className="flex flex-col items-center gap-2 p-4 bg-green-50 hover:bg-green-100 border-2 border-green-200 hover:border-green-300 rounded-xl transition-all duration-200"
              >
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <Zap size={16} className="text-white" />
                </div>
                <span className="text-sm font-semibold text-green-700">Easy</span>
                <span className="text-xs text-green-600">4d</span>
              </button>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <button
            onClick={prevFlashcard}
            disabled={currentFlashcard === 0}
            className="flex items-center gap-2 px-6 py-3 text-gray-600 hover:text-gray-900 hover:bg-white/50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft size={16} />
            Previous
          </button>
          <button
            onClick={nextFlashcard}
            disabled={currentFlashcard === flashcards.length - 1}
            className="flex items-center gap-2 px-6 py-3 text-gray-600 hover:text-gray-900 hover:bg-white/50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FlashcardInterface;
