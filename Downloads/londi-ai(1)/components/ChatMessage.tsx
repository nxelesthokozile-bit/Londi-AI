import React from 'react';
import { Message } from '../types';
import MarkdownRenderer from './MarkdownRenderer';
import { Bot, User, ThumbsUp, ThumbsDown, BookOpen } from 'lucide-react';
import AIHierarchy from './visualizations/AIHierarchy';
import NLPFlow from './visualizations/NLPFlow';
import EthicsRadar from './visualizations/EthicsRadar';
import clsx from 'clsx';

interface Props {
  message: Message;
  onFeedback: (id: string, type: 'up' | 'down') => void;
}

const ChatMessage: React.FC<Props> = ({ message, onFeedback }) => {
  const isUser = message.role === 'user';

  const renderVisualization = () => {
    switch (message.visualization) {
      case 'hierarchy':
        return <AIHierarchy />;
      case 'nlp_pipeline':
        return <NLPFlow />;
      case 'ethics_radar':
        return <EthicsRadar />;
      default:
        return null;
    }
  };

  return (
    <div className={clsx("flex w-full mb-6", isUser ? "justify-end" : "justify-start")}>
      <div className={clsx("flex max-w-[90%] md:max-w-[75%]", isUser ? "flex-row-reverse" : "flex-row")}>
        
        {/* Avatar */}
        <div className={clsx(
          "flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center shadow-md mx-2 border",
          isUser ? "bg-violet-600 text-white border-violet-500" : "bg-slate-800 text-violet-400 border-slate-700"
        )}>
          {isUser ? <User size={20} /> : <Bot size={20} />}
        </div>

        {/* Bubble */}
        <div className={clsx(
          "flex flex-col p-4 rounded-2xl shadow-md",
          isUser ? "bg-violet-600 text-white rounded-tr-none border border-violet-500" : "bg-slate-800/90 backdrop-blur-sm text-slate-100 border border-slate-700 rounded-tl-none"
        )}>
          {/* Content */}
          <div className={isUser ? "text-white" : "text-slate-100"}>
            <MarkdownRenderer content={message.content} />
          </div>

          {/* Visualization if present */}
          {message.visualization && !isUser && (
            <div className="mt-3 w-full">
              {renderVisualization()}
            </div>
          )}

          {/* Footer actions for Bot */}
          {!isUser && (
            <div className="flex items-center gap-3 mt-3 pt-3 border-t border-slate-700/50">
              <span className="text-xs text-slate-400 font-medium">Londi</span>
              <div className="flex-1"></div>
              <button onClick={() => onFeedback(message.id, 'up')} className="text-slate-500 hover:text-green-400 transition-colors">
                <ThumbsUp size={14} />
              </button>
              <button onClick={() => onFeedback(message.id, 'down')} className="text-slate-500 hover:text-red-400 transition-colors">
                <ThumbsDown size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;