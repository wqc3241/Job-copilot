import React, { useState } from 'react';
import { KnowledgeTopic } from '../types';
import { getExplanation } from '../services/gemini';
import { BookOpen, ArrowRight, Loader2, GraduationCap } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface KnowledgeBaseProps {
  topics: KnowledgeTopic[];
  jdText: string;
}

const KnowledgeBase: React.FC<KnowledgeBaseProps> = ({ topics, jdText }) => {
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTopicClick = async (topicId: string, query: string) => {
    setSelectedTopicId(topicId);
    setLoading(true);
    setContent(null);
    
    const explanation = await getExplanation(query, jdText);
    setContent(explanation);
    setLoading(false);
  };

  return (
    <div className="h-full flex flex-col md:flex-row gap-6">
      {/* Sidebar List */}
      <div className="w-full md:w-1/3 space-y-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-2 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-600"/> 
                Knowledge Gaps
            </h2>
            <p className="text-sm text-slate-500">Select a topic to generate a deep-dive study guide based on this specific JD.</p>
        </div>
        
        <div className="space-y-3">
            {topics.map((topic) => (
            <button
                key={topic.id}
                onClick={() => handleTopicClick(topic.id, topic.query)}
                className={`w-full text-left p-4 rounded-lg border transition-all duration-200 group ${
                selectedTopicId === topic.id
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-blue-400 hover:shadow-sm'
                }`}
            >
                <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold">{topic.title}</span>
                    {selectedTopicId === topic.id && <Loader2 className={`w-4 h-4 ${loading ? 'animate-spin' : 'hidden'}`} />}
                    {selectedTopicId !== topic.id && <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />}
                </div>
                <p className={`text-xs ${selectedTopicId === topic.id ? 'text-blue-100' : 'text-slate-500'}`}>
                {topic.description}
                </p>
            </button>
            ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="w-full md:w-2/3">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 min-h-[500px] flex flex-col">
            {!selectedTopicId ? (
                 <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-12 text-center">
                    <BookOpen className="w-16 h-16 mb-4 opacity-20" />
                    <p>Select a topic from the left to start learning.</p>
                 </div>
            ) : (
                <div className="p-8 animate-fade-in">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6 pb-4 border-b border-slate-100">
                        {topics.find(t => t.id === selectedTopicId)?.title}
                    </h2>
                    
                    {loading ? (
                        <div className="space-y-4">
                            <div className="h-4 bg-slate-100 rounded w-3/4 animate-pulse"></div>
                            <div className="h-4 bg-slate-100 rounded w-full animate-pulse"></div>
                            <div className="h-4 bg-slate-100 rounded w-5/6 animate-pulse"></div>
                            <div className="h-32 bg-slate-100 rounded w-full animate-pulse mt-8"></div>
                        </div>
                    ) : (
                        <div className="prose prose-slate prose-blue max-w-none">
                            <ReactMarkdown components={{
                                h1: ({node, ...props}) => <h1 className="text-xl font-bold mb-4 mt-6 text-slate-900" {...props} />,
                                h2: ({node, ...props}) => <h2 className="text-lg font-semibold mb-3 mt-5 text-slate-800" {...props} />,
                                h3: ({node, ...props}) => <h3 className="text-md font-semibold mb-2 mt-4 text-slate-800" {...props} />,
                                strong: ({node, ...props}) => <strong className="font-semibold text-blue-900" {...props} />,
                                ul: ({node, ...props}) => <ul className="list-disc pl-5 space-y-2 mb-4" {...props} />,
                                li: ({node, ...props}) => <li className="text-slate-700 leading-relaxed" {...props} />,
                                p: ({node, ...props}) => <p className="text-slate-700 leading-relaxed mb-4" {...props} />
                            }}>
                                {content || ""}
                            </ReactMarkdown>
                        </div>
                    )}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBase;