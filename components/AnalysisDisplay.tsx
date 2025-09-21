import React from 'react';
import type { AnalysisResult } from '../types';
import AnalysisResultView from './AnalysisResultView';
import LoadingSpinner from './LoadingSpinner';

interface AnalysisDisplayProps {
  analysis: AnalysisResult | null;
  isLoading: boolean;
  error: string | null;
}

const FeatureIcon: React.FC = () => (
    <svg className="h-6 w-6 text-blue-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const EmptyState: React.FC = () => (
    <div className="flex flex-col items-center justify-center text-center p-4 h-full">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-slate-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.375 3.375 0 0014 18.443V21a1.5 1.5 0 01-3 0v-2.557a3.375 3.375 0 00-.41-1.646l-.548-.547z" />
        </svg>
        <h3 className="text-xl font-semibold text-slate-200">Unlock Clarity in Your Legal Documents</h3>
        <p className="text-slate-400 mt-2 max-w-lg">
            Legal Insight AI transforms dense legal text into simple, actionable intelligence. Upload your document to see the power of AI analysis in action.
        </p>

        <div className="mt-8 text-left space-y-4 max-w-md w-full">
            <div className="flex items-start">
                <FeatureIcon />
                <div>
                    <h4 className="font-semibold text-slate-300">AI-Powered Summaries</h4>
                    <p className="text-sm text-slate-500">Get the gist of complex contracts in seconds, not hours.</p>
                </div>
            </div>
            <div className="flex items-start">
                <FeatureIcon />
                <div>
                    <h4 className="font-semibold text-slate-300">Risk Identification</h4>
                    <p className="text-sm text-slate-500">Automatically flag potential risks and unfavorable terms.</p>
                </div>
            </div>
            <div className="flex items-start">
                <FeatureIcon />
                <div>
                    <h4 className="font-semibold text-slate-300">Actionable Next Steps</h4>
                    <p className="text-sm text-slate-500">Receive clear, practical recommendations on what to do next.</p>
                </div>
            </div>
        </div>
    </div>
);

const ErrorState: React.FC<{ message: string }> = ({ message }) => (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-red-900/20 border border-red-500/30 rounded-xl h-full">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="text-lg font-semibold text-red-300">Analysis Failed</h3>
        <p className="text-sm text-red-400 mt-1 max-w-sm">{message}</p>
    </div>
);

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysis, isLoading, error }) => {
  return (
    <div className="bg-[#1e1f20] p-6 rounded-xl border border-gray-800/50 shadow-lg">
      <div className="h-full">
          {isLoading && <LoadingSpinner />}
          {error && !isLoading && <ErrorState message={error} />}
          {analysis && !isLoading && !error && <AnalysisResultView result={analysis} />}
          {!isLoading && !error && !analysis && <EmptyState />}
      </div>
    </div>
  );
};

export default AnalysisDisplay;