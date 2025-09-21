import React from 'react';
import type { ChatHistoryItem } from '../types';

interface PreviousChatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: ChatHistoryItem[];
  onLoadChat: (item: ChatHistoryItem) => void;
  onClearHistory: () => void;
}

const FileIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
    </svg>
);

const TrashIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

const CloseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const formatRelativeTime = (timestamp: number): string => {
    const now = new Date();
    const past = new Date(timestamp);
    const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

    const minutes = Math.floor(diffInSeconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
};


const PreviousChatsModal: React.FC<PreviousChatsModalProps> = ({ isOpen, onClose, history, onLoadChat, onClearHistory }) => {
  if (!isOpen) return null;

  return (
    <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 flex items-center justify-center p-4"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
    >
      <div
        className="bg-[#1e1f20] border border-gray-800/50 rounded-xl shadow-2xl w-full max-w-lg flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800/50 flex-shrink-0">
          <h2 className="text-lg font-semibold text-slate-200">Previous Analyses</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:bg-gray-700 hover:text-slate-200 transition-colors"
            aria-label="Close modal"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 flex-grow overflow-y-auto">
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 py-12">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <h3 className="text-lg font-medium text-slate-400">No History Yet</h3>
              <p className="text-sm">Your past document analyses will appear here.</p>
            </div>
          ) : (
            <ul className="space-y-2">
              {history.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onLoadChat(item)}
                    className="w-full text-left flex items-center gap-3 p-3 rounded-lg bg-gray-800/40 hover:bg-gray-700/60 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-200"
                  >
                    <FileIcon />
                    <div className="flex-grow min-w-0">
                      <p className="font-medium text-slate-200 truncate">{item.fileName}</p>
                      <p className="text-xs text-slate-400">{formatRelativeTime(item.timestamp)}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {history.length > 0 && (
          <div className="p-4 border-t border-gray-800/50 flex-shrink-0">
            <button
              onClick={onClearHistory}
              className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-red-400 bg-red-900/20 hover:bg-red-900/40 border border-red-500/30 rounded-lg transition-colors"
            >
              <TrashIcon />
              Clear History
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PreviousChatsModal;
