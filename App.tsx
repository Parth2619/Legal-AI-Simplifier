
import React, { useState, useCallback, useEffect, useRef } from 'react';
import Header from './components/Header';
import DocumentInput from './components/DocumentInput';
import AnalysisDisplay from './components/AnalysisDisplay';
import Footer from './components/Footer';
import PreviousChatsModal from './components/PreviousChatsModal';
import { analyzeDocument } from './services/geminiService';
import type { AnalysisResult, ChatHistoryItem } from './types';

const HISTORY_STORAGE_KEY = 'legalInsightAI_history';

const App: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<ChatHistoryItem[]>([]);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Load history from localStorage on initial mount
    try {
      const storedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (e) {
      console.error("Failed to load history from localStorage", e);
      setHistory([]);
    }
  }, []);

  const handleUploadClick = useCallback(() => {
    // Reset state for a new analysis
    setAnalysis(null);
    setError(null);
    setSelectedFile(null);
    fileInputRef.current?.click();
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!selectedFile || isLoading) return;

    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      // The service now takes the file object directly and handles backend communication
      const result = await analyzeDocument(selectedFile);
      setAnalysis(result);

      // Add to history
      const newHistoryItem: ChatHistoryItem = {
        id: crypto.randomUUID(),
        fileName: selectedFile.name,
        analysis: result,
        timestamp: Date.now()
      };
      const updatedHistory = [newHistoryItem, ...history];
      setHistory(updatedHistory);
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updatedHistory));

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred during processing.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [selectedFile, isLoading, history]);

  const handleLoadChat = (item: ChatHistoryItem) => {
    setSelectedFile(null); // We don't have the file object anymore
    setAnalysis(item.analysis);
    setError(null);
    setIsHistoryModalOpen(false);
  };
  
  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem(HISTORY_STORAGE_KEY);
    setIsHistoryModalOpen(false); // Close modal after clearing
  };
  
  const showResults = isLoading || error || analysis;

  return (
    <div className="min-h-screen flex flex-col">
      <Header onUploadClick={handleUploadClick} onOpenHistory={() => setIsHistoryModalOpen(true)} />
      
      <PreviousChatsModal
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
        history={history}
        onLoadChat={handleLoadChat}
        onClearHistory={handleClearHistory}
      />

      <main className={`flex-grow container mx-auto p-4 md:p-6 lg:p-8 flex flex-col gap-8 items-center ${!showResults ? 'justify-center' : 'justify-start'}`}>
        <div className="w-full max-w-4xl">
          <DocumentInput
            selectedFile={selectedFile}
            onFileChange={setSelectedFile}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
            fileInputRef={fileInputRef}
          />
        </div>
        {showResults && (
          <div className="w-full max-w-4xl">
            <AnalysisDisplay 
              analysis={analysis}
              isLoading={isLoading}
              error={error}
            />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
