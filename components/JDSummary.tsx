import React from 'react';
import { JobAnalysis } from '../types';
import { Compass, ShieldAlert, Rocket, Users, Code, BarChart, CheckCircle2, Briefcase } from 'lucide-react';

interface JDSummaryProps {
  analysis: JobAnalysis;
}

const JDSummary: React.FC<JDSummaryProps> = ({ analysis }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass': return <Compass className="w-6 h-6 text-blue-600" />;
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6 text-red-600" />;
      case 'Rocket': return <Rocket className="w-6 h-6 text-indigo-600" />;
      case 'Users': return <Users className="w-6 h-6 text-emerald-600" />;
      case 'Code': return <Code className="w-6 h-6 text-purple-600" />;
      case 'BarChart': return <BarChart className="w-6 h-6 text-orange-600" />;
      default: return <Briefcase className="w-6 h-6 text-slate-600" />;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">{analysis.roleTitle}</h2>
        <div className="h-1 w-20 bg-blue-600 rounded mb-4"></div>
        <p className="text-slate-600 leading-relaxed text-lg">
          {analysis.summary}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {analysis.pillars.map((pillar, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                {getIcon(pillar.icon)}
              </div>
              <h3 className="text-lg font-semibold text-slate-900">{pillar.title}</h3>
            </div>
            <p className="text-slate-600 mb-4 text-sm h-auto min-h-[40px]">{pillar.summary}</p>
            <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Key Skills</h4>
                <div className="flex flex-wrap gap-2">
                    {pillar.keySkills.map((skill, sIdx) => (
                        <span key={sIdx} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md border border-slate-200">
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
        <h3 className="text-lg font-bold text-blue-900 mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            Quick Fit Check
        </h3>
        <ul className="space-y-2 text-blue-800 text-sm">
            {analysis.fitCheck.map((item, idx) => (
                 <li key={idx} className="flex gap-2 items-start">
                    <span className="mt-0.5">🔹</span> 
                    <span>{item}</span>
                </li>
            ))}
        </ul>
      </div>
    </div>
  );
};

export default JDSummary;