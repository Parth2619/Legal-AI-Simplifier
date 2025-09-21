import React, { useState } from 'react';
import type { AnalysisResult, KeyClause, Risk } from '../types';

interface AnalysisResultViewProps {
  result: AnalysisResult;
}

const InfoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
    </svg>
);

const WarningIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M8.257 3.099c.636-1.21 2.85-1.21 3.486 0l5.58 10.622c.636 1.21-.472 2.779-1.743 2.779H4.42c-1.27 0-2.379-1.569-1.743-2.779l5.58-10.622zM10 14a1 1 0 100-2 1 1 0 000 2zm-1-5a1 1 0 001 1h.01a1 1 0 100-2H10a1 1 0 00-1 1z" clipRule="evenodd" />
    </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);

const ClipboardIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a2.25 2.25 0 01-2.25 2.25h-1.5a2.25 2.25 0 01-2.25-2.25V4.5A2.25 2.25 0 019 2.25h1.5a2.25 2.25 0 012.25 2.25v.638m7.332 0c.055.194.084.4.084.612v0a2.25 2.25 0 01-2.25 2.25h-1.5a2.25 2.25 0 01-2.25-2.25V4.5A2.25 2.25 0 019 2.25h1.5a2.25 2.25 0 012.25 2.25v.638m0 6.382l-3-3m3 3l-3 3m-3-3l-3 3m3-3l3-3m6.334 3.414a2.25 2.25 0 01-2.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25h-1.5a2.25 2.25 0 00-2.25 2.25v1.5a2.25 2.25 0 002.25 2.25h1.5a2.25 2.25 0 002.25-2.25v-.638z" />
    </svg>
);

const ClipboardCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const Section: React.FC<React.PropsWithChildren<{ title: string, icon: React.ReactNode, onCopy: () => void }>> = ({ title, icon, onCopy, children }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopy();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center">
            {icon}
            <h3 className="text-md font-semibold text-slate-300">{title}</h3>
        </div>
        <button onClick={handleCopy} className="text-slate-500 hover:text-slate-300 transition-colors" aria-label={`Copy ${title}`}>
          {copied ? (
            <div className="flex items-center text-green-400">
              <span className="text-xs mr-1">Copied!</span>
              <ClipboardCheckIcon className="h-5 w-5" />
            </div>
          ) : (
            <ClipboardIcon className="h-5 w-5" />
          )}
        </button>
      </div>
      {children}
    </div>
  );
};

const formatClausesForCopy = (clauses: KeyClause[]): string => {
    return clauses.map(c => `Clause: ${c.clause}\nExplanation: ${c.explanation}`).join('\n\n');
};

const formatRisksForCopy = (risks: Risk[]): string => {
    return risks.map(r => `Risk: ${r.risk}\nRecommendation: ${r.recommendation}`).join('\n\n');
};

const formatStepsForCopy = (steps: string[]): string => {
    return steps.map(s => `- ${s}`).join('\n');
};

const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).catch(err => {
        console.error('Failed to copy text: ', err);
    });
};

const AnalysisResultView: React.FC<AnalysisResultViewProps> = ({ result }) => {
  return (
    <div className="space-y-6 overflow-y-auto h-full pr-3 -mr-1">
      <Section title="Executive Summary" icon={<InfoIcon className="h-5 w-5 text-blue-400 mr-2" />} onCopy={() => copyToClipboard(result.summary)}>
        <p className="text-sm text-slate-300 bg-blue-900/20 border border-blue-500/30 rounded-md p-3 leading-relaxed">{result.summary}</p>
      </Section>

      <Section title="Key Clauses & Obligations" icon={<InfoIcon className="h-5 w-5 text-indigo-400 mr-2" />} onCopy={() => copyToClipboard(formatClausesForCopy(result.keyClauses))}>
        <div className="space-y-3">
          {result.keyClauses.map((item: KeyClause, index: number) => (
            <div key={index} className="text-sm bg-gray-800/50 border border-gray-700/80 rounded-md p-3">
              <p className="font-semibold text-slate-200 mb-1">{item.clause}</p>
              <p className="text-slate-400">{item.explanation}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Potential Risks & Ambiguities" icon={<WarningIcon className="h-5 w-5 text-amber-400 mr-2" />} onCopy={() => copyToClipboard(formatRisksForCopy(result.risks))}>
        <div className="space-y-3">
          {result.risks.map((item: Risk, index: number) => (
            <div key={index} className="text-sm bg-amber-900/20 border border-amber-500/30 rounded-md p-3">
              <p className="font-semibold text-amber-300 mb-1">{item.risk}</p>
              <p className="text-amber-400"><span className="font-semibold text-amber-300">Recommendation:</span> {item.recommendation}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Actionable Next Steps" icon={<CheckIcon className="h-5 w-5 text-green-400 mr-2" />} onCopy={() => copyToClipboard(formatStepsForCopy(result.nextSteps))}>
        <ul className="space-y-2">
          {result.nextSteps.map((step: string, index: number) => (
            <li key={index} className="flex items-start text-sm text-slate-300">
               <CheckIcon className="h-5 w-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
};

export default AnalysisResultView;