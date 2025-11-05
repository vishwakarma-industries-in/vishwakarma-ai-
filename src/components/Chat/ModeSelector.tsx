import React from 'react';
import { useApp } from '../../context/AppContext';
import { OperatingMode } from '../../types';
import { 
  BookOpen, 
  Search, 
  Microscope, 
  Mic, 
  Pen, 
  Code, 
  Puzzle 
} from 'lucide-react';

export const ModeSelector: React.FC = () => {
  const { currentMode, setCurrentMode } = useApp();

  const modes: Array<{ key: OperatingMode; label: string; icon: React.ReactNode; description: string }> = [
    { 
      key: 'teaching', 
      label: 'Teaching', 
      icon: <BookOpen className="h-5 w-5" />, 
      description: 'Educational assistance' 
    },
    { 
      key: 'search', 
      label: 'Web Search', 
      icon: <Search className="h-5 w-5" />, 
      description: 'Real-time web search' 
    },
    { 
      key: 'research', 
      label: 'Research', 
      icon: <Microscope className="h-5 w-5" />, 
      description: 'In-depth analysis' 
    },
    { 
      key: 'voice', 
      label: 'Voice', 
      icon: <Mic className="h-5 w-5" />, 
      description: 'Speech interaction' 
    },
    { 
      key: 'creative', 
      label: 'Creative', 
      icon: <Pen className="h-5 w-5" />, 
      description: 'Creative writing' 
    },
    { 
      key: 'coding', 
      label: 'Coding', 
      icon: <Code className="h-5 w-5" />, 
      description: 'Programming help' 
    },
    { 
      key: 'problem-solving', 
      label: 'Problem Solving', 
      icon: <Puzzle className="h-5 w-5" />, 
      description: 'Systematic solutions' 
    }
  ];

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-3 text-center">Choose a Mode</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2">
        {modes.map((mode) => (
          <button
            key={mode.key}
            onClick={() => setCurrentMode(mode.key)}
            className={`flex flex-col items-center p-3 rounded-lg border transition-all ${
              currentMode === mode.key
                ? 'bg-blue-600 text-white border-blue-600 shadow-lg'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-blue-50 hover:border-blue-300'
            }`}
          >
            <div className={`mb-2 ${currentMode === mode.key ? 'text-white' : 'text-blue-600'}`}>
              {mode.icon}
            </div>
            <span className="text-xs font-medium text-center">{mode.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};