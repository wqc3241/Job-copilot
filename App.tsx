import React, { useState } from 'react';
import Navigation from './components/Navigation';
import JDSummary from './components/JDSummary';
import KnowledgeBase from './components/KnowledgeBase';
import InterviewPrep from './components/InterviewPrep';
import CaseStudy from './components/CaseStudy';
import { ViewState, JobAnalysis } from './types';
import { analyzeJobDescription } from './services/gemini';
import { Sparkles, Briefcase, Search } from 'lucide-react';
import { PLACEHOLDER_JD } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.INPUT);
  const [jdText, setJdText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<JobAnalysis | null>(null);

  const handleAnalyze = async () => {
    if (!jdText.trim()) return;
    
    setIsAnalyzing(true);
    const result = await analyzeJobDescription(jdText);
    if (result) {
      setAnalysis(result);
      setCurrentView(ViewState.DASHBOARD);
    } else {
        // Handle error nicely (in a real app, use a toast)
        alert("Failed to analyze Job Description. Please try again.");
    }
    setIsAnalyzing(false);
  };

  const handleReset = () => {
    setAnalysis(null);
    setCurrentView(ViewState.INPUT);
    setJdText('');
  };

  const renderView = () => {
    if (currentView === ViewState.INPUT) {
        return (
            <div className="max-w-3xl mx-auto mt-12 animate-fade-in">
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg mb-6 text-white">
                        <Sparkles className="w-8 h-8" />
                    </div>
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">Ace Your Next Interview</h1>
                    <p className="text-lg text-slate-600">Paste any job description below. Our AI will build a custom study plan, mock interview, and strategic case study just for you.</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-200">
                    <div className="relative">
                         <div className="absolute top-3 left-3 text-slate-400 pointer-events-none">
                            <Briefcase className="w-5 h-5" />
                         </div>
                        <textarea
                            className="w-full h-64 pl-10 p-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm leading-relaxed"
                            placeholder={PLACEHOLDER_JD}
                            value={jdText}
                            onChange={(e) => setJdText(e.target.value)}
                        />
                    </div>
                    <div className="mt-4 flex justify-end">
                        <button
                            onClick={handleAnalyze}
                            disabled={isAnalyzing || !jdText.trim()}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-blue-200 disabled:bg-slate-300 disabled:shadow-none disabled:cursor-not-allowed"
                        >
                            {isAnalyzing ? (
                                <>Analyzing Role...</>
                            ) : (
                                <>
                                    <Search className="w-4 h-4" />
                                    Generate Prep Plan
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (!analysis) return null;

    switch (currentView) {
      case ViewState.DASHBOARD:
        return <JDSummary analysis={analysis} />;
      case ViewState.KNOWLEDGE_BASE:
        return <KnowledgeBase topics={analysis.knowledgeTopics} jdText={jdText} />;
      case ViewState.INTERVIEW_PREP:
        return <InterviewPrep jdText={jdText} />;
      case ViewState.CASE_STUDY:
        return <CaseStudy jdText={jdText} />;
      default:
        return <JDSummary analysis={analysis} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navigation currentView={currentView} setView={setCurrentView} onReset={handleReset} />
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderView()}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <p className="text-center text-slate-400 text-sm">
                &copy; {new Date().getFullYear()} AI Job Copilot. Powered by Google Gemini.
            </p>
        </div>
      </footer>
      <style>{`
        @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fade-in 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;