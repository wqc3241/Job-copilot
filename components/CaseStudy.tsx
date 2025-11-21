import React, { useState } from 'react';
import { generateCaseStudy } from '../services/gemini';
import { BrainCircuit, RefreshCw, Lightbulb } from 'lucide-react';

interface CaseData {
    title: string;
    scenario: string;
    task: string;
}

interface CaseStudyProps {
    jdText: string;
}

const CaseStudy: React.FC<CaseStudyProps> = ({ jdText }) => {
    const [caseData, setCaseData] = useState<CaseData | null>(null);
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        setLoading(true);
        const data = await generateCaseStudy(jdText);
        setCaseData(data);
        setLoading(false);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-slate-800">Strategic Case Study Generator</h2>
                <p className="text-slate-600 mt-2">Generate a random scenario specifically tailored to this job description.</p>
                
                <button 
                    onClick={handleGenerate}
                    disabled={loading}
                    className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-all disabled:opacity-70 shadow-lg shadow-slate-200"
                >
                    {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <BrainCircuit className="w-5 h-5" />}
                    {caseData ? 'Generate New Case' : 'Generate Case Study'}
                </button>
            </div>

            {caseData && !loading && (
                <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden animate-fade-in-up">
                    <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-6 text-white">
                        <div className="flex items-center gap-3 mb-2 opacity-80">
                            <span className="text-xs font-bold tracking-wider uppercase border border-white/30 px-2 py-0.5 rounded">Scenario</span>
                        </div>
                        <h3 className="text-2xl font-bold">{caseData.title}</h3>
                    </div>
                    
                    <div className="p-8 space-y-8">
                        <div className="prose prose-slate max-w-none">
                            <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                The Situation
                            </h4>
                            <p className="text-slate-700 leading-relaxed">{caseData.scenario}</p>
                        </div>

                        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 relative overflow-hidden">
                             <Lightbulb className="absolute -right-4 -bottom-4 w-24 h-24 text-blue-200 opacity-50" />
                            <h4 className="text-lg font-bold text-blue-900 mb-3 relative z-10">Your Task</h4>
                            <p className="text-blue-800 relative z-10">{caseData.task}</p>
                        </div>

                        <div className="border-t border-slate-100 pt-6">
                            <p className="text-xs text-slate-400 italic text-center">
                                Tip: Frame your answer using a framework like <strong>CIRCLES</strong> or <strong>BUS</strong> (Business, User, Solution).
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {loading && (
                 <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 space-y-6 animate-pulse">
                    <div className="h-12 bg-slate-200 rounded-lg w-1/3 mx-auto"></div>
                    <div className="space-y-3">
                        <div className="h-4 bg-slate-100 rounded w-full"></div>
                        <div className="h-4 bg-slate-100 rounded w-full"></div>
                        <div className="h-4 bg-slate-100 rounded w-3/4"></div>
                    </div>
                    <div className="h-32 bg-slate-100 rounded-xl w-full"></div>
                 </div>
            )}
        </div>
    );
};

export default CaseStudy;