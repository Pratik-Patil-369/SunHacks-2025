import React from 'react';
import { ArrowLeft, ArrowRight, Check, Award } from 'lucide-react';

const QuizInterface = ({
  closeQuiz,
  currentQuestion,
  quizQuestions,
  selectedAnswer,
  handleAnswerSelect,
  handleSubmitAnswer,
  handleNextQuestion,
  handlePreviousQuestion,
  handleQuestionSelect,
  showResult,
  userAnswers,
  quizCompleted,
  getScore
}) => {
  if (quizCompleted) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Award size={32} className="text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Quiz Completed!</h3>
          <p className="text-lg text-gray-600 mb-6">
            Your Score: {getScore()} out of {quizQuestions.length}
          </p>
          <div className="text-sm text-gray-500 mb-8">
            Accuracy: {Math.round((getScore() / quizQuestions.length) * 100)}%
          </div>
          <button
            onClick={closeQuiz}
            className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors"
          >
            Back to Study
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Question */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">
          {quizQuestions[currentQuestion].question}
        </h3>

        {/* Options */}
        <div className="space-y-3">
          {quizQuestions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              disabled={showResult}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                selectedAnswer === index
                  ? showResult
                    ? index === quizQuestions[currentQuestion].correctAnswer
                      ? 'border-green-500 bg-green-50 text-green-800'
                      : 'border-red-500 bg-red-50 text-red-800'
                    : 'border-orange-500 bg-orange-50'
                  : showResult && index === quizQuestions[currentQuestion].correctAnswer
                  ? 'border-green-500 bg-green-50 text-green-800'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedAnswer === index
                    ? showResult
                      ? index === quizQuestions[currentQuestion].correctAnswer
                        ? 'border-green-500 bg-green-500'
                        : 'border-red-500 bg-red-500'
                      : 'border-orange-500 bg-orange-500'
                    : showResult && index === quizQuestions[currentQuestion].correctAnswer
                    ? 'border-green-500 bg-green-500'
                    : 'border-gray-300'
                }`}>
                  {((selectedAnswer === index && showResult) || 
                    (showResult && index === quizQuestions[currentQuestion].correctAnswer)) && (
                    <Check size={14} className="text-white" />
                  )}
                </div>
                <span className="font-medium">{option}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Result and Explanation */}
        {showResult && (
          <div className={`mt-6 p-4 rounded-lg ${
            selectedAnswer === quizQuestions[currentQuestion].correctAnswer
              ? 'bg-green-50 border border-green-200'
              : 'bg-red-50 border border-red-200'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                selectedAnswer === quizQuestions[currentQuestion].correctAnswer
                  ? 'bg-green-500'
                  : 'bg-red-500'
              }`}>
                <Check size={14} className="text-white" />
              </div>
              <span className={`font-semibold ${
                selectedAnswer === quizQuestions[currentQuestion].correctAnswer
                  ? 'text-green-800'
                  : 'text-red-800'
              }`}>
                {selectedAnswer === quizQuestions[currentQuestion].correctAnswer ? 'Correct!' : 'Incorrect'}
              </span>
            </div>
            <p className={`text-sm ${
              selectedAnswer === quizQuestions[currentQuestion].correctAnswer
                ? 'text-green-700'
                : 'text-red-700'
            }`}>
              {quizQuestions[currentQuestion].explanation}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between mt-8">
          <button
            onClick={handlePreviousQuestion}
            disabled={currentQuestion === 0}
            className="flex items-center gap-2 px-6 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft size={16} />
            Previous
          </button>

          <div className="flex gap-3">
            {!showResult && selectedAnswer !== null && (
              <button
                onClick={handleSubmitAnswer}
                className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors"
              >
                Submit Answer
              </button>
            )}
            {showResult && (
              <button
                onClick={handleNextQuestion}
                className="flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors"
              >
                {currentQuestion === quizQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizInterface;
