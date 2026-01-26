import React from 'react';
import ReactMarkdown from 'react-markdown';

interface Props {
  content: string;
}

const MarkdownRenderer: React.FC<Props> = ({ content }) => {
  return (
    <div className="prose prose-sm prose-invert max-w-none">
      <ReactMarkdown
        components={{
          code({ node, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            return match ? (
              <div className="bg-slate-950 text-slate-200 rounded-md p-3 overflow-x-auto my-3 border border-slate-800">
                <code className={className} {...props}>
                  {children}
                </code>
              </div>
            ) : (
              <code className="bg-slate-700/50 text-violet-200 px-1.5 py-0.5 rounded text-xs border border-slate-600/50" {...props}>
                {children}
              </code>
            );
          },
          ul({ children }) {
            return <ul className="list-disc pl-4 my-2 marker:text-slate-500">{children}</ul>;
          },
          ol({ children }) {
            return <ol className="list-decimal pl-4 my-2 marker:text-slate-500">{children}</ol>;
          },
          a({ href, children }) {
            return <a href={href} className="text-violet-400 hover:underline hover:text-violet-300" target="_blank" rel="noopener noreferrer">{children}</a>
          },
          strong({ children }) {
             return <strong className="font-semibold text-white">{children}</strong>
          },
          h1({ children }) { return <h1 className="text-xl font-bold text-white mb-2">{children}</h1> },
          h2({ children }) { return <h2 className="text-lg font-bold text-white mb-2">{children}</h2> },
          h3({ children }) { return <h3 className="text-base font-bold text-white mb-2">{children}</h3> },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;