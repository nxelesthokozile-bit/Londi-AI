import React from 'react';

const AIHierarchy: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-4 bg-slate-900 rounded-lg shadow-inner border border-slate-700 my-4">
      <h3 className="text-lg font-semibold text-slate-200 mb-4">Relationship Hierarchy</h3>
      <svg viewBox="0 0 500 500" className="w-full max-w-md h-auto">
        {/* AI Circle */}
        <circle cx="250" cy="250" r="240" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
        <text x="250" y="50" textAnchor="middle" className="text-sm font-bold fill-blue-400">Artificial Intelligence (AI)</text>
        <text x="250" y="70" textAnchor="middle" className="text-xs fill-slate-400">Any technique to enable computers to mimic human behavior</text>

        {/* ML Circle */}
        <circle cx="250" cy="290" r="190" fill="#0f172a" stroke="#6366f1" strokeWidth="2" />
        <text x="250" y="140" textAnchor="middle" className="text-sm font-bold fill-indigo-400">Machine Learning (ML)</text>
        <text x="250" y="160" textAnchor="middle" className="text-xs fill-slate-400">AI techniques that use statistical methods</text>

        {/* DL Circle */}
        <circle cx="250" cy="340" r="130" fill="#1e1b4b" stroke="#8b5cf6" strokeWidth="2" />
        <text x="250" y="260" textAnchor="middle" className="text-sm font-bold fill-violet-400">Deep Learning (DL)</text>
        <text x="250" y="280" textAnchor="middle" className="text-xs fill-slate-400">Algorithms inspired by neural networks</text>
        
        {/* Generative AI (Optional, very inner) */}
        <circle cx="250" cy="380" r="80" fill="#312e81" stroke="#a78bfa" strokeWidth="2" />
        <text x="250" y="380" textAnchor="middle" className="text-sm font-bold fill-violet-200">GenAI</text>
        <text x="250" y="400" textAnchor="middle" className="text-xs fill-slate-300">Creates new content</text>
      </svg>
      <p className="text-xs text-slate-500 mt-2 text-center italic">Each layer is a subset of the outer layer.</p>
    </div>
  );
};

export default AIHierarchy;