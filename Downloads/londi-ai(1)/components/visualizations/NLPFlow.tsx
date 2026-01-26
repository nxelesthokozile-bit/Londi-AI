import React from 'react';
import { ArrowRight } from 'lucide-react';

const Step = ({ title, desc, icon }: { title: string; desc: string; icon: string }) => (
  <div className="flex flex-col items-center bg-slate-800 p-3 rounded-lg border border-slate-700 w-full md:w-1/5 min-w-[120px] shadow-sm hover:border-violet-500 transition-colors">
    <span className="text-2xl mb-2 grayscale opacity-90">{icon}</span>
    <h4 className="font-bold text-violet-200 text-sm text-center">{title}</h4>
    <p className="text-xs text-slate-400 text-center mt-1 leading-tight">{desc}</p>
  </div>
);

const NLPFlow: React.FC = () => {
  return (
    <div className="p-4 bg-slate-900 rounded-lg shadow-inner border border-slate-700 my-4 overflow-x-auto">
      <h3 className="text-lg font-semibold text-slate-200 mb-4 text-center">Standard NLP Pipeline</h3>
      <div className="flex flex-col md:flex-row items-center justify-between gap-2 min-w-[600px]">
        <Step title="Text Input" desc="Raw text data" icon="📄" />
        <ArrowRight className="text-slate-600 rotate-90 md:rotate-0" />
        <Step title="Tokenization" desc="Splitting into words/tokens" icon="✂️" />
        <ArrowRight className="text-slate-600 rotate-90 md:rotate-0" />
        <Step title="Embedding" desc="Convert to numbers (vectors)" icon="🔢" />
        <ArrowRight className="text-slate-600 rotate-90 md:rotate-0" />
        <Step title="Model Processing" desc="Neural Network analysis" icon="🧠" />
        <ArrowRight className="text-slate-600 rotate-90 md:rotate-0" />
        <Step title="Output" desc="Classification / Generation" icon="💬" />
      </div>
    </div>
  );
};

export default NLPFlow;