import React from 'react';
import { BookOpen, Zap, Brain, HelpCircle } from 'lucide-react';
import { LearningMode } from '../types';

interface LearningModeSelectorProps {
  selectedMode: string;
  onModeChange: (mode: string) => void;
}

const learningModes: LearningMode[] = [
  {
    id: 'quick',
    name: 'Quick Revision',
    description: 'Key points & summaries',
    icon: 'zap'
  },
  {
    id: 'detailed',
    name: 'Deep Learning',
    description: 'Detailed explanations with references',
    icon: 'brain'
  },
  {
    id: 'exam',
    name: 'Exam Mode',
    description: '5-mark/10-mark style answers',
    icon: 'book'
  },
  {
    id: 'quiz',
    name: 'Quiz Mode',
    description: 'Generate MCQs from content',
    icon: 'help'
  }
];

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'zap': return <Zap className="w-5 h-5" />;
    case 'brain': return <Brain className="w-5 h-5" />;
    case 'book': return <BookOpen className="w-5 h-5" />;
    case 'help': return <HelpCircle className="w-5 h-5" />;
    default: return <BookOpen className="w-5 h-5" />;
  }
};

const LearningModeSelector: React.FC<LearningModeSelectorProps> = ({
  selectedMode,
  onModeChange
}) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-4">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">Learning Mode</h3>
      <div className="grid grid-cols-2 gap-2">
        {learningModes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => onModeChange(mode.id)}
            className={`p-3 rounded-lg text-left transition-all duration-200 ${
              selectedMode === mode.id
                ? 'bg-indigo-50 border-2 border-indigo-200 text-indigo-900'
                : 'bg-gray-50 border-2 border-transparent text-gray-700 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center space-x-2 mb-1">
              <div className={`${
                selectedMode === mode.id ? 'text-indigo-600' : 'text-gray-500'
              }`}>
                {getIcon(mode.icon)}
              </div>
              <span className="font-medium text-sm">{mode.name}</span>
            </div>
            <p className="text-xs text-gray-600">{mode.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default LearningModeSelector;