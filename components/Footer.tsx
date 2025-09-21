import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full mt-12 mb-8">
      <div className="container mx-auto max-w-4xl px-4 md:px-0">
        <div className="border-t border-gray-800/50 pt-8">
          <h2 className="text-xl font-bold text-center text-slate-200 mb-4">
            What is Legal Insight <span className="text-blue-500">AI</span>?
          </h2>
          <p className="text-center text-slate-400 max-w-3xl mx-auto">
            Legal Insight AI is a cutting-edge tool designed to demystify complex legal documents. Using the power of Google's advanced Gemini model, it transforms dense, jargon-filled text into clear summaries, identifies potential risks, and provides actionable next steps. Our goal is to empower professionals to make faster, more informed decisions with confidence.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-8 text-center">
            <div>
              <h3 className="font-semibold text-slate-300 mb-2">Save Time & Effort</h3>
              <p className="text-sm text-slate-500">Instantly distill hours of legal review into minutes of clear, concise insights, freeing you up to focus on strategic tasks.</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-300 mb-2">Mitigate Risks</h3>
              <p className="text-sm text-slate-500">Proactively identify potentially harmful clauses, ambiguities, and one-sided terms before they become costly problems.</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-300 mb-2">Empower Decisions</h3>
              <p className="text-sm text-slate-500">Gain the confidence to negotiate better terms and move forward with important deals, backed by AI-driven clarity.</p>
            </div>
          </div>
          
          <div className="mt-10 text-center text-xs text-slate-600 p-4 border border-slate-800 rounded-lg bg-slate-900/20">
            <p className="font-semibold">Disclaimer</p>
            <p>Legal Insight AI provides an AI-generated analysis and is not a substitute for professional legal advice. The information provided should be used for informational purposes only. Always consult with a qualified attorney for critical legal matters.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;