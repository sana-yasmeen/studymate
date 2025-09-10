import { useState, useCallback } from 'react';
import { PDFDocument, ChatMessage, QuizQuestion } from '../types';

export const useStudyMate = () => {
  const [documents, setDocuments] = useState<PDFDocument[]>([]);
  const [selectedDocument, setSelectedDocument] = useState<PDFDocument | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [learningMode, setLearningMode] = useState('detailed');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);

  const handleUpload = useCallback((document: PDFDocument) => {
    setDocuments(prev => [...prev, document]);
    if (!selectedDocument) {
      setSelectedDocument(document);
    }
  }, [selectedDocument]);

  const handleDeleteDocument = useCallback((documentId: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== documentId));
    if (selectedDocument?.id === documentId) {
      setSelectedDocument(null);
      setMessages([]);
    }
  }, [selectedDocument]);

  const handleSelectDocument = useCallback((document: PDFDocument) => {
    if (selectedDocument?.id !== document.id) {
      setSelectedDocument(document);
      setMessages([]);
      setQuizQuestions([]);
    }
  }, [selectedDocument]);

  const generateAIResponse = (userMessage: string, document: PDFDocument, mode: string, language: string): { content: string; pageReferences: number[]; answerType: string } => {
    const pageRefs = [Math.floor(Math.random() * document.pageCount) + 1, Math.floor(Math.random() * document.pageCount) + 1];
    
    let content = '';
    let answerType = mode;

    switch (mode) {
      case 'quick':
        content = `**Quick Summary** (${document.name}):\n\n• Key Point 1: ${userMessage} is fundamentally about...\n• Key Point 2: The main concept involves...\n• Key Point 3: Important applications include...\n\n**Quick Takeaway:** This concept is essential for understanding the broader topic discussed in your document.`;
        break;
      
      case 'exam':
        content = `**5-Mark Answer Format:**\n\n**Definition:** ${userMessage} refers to...\n\n**Key Points:**\n1. First important aspect with explanation\n2. Second critical element and its significance\n3. Third major component and applications\n\n**Example:** As mentioned in your document...\n\n**Conclusion:** Therefore, ${userMessage} plays a crucial role in...`;
        break;
      
      case 'detailed':
        content = `**Comprehensive Analysis** from "${document.name}":\n\n**Background Context:**\nBased on the document content, ${userMessage} is a complex topic that requires understanding multiple interconnected concepts...\n\n**Detailed Explanation:**\nThe document provides extensive coverage of this topic, including theoretical foundations, practical applications, and real-world examples...\n\n**Supporting Evidence:**\nMultiple sections in your PDF support this understanding with data, case studies, and expert opinions...\n\n**Implications:**\nThis knowledge connects to broader themes in your study material and has significant applications in...`;
        break;
      
      default:
        content = `Based on "${document.name}", here's what I found about ${userMessage}...`;
    }

    // Add multilingual support
    if (language !== 'en') {
      const languageNote = language === 'hi' ? '\n\n**हिंदी में सरल व्याख्या:** यह विषय मुख्यतः...' :
                           language === 'te' ? '\n\n**తెలుగులో సరళ వివరణ:** ఈ విషయం ప్రధానంగా...' :
                           language === 'ta' ? '\n\n**தமிழில் எளிய விளக்கம்:** இந்த விषயம் முக்கியமாக...' :
                           '\n\n**Local Language Summary:** Key concepts explained in simple terms...';
      content += languageNote;
    }

    return { content, pageReferences: pageRefs, answerType };
  };

  const handleSendMessage = useCallback((content: string) => {
    if (!selectedDocument) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date(),
      documentId: selectedDocument.id,
      answerType: learningMode as any
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponseData = generateAIResponse(content, selectedDocument, learningMode, selectedLanguage);
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: aiResponseData.content,
        timestamp: new Date(),
        documentId: selectedDocument.id,
        pageReferences: aiResponseData.pageReferences,
        answerType: aiResponseData.answerType as any
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500 + Math.random() * 2000); // Simulate thinking time
  }, [selectedDocument, learningMode, selectedLanguage]);

  const generateQuiz = useCallback(() => {
    if (!selectedDocument) return;
    
    setIsGeneratingQuiz(true);
    
    // Simulate quiz generation
    setTimeout(() => {
      const mockQuestions: QuizQuestion[] = [
        {
          id: '1',
          question: `Based on the content in "${selectedDocument.name}", which of the following best describes the main concept?`,
          options: [
            'A comprehensive framework for understanding complex systems',
            'A simple methodology for basic analysis',
            'An outdated approach to problem-solving',
            'A theoretical model with no practical applications'
          ],
          correctAnswer: 0,
          explanation: 'According to the document, this represents a comprehensive framework that integrates multiple aspects of the subject matter.',
          pageReference: Math.floor(Math.random() * selectedDocument.pageCount) + 1
        },
        {
          id: '2',
          question: 'What is the primary advantage of the approach discussed in your document?',
          options: [
            'It is the cheapest option available',
            'It provides systematic and reliable results',
            'It requires minimal effort to implement',
            'It works only in specific conditions'
          ],
          correctAnswer: 1,
          explanation: 'The document emphasizes that this approach provides systematic and reliable results across various scenarios.',
          pageReference: Math.floor(Math.random() * selectedDocument.pageCount) + 1
        },
        {
          id: '3',
          question: 'According to your PDF, what should be considered when implementing this concept?',
          options: [
            'Only the immediate benefits',
            'The cost factor alone',
            'Multiple factors including context and constraints',
            'Personal preferences of the implementer'
          ],
          correctAnswer: 2,
          explanation: 'The document clearly states that successful implementation requires considering multiple factors including context, constraints, and environmental conditions.',
          pageReference: Math.floor(Math.random() * selectedDocument.pageCount) + 1
        }
      ];
      
      setQuizQuestions(mockQuestions);
      setIsGeneratingQuiz(false);
    }, 2000);
  }, [selectedDocument]);

  return {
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
  };
};