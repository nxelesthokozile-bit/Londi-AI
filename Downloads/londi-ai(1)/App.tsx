import React, { useState, useRef, useEffect } from 'react';
import { Send, Menu, X, BookOpen, GraduationCap, Brain, Shield, Bot } from 'lucide-react';
import ChatMessage from './components/ChatMessage';
import { Message, Role, VisualizationType } from './types';
import { sendMessage } from './services/geminiService';
import { SUGGESTED_QUESTIONS, MOCK_COURSES } from './constants';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      content: "Hi! I'm Londi. I'm here to make AI, Machine Learning, and Deep Learning feel less like a mystery and more like a conversation. Where should we start?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string = input) => {
    if (!text.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await sendMessage(text);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: response.text,
        visualization: response.visualization,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: "Sorry, I encountered a connection error. Please try again.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
      // Keep focus on input for desktop
      if (window.innerWidth > 768) {
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    }
  };

  const handleFeedback = (id: string, type: 'up' | 'down') => {
    console.log(`Feedback for ${id}: ${type}`);
    // In a real app, send to analytics
    alert("Thanks for your feedback! This helps improve the tutor.");
  };

  const startFlow = (flow: string) => {
    setIsSidebarOpen(false);
    if (flow === 'nlp') {
      handleSend("I want to learn about Natural Language Processing (NLP). Can you explain the basic pipeline?");
    } else if (flow === 'ethics') {
      handleSend("Let's explore AI Ethics. What are the main concerns?");
    } else if (flow === 'basics') {
      handleSend("Explain the difference between AI, Machine Learning, and Deep Learning.");
    }
  };

  return (
    <div className="flex h-screen bg-transparent overflow-hidden relative">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-20 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-[#0F172A]/95 border-r border-slate-700 text-slate-100 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-4 border-b border-slate-700 flex justify-between items-center">
          <div className="flex items-center gap-2 font-bold text-lg text-violet-200">
            <GraduationCap className="text-violet-400" />
            <span>Londi</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="p-4 overflow-y-auto h-full pb-20 scrollbar-thin">
          <div className="mb-6">
            <h3 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">Learning Flows</h3>
            <button onClick={() => startFlow('basics')} className="w-full text-left p-3 rounded-lg hover:bg-slate-800 flex items-center gap-3 transition-colors mb-2 group">
              <Brain size={18} className="text-violet-400 group-hover:text-violet-300" />
              <span className="text-sm">AI Fundamentals</span>
            </button>
            <button onClick={() => startFlow('nlp')} className="w-full text-left p-3 rounded-lg hover:bg-slate-800 flex items-center gap-3 transition-colors mb-2 group">
              <BookOpen size={18} className="text-blue-400 group-hover:text-blue-300" />
              <span className="text-sm">NLP Track</span>
            </button>
            <button onClick={() => startFlow('ethics')} className="w-full text-left p-3 rounded-lg hover:bg-slate-800 flex items-center gap-3 transition-colors mb-2 group">
              <Shield size={18} className="text-emerald-400 group-hover:text-emerald-300" />
              <span className="text-sm">Ethics & Safety</span>
            </button>
          </div>

          <div className="mb-6">
            <h3 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">Recommended Modules</h3>
            {MOCK_COURSES.map(course => (
              <div key={course.id} className="mb-3 p-3 bg-slate-800/50 hover:bg-slate-800 transition-colors rounded-lg border border-slate-700/50">
                <h4 className="font-bold text-xs text-slate-200">{course.title}</h4>
                <p className="text-[10px] text-slate-400 mt-1">{course.description}</p>
                <div className="flex gap-1 mt-2">
                  {course.tags.map(tag => (
                    <span key={tag} className="text-[9px] px-1.5 py-0.5 bg-slate-700 text-slate-300 rounded border border-slate-600">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col h-full w-full relative">
        {/* Header */}
        <header className="bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-700 h-16 flex items-center px-4 justify-between md:justify-end shadow-sm z-10">
          <button onClick={() => setIsSidebarOpen(true)} className="md:hidden text-slate-300 hover:text-white">
            <Menu size={24} />
          </button>
          <div className="text-sm text-slate-400 hidden md:block font-medium">
            Powered by Gemini 2.5 Flash
          </div>
        </header>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-thin scroll-smooth">
          <div className="max-w-4xl mx-auto">
            {messages.map((msg) => (
              <ChatMessage 
                key={msg.id} 
                message={msg} 
                onFeedback={handleFeedback} 
              />
            ))}
            
            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex justify-start mb-6 w-full">
                 <div className="flex max-w-[85%] md:max-w-[75%] flex-row">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-slate-800 text-violet-400 border border-slate-700 flex items-center justify-center shadow-sm mx-2">
                      <Bot size={20} />
                    </div>
                    <div className="bg-slate-800/80 p-4 rounded-2xl rounded-tl-none border border-slate-700 shadow-sm flex items-center gap-2">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="bg-[#0F172A]/80 backdrop-blur-md border-t border-slate-700 p-4">
          <div className="max-w-4xl mx-auto flex flex-col gap-3">
            
            {/* Suggestions */}
            {messages.length < 3 && (
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
                {SUGGESTED_QUESTIONS.map((q, i) => (
                  <button 
                    key={i}
                    onClick={() => handleSend(q)}
                    className="whitespace-nowrap px-3 py-1.5 bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-sm rounded-full transition-colors border border-slate-600 shadow-sm"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <div className="relative flex items-center">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about AI concepts..."
                className="w-full pl-4 pr-12 py-3 bg-slate-800/50 border border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all shadow-inner text-white placeholder-slate-400"
                disabled={isLoading}
              />
              <button 
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading}
                className="absolute right-2 p-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
              >
                <Send size={18} />
              </button>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-slate-500">AI can make mistakes. Verify important information.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;