import React, { useState, useEffect } from 'react';
import { analyzeTemplate } from './utils/seoAnalyzer';
import { AnalysisResult, SAMPLE_TEMPLATE } from './types';
import { AnalyzerResults } from './components/AnalyzerResults';
import { RichEditor } from './components/RichEditor';
import { FileText, Wand2, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const fillSample = () => {
    setInput(SAMPLE_TEMPLATE);
  };

  // Auto-analyze when input changes (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (input && input.length >= 20) {
        const res = analyzeTemplate(input);
        setResult(res);
      } else if (!input || input.length === 0) {
        setResult(null);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [input]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col h-screen overflow-hidden">
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 py-3 px-6 md:px-8 shrink-0 z-20 shadow-sm">
         <div className="max-w-[1920px] mx-auto flex justify-between items-center w-full">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#074f97] rounded-lg flex items-center justify-center text-white">
                    <FileText className="w-6 h-6" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-none">
                    SEO Template Analyzer
                    </h1>
                </div>
            </div>
            
       
         </div>
      </header>

      {/* Main Content - Full Width 50/50 Split */}
      <main className="flex-1 w-full max-w-[1920px] mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0">
        
        {/* Left Column: Rich Editor */}
        <div className="flex flex-col gap-2 h-full min-h-0">
          <div className="bg-white h-full shadow-sm rounded-lg overflow-hidden border border-gray-200 flex flex-col">
             <RichEditor value={input} onChange={setInput} />
          </div>
          <p className="text-sm text-gray-500 italic px-1 shrink-0">
            Tip: Use the toolbar to set <b>Heading 1</b> for your main title to ensure detection.
          </p>
        </div>

        {/* Right Column: Results */}
        <div className="h-full overflow-y-auto pr-2 min-h-0">
          {result ? (
            <AnalyzerResults result={result} />
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center h-full flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                 <RefreshCw className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-700">Ready to Analyze</h3>
              <p className="text-gray-500 mt-2">
                Start typing... results will appear automatically.
              </p>
            </div>
          )}
        </div>

      </main>
    </div>
  );
};

export default App;