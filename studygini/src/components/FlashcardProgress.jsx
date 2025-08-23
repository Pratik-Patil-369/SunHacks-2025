import React from 'react';
import { RefreshCw, Lightbulb } from 'lucide-react';

const FlashcardProgress = ({ flashcardStats, flashcardAnswers, currentFlashcard, flashcards }) => {
  return (
    <div className="w-80 bg-white border-l border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Session Progress</h3>
      
      {/* Stats */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
          <span className="text-sm font-medium text-gray-700">Completed</span>
          <span className="text-lg font-bold text-orange-600">{flashcardStats.completed}/{flashcardStats.total}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
          <span className="text-sm font-medium text-gray-700">Accuracy</span>
          <span className="text-lg font-bold text-green-600">
            {flashcardStats.completed > 0 ? Math.round((flashcardStats.correct / flashcardStats.completed) * 100) : 0}%
          </span>
        </div>
      </div>

      {/* Card Grid */}
      <h4 className="font-semibold text-gray-900 mb-3">Cards</h4>
      <div className="grid grid-cols-5 gap-2 mb-6">
        {flashcards.map((_, index) => (
          <div
            key={index}
            className={`w-10 h-10 rounded-lg font-medium text-xs flex items-center justify-center transition-all duration-200 ${
              currentFlashcard === index
                ? 'bg-orange-500 text-white'
                : flashcardAnswers[index]
                ? flashcardAnswers[index] >= 3
                  ? 'bg-green-100 text-green-800 border border-green-200'
                  : 'bg-red-100 text-red-800 border border-red-200'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            {index + 1}
          </div>
        ))}
      </div>

      {/* Spaced Repetition Info */}
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <RefreshCw size={16} className="text-white" />
          </div>
          <h4 className="font-semibold text-gray-900">Spaced Repetition</h4>
        </div>
        <div className="space-y-2 text-sm text-gray-700">
          <p>• <span className="font-medium text-red-700">Again:</span> Review in &lt; 1 minute</p>
          <p>• <span className="font-medium text-yellow-700">Hard:</span> Review in 6 minutes</p>
          <p>• <span className="font-medium text-blue-700">Good:</span> Review in 1 day</p>
          <p>• <span className="font-medium text-green-700">Easy:</span> Review in 4 days</p>
        </div>
      </div>

      {/* Learning Tips */}
      <div className="mt-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
            <Lightbulb size={16} className="text-white" />
          </div>
          <h4 className="font-semibold text-gray-900">Study Tips</h4>
        </div>
        <div className="space-y-1 text-sm text-gray-700">
          <p>• Read the question carefully</p>
          <p>• Think before flipping</p>
          <p>• Be honest with ratings</p>
          <p>• Focus on understanding</p>
        </div>
      </div>
    </div>
  );
};

export default FlashcardProgress;
