import React from 'react';
import { useState } from 'react';
import Header from './components/Header';
import PDFUploader from './components/PDFUploader';
import DocumentList from './components/DocumentList';
import ChatInterface from './components/ChatInterface';
import LearningModeSelector from './components/LearningModeSelector';
import LanguageSelector from './components/LanguageSelector';
import QuizInterface from './components/QuizInterface';
import { useStudyMate } from './hooks/useStudyMate';

function App() {
  const [activeTab, setActiveTab] = useState<'chat' | 'quiz'>('chat');
  
  const {
    documents,
    selectedDocument,
    messages,
    isTyping,
    isProcessing,
    learningMode,
    selectedLanguage,
    quizQuestions,
    isGeneratingQuiz,
    handleUpload,
    handleDeleteDocument,
    handleSelectDocument,
    handleSendMessage,
    setLearningMode,
    setSelectedLanguage,
    generateQuiz
  } = useStudyMate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Upload & Documents */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload Document</h2>
              <PDFUploader 
                onUpload={handleUpload} 
                isProcessing={isProcessing}
              />
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <DocumentList
                documents={documents}
                selectedDocument={selectedDocument}
                onSelectDocument={handleSelectDocument}
                onDeleteDocument={handleDeleteDocument}
              />
            </div>
            
            {selectedDocument && (
              <>
                <LearningModeSelector
                  selectedMode={learningMode}
                  onModeChange={setLearningMode}
                />
                <LanguageSelector
                  selectedLanguage={selectedLanguage}
                  onLanguageChange={setSelectedLanguage}
                />
              </>
            )}
          </div>

          {/* Right Side - Chat Interface */}
          <div className="lg:col-span-2">
            {selectedDocument && (
              <div className="mb-4">
                <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                  <button
                    onClick={() => setActiveTab('chat')}
                    className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200 ${
                      activeTab === 'chat'
                        ? 'bg-white text-indigo-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    💬 Chat & Learn
                  </button>
                  <button
                    onClick={() => setActiveTab('quiz')}
                    className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200 ${
                      activeTab === 'quiz'
                        ? 'bg-white text-indigo-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    🧠 Quiz Mode
                  </button>
                </div>
              </div>
            )}
            
            {activeTab === 'chat' ? (
              <ChatInterface
                selectedDocument={selectedDocument}
                messages={messages}
                onSendMessage={handleSendMessage}
                isTyping={isTyping}
              />
            ) : (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <QuizInterface
                  questions={quizQuestions}
                  onGenerateQuiz={generateQuiz}
                  isGenerating={isGeneratingQuiz}
                />
              </div>
            )}
          </div>
        </div>

        {/* Stats Footer */}
        {documents.length > 0 && (
          <div className="mt-8 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-indigo-600">{documents.length}</div>
                <div className="text-sm text-gray-600">Documents Uploaded</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-600">{messages.length}</div>
                <div className="text-sm text-gray-600">Questions Asked</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">
                  {documents.reduce((sum, doc) => sum + doc.pageCount, 0)}
                </div>
                <div className="text-sm text-gray-600">Total Pages</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">{quizQuestions.length}</div>
                <div className="text-sm text-gray-600">Quiz Questions</div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;