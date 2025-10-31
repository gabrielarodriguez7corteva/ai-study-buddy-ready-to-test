// pages/index.js

import { useState } from 'react';
import {
  summarizeText,
  generateQuiz,
  proofreadText,
  translateText
} from '../utils/chromeAI';

// A simple SVG spinner component
const Spinner = () => (
  <svg 
    className="animate-spin text-indigo-500" // Kept animate-spin and color
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24"
    // ADDED INLINE STYLES for width, height, and margin
    style={{ 
      width: '1.25rem', 
      height: '1.25rem',
      marginRight: '0.75rem', // Replaces mr-3
      marginLeft: '-0.25rem' // Replaces -ml-1
    }}
  >
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

export default function Home() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [progress, setProgress] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');

  const runAIAction = async (aiFunction, message, ...args) => {
    setIsLoading(true);
    setLoadingMessage(message);
    setProgress(0);
    setOutput('');

    try {
      const result = await aiFunction(input, ...args, setProgress);
      setOutput(result);
    } catch (error) {
      setOutput(`An error occurred: ${error.message}`);
    } finally {
      setIsLoading(false);
      setProgress(null);
      setLoadingMessage('');
    }
  };

  const handleSummarize = () => runAIAction(summarizeText, 'Summarizing...');
  const handleQuiz = () => runAIAction(generateQuiz, 'Generating Quiz...');
  const handleProofread = () => runAIAction(proofreadText, 'Proofreading...');
  const handleTranslate = () => runAIAction(translateText, 'Translating...', 'en', 'es');

  return (
    // Main background for the entire page with dark mode support
    <main className="bg-slate-100 dark:bg-slate-900 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 sm:p-8">
        
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">
          AI Study Buddy
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Paste your study material below to get started.
        </p>

        <textarea
          className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          rows="8"
          placeholder="e.g., The Mitochondrion is the powerhouse of the cell..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isLoading}
        />

        <div className="flex flex-wrap gap-3 my-6">
          <button onClick={handleSummarize} disabled={isLoading} className="flex-grow sm:flex-grow-0 px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-800 transition-colors disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed">Summarize</button>
          <button onClick={handleQuiz} disabled={isLoading} className="flex-grow sm:flex-grow-0 px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-800 transition-colors disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed">Generate Quiz</button>
          <button onClick={handleProofread} disabled={isLoading} className="flex-grow sm:flex-grow-0 px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-800 transition-colors disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed">Proofread</button>
          <button onClick={handleTranslate} disabled={isLoading} className="flex-grow sm:flex-grow-0 px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-800 transition-colors disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed">Translate</button>
        </div>

        {isLoading && (
          <div className="mb-4 space-y-2">
            <div className="flex items-center text-slate-600 dark:text-slate-400">
              <Spinner />
              <span>{progress > 0 && progress < 100 ? `Downloading Model...` : loadingMessage}</span>
            </div>
            {progress !== null && (
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                <div className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
              </div>
            )}
          </div>
        )}

        {output && !isLoading && (
          <div>
            <h2 className="text-xl font-semibold text-slate-800 dark:text-white mb-3">Result</h2>
            {/* We changed the <pre> to a <div> for better text rendering */}
            <div className="bg-slate-100 dark:bg-slate-700/50 p-4 rounded-lg text-slate-800 dark:text-slate-200 whitespace-pre-wrap break-words">
              {output}
            </div>
          </div>
        )}

      </div>
    </main>
  );
}