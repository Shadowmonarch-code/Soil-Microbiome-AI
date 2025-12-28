
import React from 'react';
import { PredictionResult } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ResultsDashboardProps {
  result: PredictionResult;
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ result }) => {
  const getHealthColor = (score: string) => {
    if (score?.includes('Excellent')) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score?.includes('Good')) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (score?.includes('Fair')) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-rose-600 bg-rose-50 border-rose-200';
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 space-y-8 animate-in fade-in duration-700">
      {/* Header Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border ${getHealthColor(result.healthScore)}`}>
              {result.healthScore}
            </span>
            <h2 className="text-3xl font-display text-stone-900">Crop Roadmap Ready</h2>
          </div>
          <p className="text-stone-600 leading-relaxed italic mb-4">"{result.insights}"</p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-800 rounded-xl border border-amber-100 font-bold">
            <span className="text-sm">Recommended Seed Rate:</span>
            <span className="text-lg">{result.seedRate}</span>
          </div>
        </div>

        <div className="bg-emerald-900 text-white p-8 rounded-3xl shadow-xl flex flex-col items-center justify-center text-center">
          <span className="text-emerald-300 text-sm font-bold uppercase tracking-widest mb-2">SBHI Index</span>
          <div className="text-6xl font-display mb-2">{Math.round(result.sbhi)}</div>
          <div className="w-full h-2 bg-emerald-800 rounded-full mt-4 overflow-hidden">
            <div className="h-full bg-emerald-400" style={{ width: `${result.sbhi}%` }}></div>
          </div>
        </div>
      </div>

      {/* Treatment Guidance Card */}
      <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
        <h3 className="text-xl font-bold mb-6 text-stone-800 flex items-center gap-2">
          <span className="p-2 bg-emerald-100 rounded-lg text-emerald-700">🧪</span>
          Specific Treatment & Guidance
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-100">
            <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-widest mb-2">Fertilizer</h4>
            <p className="text-stone-700 text-sm font-medium">{result.treatmentGuidance.fertilizer}</p>
          </div>
          <div className="p-5 rounded-2xl bg-amber-50 border border-amber-100">
            <h4 className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-2">Pesticide</h4>
            <p className="text-stone-700 text-sm font-medium">{result.treatmentGuidance.pesticide}</p>
          </div>
          <div className="p-5 rounded-2xl bg-rose-50 border border-rose-100">
            <h4 className="text-xs font-bold text-rose-800 uppercase tracking-widest mb-2">Insecticide</h4>
            <p className="text-stone-700 text-sm font-medium">{result.treatmentGuidance.insecticide}</p>
          </div>
        </div>
        <div className="mt-6 p-4 bg-stone-50 rounded-xl border border-stone-100 italic text-sm text-stone-600">
          <strong>Expert Tip:</strong> {result.treatmentGuidance.generalGuidance}
        </div>
      </div>

      {/* 7-Day Planner */}
      <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
        <h3 className="text-xl font-bold mb-6 text-stone-800 flex items-center gap-2">
          <span className="p-2 bg-blue-100 rounded-lg text-blue-700">📅</span>
          Farmer's 7-Day Action Planner
        </h3>
        <div className="space-y-4">
          {result.agronomicPlanner.map((item, idx) => (
            <div key={idx} className="flex gap-6 items-start group">
              <div className="flex-shrink-0 w-20 text-right">
                <span className="text-xs font-bold text-stone-400 uppercase tracking-tighter">{item.day}</span>
              </div>
              <div className="flex-grow pb-4 border-l-2 border-stone-100 pl-6 group-last:border-0">
                <div className="relative">
                  <div className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow-sm"></div>
                  <h4 className="font-bold text-stone-800 mb-1">{item.task}</h4>
                  <p className="text-sm text-stone-500">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Diversity & Glossary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Glossary */}
        <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
          <h3 className="text-xl font-bold mb-6 text-stone-800">Farmer's Knowledge Base</h3>
          <div className="space-y-4">
            {result.glossary.map((g, i) => (
              <div key={i} className="p-4 rounded-xl bg-stone-50 hover:bg-emerald-50 transition-colors">
                <h4 className="font-bold text-emerald-800 text-sm mb-1">{g.term}</h4>
                <p className="text-xs text-stone-600">{g.definition}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Microbiome Phyla */}
        <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm flex flex-col">
          <h3 className="text-xl font-bold mb-6 text-stone-800">Soil Microbiome Distribution</h3>
          <div className="flex-grow h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={result.microbialProfile}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="category" fontSize={10} />
                <YAxis fontSize={10} />
                <Tooltip />
                <Bar dataKey="abundance" radius={[4, 4, 0, 0]}>
                  {result.microbialProfile?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-stone-400 mt-4 text-center italic">Machine Learning Prediction of Relative Abundance (Phyla Level)</p>
        </div>
      </div>

      {/* Footer Branding for Result View */}
      <div className="flex justify-between items-center px-4 py-8 border-t border-stone-100">
        <div className="flex items-center gap-2">
           <img src="https://upload.wikimedia.org/wikipedia/en/2/22/Rajendra_Prasad_Central_Agricultural_University_logo.png" className="h-10 w-auto opacity-50 grayscale hover:grayscale-0 transition-all" alt="RPCAU Logo" />
           <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Scientific Protocol RPCAU-2025</span>
        </div>
        <button onClick={() => window.print()} className="text-xs font-bold text-emerald-600 hover:underline">Download Farmer's Report (PDF)</button>
      </div>
    </div>
  );
};

export default ResultsDashboard;
