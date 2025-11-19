import React, { useState, useCallback } from 'react';
import { Tone, GeneratorOptions, GeneratedResult } from './types';
import { generateYouTubeMetadata } from './services/geminiService';
import { ResultsDisplay } from './components/ResultsDisplay';
import { YoutubeIcon, SparklesIcon, RefreshIcon, AlertCircleIcon } from './components/Icons';

const App: React.FC = () => {
  const [script, setScript] = useState('');
  const [tone, setTone] = useState<Tone>(Tone.Exciting);
  const [keywords, setKeywords] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!script.trim()) {
      setError("Please enter a video script or summary first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null); // Clear previous result to show loading state clearly

    try {
      const options: GeneratorOptions = {
        script,
        tone,
        keywords: keywords.trim() || undefined,
      };

      const generatedData = await generateYouTubeMetadata(options);
      setResult(generatedData);
    } catch (err) {
      console.error(err);
      setError("Failed to generate content. Please check your API key and try again.");
    } finally {
      setIsLoading(false);
    }
  }, [script, tone, keywords]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pb-20">
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-red-600 text-white p-1.5 rounded-lg">
              <YoutubeIcon className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">
              Never <span className="text-red-600">AI</span>
            </h1>
          </div>
          <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
            Documentation
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Video Script / Summary
              </label>
              <textarea
                value={script}
                onChange={(e) => setScript(e.target.value)}
                placeholder="Paste your video script or a detailed summary here..."
                className="w-full h-64 p-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all resize-none placeholder-gray-400"
              />
              <p className="text-xs text-gray-500 mt-2 text-right">
                {script.length} characters
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tone & Style
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value as Tone)}
                  className="w-full p-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white"
                >
                  {Object.values(Tone).map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Focus Keywords (Optional)
                </label>
                <input
                  type="text"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  placeholder="e.g., productivity, coding, vlog"
                  className="w-full p-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
              </div>

              <button
                onClick={handleGenerate}
                disabled={isLoading || !script.trim()}
                className={`w-full py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-semibold text-white shadow-md transition-all transform active:scale-[0.98] ${
                  isLoading || !script.trim()
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-red-600 hover:bg-red-700 hover:shadow-lg'
                }`}
              >
                {isLoading ? (
                  <>
                    <RefreshIcon className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <SparklesIcon className="w-5 h-5" />
                    Generate Metadata
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-8">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-start gap-3 animate-fade-in">
                <AlertCircleIcon className="w-5 h-5 text-red-600 mt-0.5" />
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            {!result && !isLoading && !error && (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50/50">
                <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                   <SparklesIcon className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Ready to Create?</h3>
                <p className="text-gray-500 max-w-md mt-2">
                  Paste your script on the left and hit generate to get viral titles, optimized descriptions, and tags instantly.
                </p>
              </div>
            )}

            {isLoading && (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-8">
                 <div className="relative w-16 h-16 mb-6">
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-red-100 rounded-full"></div>
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-red-600 rounded-full border-t-transparent animate-spin"></div>
                 </div>
                 <h3 className="text-lg font-semibold text-gray-900 animate-pulse">Analyzing your script...</h3>
                 <p className="text-gray-500 mt-2 text-sm">Identifying viral hooks and SEO keywords</p>
              </div>
            )}

            {result && !isLoading && (
              <ResultsDisplay result={result} />
            )}
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;