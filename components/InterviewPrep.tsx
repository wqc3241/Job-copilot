import React, { useState, useEffect, useRef } from 'react';
import { generateInterviewQuestion, evaluateAnswer } from '../services/gemini';
import { ChatMessage } from '../types';
import { Send, User, Bot, Loader2, PlayCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface InterviewPrepProps {
  jdText: string;
}

const InterviewPrep: React.FC<InterviewPrepProps> = ({ jdText }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, feedback]);

  const startInterview = async () => {
    setLoading(true);
    setMessages([]);
    setFeedback(null);
    const question = await generateInterviewQuestion("", jdText);
    setMessages([{ role: 'model', text: question }]);
    setLoading(false);
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);
    setFeedback(null);

    // Get the last question asked by the model
    const lastQuestion = messages.filter(m => m.role === 'model').slice(-1)[0]?.text || "Intro";

    // Get feedback first
    const evaluation = await evaluateAnswer(lastQuestion, userMsg, jdText);
    setFeedback(evaluation);

    // Then get next question
    const conversationHistory = messages.map(m => `${m.role}: ${m.text}`).join('\n') + `\nuser: ${userMsg}`;
    const nextQuestion = await generateInterviewQuestion(conversationHistory, jdText);
    
    setMessages(prev => [...prev, { role: 'model', text: nextQuestion }]);
    setLoading(false);
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
        <div>
            <h2 className="font-bold text-slate-800">Mock Interview Simulator</h2>
            <p className="text-xs text-slate-500">Practice with an AI Hiring Manager</p>
        </div>
        <button 
            onClick={startInterview}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
        >
            <PlayCircle className="w-4 h-4" />
            {messages.length === 0 ? 'Start Interview' : 'Restart'}
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
        {messages.length === 0 && (
            <div className="text-center text-slate-400 mt-20">
                <Bot className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Click "Start Interview" to begin your session.</p>
            </div>
        )}
        
        {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-blue-100' : 'bg-slate-200'}`}>
                    {msg.role === 'user' ? <User className="w-5 h-5 text-blue-600" /> : <Bot className="w-5 h-5 text-slate-600" />}
                </div>
                <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none'}`}>
                    <ReactMarkdown className="prose prose-sm max-w-none prose-invert">
                        {msg.text}
                    </ReactMarkdown>
                </div>
            </div>
        ))}

        {/* Feedback Block (Appears after user answer) */}
        {feedback && (
            <div className="mx-12 p-4 bg-emerald-50 border border-emerald-100 rounded-xl animate-fade-in">
                <h4 className="text-xs font-bold text-emerald-800 uppercase mb-2">Mentor Feedback on Last Answer</h4>
                <div className="text-sm text-emerald-900 prose prose-sm">
                   <ReactMarkdown>{feedback}</ReactMarkdown>
                </div>
            </div>
        )}

        {loading && (
            <div className="flex gap-4">
                 <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-5 h-5 text-slate-600" />
                </div>
                <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                    <span className="text-sm text-slate-500">Thinking...</span>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100">
        <div className="flex gap-2 max-w-4xl mx-auto">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your answer..."
                disabled={loading || messages.length === 0}
                className="flex-1 border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-slate-50 disabled:text-slate-400"
            />
            <button
                onClick={handleSend}
                disabled={loading || !input.trim() || messages.length === 0}
                className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
            >
                <Send className="w-5 h-5" />
            </button>
        </div>
      </div>
    </div>
  );
};

export default InterviewPrep;