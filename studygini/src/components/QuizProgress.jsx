import React from 'react';

const QuizProgress = ({ quizQuestions, currentQuestion, userAnswers, handleQuestionSelect }) => {
  return (
    <div className="w-72 bg-white border-l border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Questions</h3>
      <div className="grid grid-cols-5 gap-2">
        {quizQuestions.map((_, index) => (
          <button
            key={index}
            onClick={() => handleQuestionSelect(index)}
            className={`w-10 h-10 rounded-lg font-medium text-sm transition-all duration-200 ${
              currentQuestion === index
                ? 'bg-orange-500 text-white'
                : userAnswers[index] !== undefined
                ? userAnswers[index] === quizQuestions[index].correctAnswer
                  ? 'bg-green-100 text-green-800 border border-green-200'
                  : 'bg-red-100 text-red-800 border border-red-200'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
      
      {/* Legend */}
      <div className="mt-6 space-y-2 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-orange-500 rounded"></div>
          <span className="text-gray-600">Current</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-100 border border-green-200 rounded"></div>
          <span className="text-gray-600">Correct</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-100 border border-red-200 rounded"></div>
          <span className="text-gray-600">Incorrect</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-100 rounded"></div>
          <span className="text-gray-600">Unanswered</span>
        </div>
      </div>
    </div>
  );
};

export default QuizProgress;
