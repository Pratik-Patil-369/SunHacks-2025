import React, { useState } from 'react';
import { Zap, FileText, Network, MessageSquare, Brain, Lightbulb, Mic, Headphones, FileText as SummaryIcon, X } from 'lucide-react';

const StudyTools = ({ setShowFlashcards, setShowQuiz, setShowAITutor }) => {
  const [showSummary, setShowSummary] = useState(false);
  const [showPodcast, setShowPodcast] = useState(false);
  const [isPodcastPlaying, setIsPodcastPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [podcastProgress, setPodcastProgress] = useState(0);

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
      color: 'bg-gradient-to-br from-orange-500 to-orange-600', 
      icon: FileText,
      description: 'Multiple Choice Quiz',
      action: () => setShowQuiz(true)
    },
    { 
      name: 'Mindmap', 
      count: 8, 
      color: 'bg-gradient-to-br from-orange-500 to-orange-600', 
      icon: Network,
      description: 'Visual Learning'
    },
    { 
      name: 'AI Tutor', 
      count: null, 
      color: 'bg-gradient-to-br from-orange-500 to-orange-600', 
      icon: MessageSquare,
      description: 'Interactive Learning',
      action: () => setShowAITutor(true)
    },
    { 
      name: 'Voice Podcast', 
      count: null, 
      color: 'bg-gradient-to-br from-orange-500 to-orange-600', 
      icon: Headphones,
      description: 'Audio Learning',
      action: () => setShowPodcast(true)
    },
    { 
      name: 'Summary', 
      count: null, 
      color: 'bg-gradient-to-br from-orange-500 to-orange-600', 
      icon: SummaryIcon,
      description: 'Text Summary',
      action: () => setShowSummary(true)
    }
  ];

  const learningTechniques = [
    { name: 'Spaced Repetition', active: true },
    { name: 'Active Recall', active: true }
  ];

  const handleStartPodcast = () => {
    setIsPodcastPlaying(true);
    setPodcastProgress(0);
    
    // Simulate podcast progress
    const interval = setInterval(() => {
      setPodcastProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsPodcastPlaying(false);
          return 100;
        }
        return prev + 2;
      });
    }, 1000);
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    // Simulate recording for 5 seconds
    setTimeout(() => {
      setIsRecording(false);
    }, 5000);
  };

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
                  <span className="text-xs px-2 py-1 rounded-full font-medium opacity-90">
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

      {/* Summary Modal */}
      {showSummary && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Document Summary</h2>
              <button 
                onClick={() => setShowSummary(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Chapter 12: Thermodynamics</h3>
                <div className="text-sm text-gray-700 leading-relaxed space-y-3">
                  <p>
                    <strong>Overview:</strong> This chapter covers the fundamental principles of thermodynamics, 
                    including the laws of thermodynamics, heat transfer mechanisms, and their applications in 
                    real-world systems.
                  </p>
                  <p>
                    <strong>Key Concepts:</strong>
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>First Law of Thermodynamics: Energy conservation in closed systems</li>
                    <li>Second Law of Thermodynamics: Entropy and irreversibility</li>
                    <li>Heat Transfer: Conduction, convection, and radiation</li>
                    <li>Thermodynamic Cycles: Carnot cycle and efficiency</li>
                    <li>Phase Changes: Melting, boiling, and condensation processes</li>
                  </ul>
                  <p>
                    <strong>Important Equations:</strong>
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>ΔU = Q - W (First Law)</li>
                    <li>η = 1 - (T_cold/T_hot) (Carnot Efficiency)</li>
                    <li>Q = mcΔT (Heat Transfer)</li>
                  </ul>
                  <p>
                    <strong>Applications:</strong> Thermodynamics principles are applied in engines, 
                    refrigerators, power plants, and various industrial processes. Understanding these 
                    concepts is crucial for engineering applications and energy systems design.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Voice Podcast Modal */}
      {showPodcast && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Voice Podcast</h2>
              <button 
                onClick={() => setShowPodcast(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            
            <div className="space-y-6">
              {/* Podcast Player */}
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border border-orange-200">
                <div className="text-center mb-4">
                  <Headphones size={48} className="text-orange-500 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900">Thermodynamics Podcast</h3>
                  <p className="text-sm text-gray-600">Duration: ~5 minutes</p>
                </div>
                
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>{Math.floor(podcastProgress * 0.05)}:00</span>
                    <span>5:00</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${podcastProgress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Control Buttons */}
                <div className="flex justify-center gap-4">
                  {!isPodcastPlaying ? (
                    <button
                      onClick={handleStartPodcast}
                      className="flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors"
                    >
                      <Headphones size={20} />
                      Start Podcast
                    </button>
                  ) : (
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                        <span className="text-sm text-orange-600 font-medium">Playing...</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Chat Animation */}
              {isPodcastPlaying && (
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">AI Conversation</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-bold">AI</span>
                      </div>
                      <div className="bg-blue-100 rounded-lg p-3 max-w-[80%]">
                        <p className="text-sm text-gray-800">Welcome to our thermodynamics discussion! Today we'll explore the fundamental laws that govern energy transfer.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 justify-end">
                      <div className="bg-orange-100 rounded-lg p-3 max-w-[80%]">
                        <p className="text-sm text-gray-800">That sounds fascinating! Can you explain the first law of thermodynamics?</p>
                      </div>
                      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-bold">U</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-bold">AI</span>
                      </div>
                      <div className="bg-blue-100 rounded-lg p-3 max-w-[80%]">
                        <p className="text-sm text-gray-800">Absolutely! The first law states that energy cannot be created or destroyed, only transferred or converted from one form to another.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Recording Section */}
              {!isPodcastPlaying && podcastProgress >= 100 && (
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Record Your Thoughts</h4>
                  <p className="text-sm text-gray-600 mb-4">Share your understanding or ask questions about what you just learned.</p>
                  
                  <div className="text-center">
                    {!isRecording ? (
                      <button
                        onClick={handleStartRecording}
                        className="flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors mx-auto"
                      >
                        <Mic size={20} />
                        Start Recording
                      </button>
                    ) : (
                      <div className="flex items-center gap-3 justify-center">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="text-sm text-red-600 font-medium">Recording...</span>
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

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
