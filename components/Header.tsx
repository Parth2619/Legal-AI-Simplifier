import React from 'react';

const ScaleIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 16.5l4-4-4-4" />
    <path d="M8 7.5l-4 4 4 4" />
    <path d="M20 12.5H4" />
    <path d="M12 3.5v17" />
    <path d="M12 3.5a2.5 2.5 0 0 1-5 0" />
    <path d="M12 3.5a2.5 2.5 0 0 0 5 0" />
  </svg>
);

const ShareIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.186 2.25 2.25 0 00-3.933 2.186z" />
    </svg>
);

interface HeaderProps {
  onUploadClick: () => void;
  onOpenHistory: () => void;
}

const navLinks = ['Previous Chats', 'Upload New Document'];

const Header: React.FC<HeaderProps> = ({ onUploadClick, onOpenHistory }) => {
  // Check for Web Share API support
  const canShare = typeof navigator !== 'undefined' && !!navigator.share;

  const handleShare = async () => {
    const shareData = {
      title: 'Legal Insight AI',
      text: 'Check out this AI-powered legal document analysis tool! It transforms complex documents into clear, actionable insights using Google Gemini.',
      url: window.location.href,
    };
    try {
      await navigator.share(shareData);
    } catch (err) {
      // This can happen if the user cancels the share dialog, so we can safely ignore it.
      console.log('Share cancelled or failed', err);
    }
  };

  const handleNavClick = (e: React.MouseEvent, link: string) => {
    e.preventDefault();
    if (link === 'Upload New Document') {
      onUploadClick();
    } else if (link === 'Previous Chats') {
      onOpenHistory();
    }
  };

  return (
    <header className="bg-transparent/50 backdrop-blur-md border-b border-gray-800/50 sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-6 py-2 flex items-center justify-between">
        {/* Left side: Logo and Title */}
        <div className="flex items-center gap-3">
          <ScaleIcon />
          <h1 className="text-xl md:text-2xl font-bold text-slate-200 tracking-tight">
            Legal Insight <span className="text-blue-500">AI</span>
          </h1>
        </div>

        {/* Right side: Nav and Button */}
        <div className="hidden md:flex items-center gap-4">
            <nav className="flex items-center gap-2">
            {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  onClick={(e) => handleNavClick(e, link)}
                  className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-white/10"
                  aria-label={link}
                >
                  {link}
                </a>
            ))}
            </nav>
            {canShare && (
              <button
                onClick={handleShare}
                className="flex items-center justify-center px-4 py-2 bg-gray-800 hover:bg-gray-700 text-sm font-medium rounded-lg text-slate-200 transition-all duration-300 hover:shadow-lg hover:shadow-white/10"
                aria-label="Share this page"
              >
                  <ShareIcon />
                  <span>Share</span>
              </button>
            )}
        </div>
      </div>
    </header>
  );
};

export default Header;