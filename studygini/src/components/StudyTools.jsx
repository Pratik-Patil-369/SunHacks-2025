import React from 'react';
import { Zap, FileText, Target, MessageSquare, Brain, Lightbulb } from 'lucide-react';

const StudyTools = ({ setShowFlashcards, setShowQuiz }) => {
  const studyModes = [
    { 
      name: 'Flashcards', 
      count: 24, 
      color: 'bg-gradient-to-br from-orange-500 to-orange-600', 
      icon: Zap,
      description: 'Active Recall Practice',
      action: () => setShowFlashcards(true)
    },
    { 
      name: 'MCQs', 
      count: 18, 
      color: 'bg-gradient-to-br from-gray-800 to-gray-900', 
      icon: FileText,
      description: 'Multiple Choice Quiz',
      action: () => setShowQuiz(true)
    },
    { 
      name: 'Cloze Tests', 
      count: 12, 
      color: 'bg-gradient-to-br from-orange-600 to-orange-700', 
      icon: Target,
      description: 'Fill in the Blanks'
    },
    { 
      name: 'AI Tutor', 
      count: null, 
      color: 'bg-gradient-to-br from-gray-700 to-gray-800', 
      icon: MessageSquare,
      description: 'Interactive Learning'
    }
  ];

  const learningTechniques = [
    { name: 'Spaced Repetition', active: true },
    { name: 'Active Recall', active: true },
    { name: 'Feynman Technique', active: false },
    { name: 'Interleaved Practice', active: true }
  ];

  return (
    <div className="w-80 bg-white border-l border-gray-100 p-6">
      {/* Study Modes */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Study Modes</h3>
        <div className="grid grid-cols-2 gap-3">
          {studyModes.map((mode, index) => (
            <div
              key={index}
              onClick={mode.action}
              className={`${mode.color} text-white rounded-xl p-4 cursor-pointer hover:scale-105 transition-all duration-200 shadow-lg`}
            >
              <div className="flex items-center justify-between mb-2">
                <mode.icon size={20} />
                {mode.count && (
                  <span className="bg-white bg-opacity-20 text-xs px-2 py-1 rounded-full font-medium">
                    {mode.count}
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold">{mode.name}</p>
              <p className="text-xs opacity-90">{mode.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Techniques */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Techniques</h3>
        <div className="space-y-3">
          {learningTechniques.map((technique, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">{technique.name}</span>
              <div className={`w-12 h-6 rounded-full transition-colors ${technique.active ? 'bg-orange-500' : 'bg-gray-300'}`}>
                <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${technique.active ? 'translate-x-6' : 'translate-x-0.5'} mt-0.5`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 border border-orange-200">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
            <Brain size={16} className="text-white" />
          </div>
          <h4 className="font-semibold text-gray-900">AI Insights</h4>
        </div>
        <div className="space-y-2 text-sm text-gray-700">
          <p>• Focus on <span className="font-medium text-orange-700">Heat Transfer equations</span> - 32% accuracy</p>
          <p>• Strong in <span className="font-medium text-green-700">Thermodynamic laws</span> - 89% accuracy</p>
          <p>• Recommended: 15 min review session</p>
        </div>
        <button className="w-full mt-3 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition-colors">
          Get Personalized Study Plan
        </button>
      </div>
    </div>
  );
};

export default StudyTools;
