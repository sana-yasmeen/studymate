import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, BookOpen } from 'lucide-react';
import { QuizQuestion } from '../types';

interface QuizInterfaceProps {
  questions: QuizQuestion[];
  onGenerateQuiz: () => void;
  isGenerating: boolean;
}

const QuizInterface: React.FC<QuizInterfaceProps> = ({
  questions,
  onGenerateQuiz,
  isGenerating
}) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResults) return;
    
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResults(false);
  };

  const calculateScore = () => {
    return selectedAnswers.reduce((score, answer, index) => {
      return score + (answer === questions[index]?.correctAnswer ? 1 : 0);
    }, 0);
  };

  if (questions.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="mb-4">
          <BookOpen className="w-16 h-16 mx-auto text-gray-300" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Ready for a Quiz?</h3>
        <p className="text-gray-600 mb-4">Generate questions from your uploaded document</p>
        <button
          onClick={onGenerateQuiz}
          disabled={isGenerating}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors duration-200"
        >
          {isGenerating ? 'Generating Quiz...' : 'Generate Quiz'}
        </button>
      </div>
    );
  }

  if (showResults) {
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);
    
    return (
      <div className="text-center py-8">
        <div className="mb-6">
          <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center text-2xl font-bold ${
            percentage >= 80 ? 'bg-emerald-100 text-emerald-600' :
            percentage >= 60 ? 'bg-yellow-100 text-yellow-600' :
            'bg-red-100 text-red-600'
          }`}>
            {percentage}%
          </div>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Quiz Complete!</h3>
        <p className="text-gray-600 mb-6">
          You scored {score} out of {questions.length} questions correctly
        </p>
        <div className="flex justify-center space-x-4">
          <button
            onClick={handleRestart}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Quiz</span>
          </button>
          <button
            onClick={onGenerateQuiz}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200"
          >
            New Quiz
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const selectedAnswer = selectedAnswers[currentQuestion];
  const hasAnswered = selectedAnswer !== undefined;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-600">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span className="text-xs text-gray-500">Page {question.pageReference}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">{question.question}</h3>
        
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                hasAnswered
                  ? index === question.correctAnswer
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                    : index === selectedAnswer && index !== question.correctAnswer
                    ? 'border-red-300 bg-red-50 text-red-800'
                    : 'border-gray-200 bg-gray-50 text-gray-600'
                  : selectedAnswer === index
                  ? 'border-indigo-300 bg-indigo-50 text-indigo-800'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {hasAnswered && (
                  <div>
                    {index === question.correctAnswer ? (
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                    ) : index === selectedAnswer && index !== question.correctAnswer ? (
                      <XCircle className="w-5 h-5 text-red-600" />
                    ) : null}
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        {hasAnswered && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Explanation:</strong> {question.explanation}
            </p>
          </div>
        )}
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleNext}
          disabled={!hasAnswered}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {currentQuestion === questions.length - 1 ? 'Show Results' : 'Next Question'}
        </button>
      </div>
    </div>
  );
};

export default QuizInterface;