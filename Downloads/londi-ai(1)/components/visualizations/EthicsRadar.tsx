import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { subject: 'Fairness', A: 90, fullMark: 100 },
  { subject: 'Privacy', A: 85, fullMark: 100 },
  { subject: 'Transparency', A: 60, fullMark: 100 },
  { subject: 'Accountability', A: 70, fullMark: 100 },
  { subject: 'Safety', A: 95, fullMark: 100 },
  { subject: 'Inclusiveness', A: 75, fullMark: 100 },
];

const EthicsRadar: React.FC = () => {
  return (
    <div className="w-full h-80 bg-slate-900 rounded-lg shadow-inner border border-slate-700 my-4 p-4">
      <h3 className="text-lg font-semibold text-slate-200 mb-2 text-center">AI Ethics Assessment Pillars</h3>
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
            <PolarGrid stroke="#475569" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#cbd5e1', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
            <Radar
              name="Ideal Ethical AI"
              dataKey="A"
              stroke="#8b5cf6"
              fill="#8b5cf6"
              fillOpacity={0.5}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
              itemStyle={{ color: '#a78bfa' }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-slate-500 text-center">Ideally, a responsible AI system scores high across all axes.</p>
    </div>
  );
};

export default EthicsRadar;