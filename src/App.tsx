import React, { useState } from 'react';
import './index.css';
import { analyzeScamText } from './services/scamAnalysis';
import { ScamAnalysis } from './types/scam';

function App() {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<ScamAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-red-500';
    if (score >= 40) return 'text-yellow-500';
    return 'text-green-500';
  };

  const handleSubmit = async () => {
    if (!inputText.trim()) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const data = await analyzeScamText(inputText);
      setResult(data);
    } catch (err) {
      setError('Failed to analyze the text. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-[10px] opacity-50">
          <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 -right-4 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent animate-gradient">
            Scam Detection Tool
          </h1>
          <p className="text-gray-400 text-lg">Advanced AI-Powered Security Analysis</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Input Container */}
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 shadow-2xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse"></div>
              <h2 className="text-xl font-semibold text-cyan-400">Input Text</h2>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Enter suspicious text to analyze..."
              className="w-full h-64 bg-gray-900/50 text-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300"
            />
            <button
              onClick={handleSubmit}
              disabled={isLoading || !inputText.trim()}
              className="mt-4 w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white font-semibold py-3 px-6 rounded-lg hover:from-cyan-600 hover:via-blue-600 hover:to-purple-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
            >
              <span className="relative z-10">{isLoading ? 'Analyzing...' : 'Analyze Text'}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Output Container */}
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 shadow-2xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              <h2 className="text-xl font-semibold text-cyan-400">Analysis Results</h2>
            </div>
            {error ? (
              <div className="text-red-500 p-4 bg-red-900/20 rounded-lg border border-red-500/20">
                {error}
              </div>
            ) : result ? (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="relative inline-block">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-lg opacity-20"></div>
                    <div className="relative text-7xl font-bold mb-2" style={{ color: getScoreColor(result.score) }}>
                      {result.score}%
                    </div>
                  </div>
                  <div className="text-gray-400 text-lg font-medium">
                    {result.score >= 70 ? 'High Risk' : result.score >= 40 ? 'Medium Risk' : 'Low Risk'}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-cyan-400 flex items-center">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full mr-2 animate-pulse"></span>
                    Detected Issues
                  </h3>
                  <ul className="space-y-3">
                    {result.reasons.map((reason, index) => (
                      <li key={index} className="flex items-center text-gray-300 bg-gray-900/50 p-3 rounded-lg border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">
                        <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></span>
                        {reason}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="text-gray-500 text-center py-8 bg-gray-900/50 rounded-lg border border-gray-700/50">
                Enter text on the left to see analysis results
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
