import React, { useState, RefObject } from 'react';

interface DocumentInputProps {
  selectedFile: File | null;
  onFileChange: (file: File | null) => void;
  onAnalyze: () => void;
  isLoading: boolean;
  fileInputRef: RefObject<HTMLInputElement>;
}

const UploadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-500 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 7.5h-.75A2.25 2.25 0 004.5 9.75v7.5a2.25 2.25 0 002.25 2.25h7.5a2.25 2.25 0 002.25-2.25v-7.5a2.25 2.25 0 00-2.25-2.25h-.75m0-3l-3-3m0 0l-3 3m3-3v11.25" />
    </svg>
);

const FileIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
    </svg>
);

const CloseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const DocumentInput: React.FC<DocumentInputProps> = ({ selectedFile, onFileChange, onAnalyze, isLoading, fileInputRef }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = (files: FileList | null) => {
    if (files && files.length > 0) {
      const file = files[0];
      const allowedExtensions = ['txt', 'md', 'pdf', 'docx'];
      const fileExtension = file.name.split('.').pop()?.toLowerCase();

      if (fileExtension && allowedExtensions.includes(fileExtension)) {
        onFileChange(file);
      } else {
        alert("Unsupported file type. Please upload a .txt, .md, .pdf, or .docx file.");
        onFileChange(null);
      }
    }
  };

  const onDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLoading) setIsDragging(true);
  };
  const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation(); // Necessary to allow drop
  };
  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (!isLoading) handleFileSelect(e.dataTransfer.files);
  };

  const handleRemoveFile = () => {
    onFileChange(null);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  const canAnalyze = selectedFile && !isLoading;

  return (
    <div className="bg-[#1e1f20] p-6 rounded-xl border border-gray-800/50 shadow-lg flex flex-col">
      <h2 className="text-lg font-semibold text-slate-200 mb-1">Upload Document</h2>
      <p className="text-sm text-slate-400 mb-4">Upload a text, PDF, or Word (.docx) document for analysis.</p>

      <div className="flex-grow flex flex-col min-h-[250px]">
        {!selectedFile ? (
          <div
            onDragEnter={onDragEnter}
            onDragLeave={onDragLeave}
            onDragOver={onDragOver}
            onDrop={onDrop}
            className={`relative flex-grow flex flex-col items-center justify-center border-2 border-dashed rounded-md transition-colors duration-200 ${isDragging ? 'border-blue-500 bg-blue-900/10' : 'border-gray-700'}`}
          >
            <UploadIcon />
            <p className="text-slate-400">Drag & drop your file here</p>
            <p className="text-sm text-slate-500">or</p>
            <label htmlFor="file-upload" className={`mt-2 px-4 py-2 text-sm font-medium rounded-lg text-slate-200 transition-colors duration-200 ${isLoading ? 'cursor-not-allowed bg-gray-800' : 'cursor-pointer bg-gray-700 hover:bg-gray-600'}`}>
                Browse file
            </label>
            <input
              id="file-upload"
              ref={fileInputRef}
              name="file-upload"
              type="file"
              className="sr-only"
              accept=".txt,.md,.pdf,.docx,text/plain,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={(e) => handleFileSelect(e.target.files)}
              disabled={isLoading}
            />
          </div>
        ) : (
          <div className="flex-grow flex items-center justify-center">
            <div className="bg-[#131314] border border-gray-700 rounded-lg p-4 w-full flex items-center gap-4">
              <FileIcon />
              <div className="flex-grow min-w-0">
                <p className="text-sm font-medium text-slate-200 truncate">{selectedFile.name}</p>
                <p className="text-xs text-slate-400">{formatFileSize(selectedFile.size)}</p>
              </div>
              <button
                onClick={handleRemoveFile}
                className="p-1.5 rounded-full text-slate-400 hover:bg-gray-700 hover:text-slate-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Remove file"
                disabled={isLoading}
              >
                <CloseIcon />
              </button>
            </div>
          </div>
        )}
      </div>
      
      <button
        onClick={onAnalyze}
        disabled={!canAnalyze}
        className="mt-4 w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 transition-all duration-200"
      >
        {isLoading ? (
          <>
             <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
             </svg>
            Analyzing...
          </>
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586zM12 6a2 2 0 100 4 2 2 0 000-4z" />
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.646 5.646a.5.5 0 01.708 0L10 10.293l4.646-4.647a.5.5 0 01.708.708L10.707 11l4.647 4.646a.5.5 0 01-.708.708L10 11.707l-4.646 4.647a.5.5 0 01-.708-.708L9.293 11 4.646 6.354a.5.5 0 010-.708z" clipRule="evenodd" />
            </svg>
            Analyze Document
          </>
        )}
      </button>
    </div>
  );
};

export default DocumentInput;