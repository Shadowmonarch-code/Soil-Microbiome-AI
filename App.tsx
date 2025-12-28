
import React, { useState, useCallback } from 'react';
import { AppState, SoilParameters, PredictionResult } from './types';
import Layout from './components/Layout';
import SoilInputForm from './components/SoilInputForm';
import ResultsDashboard from './components/ResultsDashboard';
import { predictSoilMicrobiome } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.LANDING);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePredict = async (params: SoilParameters) => {
    setState(AppState.LOADING);
    setError(null);
    try {
      const result = await predictSoilMicrobiome(params);
      setPrediction(result);
      setState(AppState.RESULTS);
    } catch (err: any) {
      console.error(err);
      setError("Failed to generate prediction. Please ensure your parameters are within biological norms.");
      setState(AppState.FORM);
    }
  };

  const reset = useCallback(() => {
    setPrediction(null);
    setError(null);
    setState(AppState.LANDING);
  }, []);

  const renderContent = () => {
    switch (state) {
      case AppState.LANDING:
        return (
          <div className="max-w-4xl mx-auto text-center py-20 px-4">
            <div className="inline-block px-4 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-6 border border-emerald-100">
              Next-Gen Precision Agriculture
            </div>
            <h1 className="text-5xl md:text-7xl font-display text-stone-900 mb-8 leading-[1.1]">
              Predict Soil Microbial Health <br/> 
              <span className="text-emerald-600 italic">Without DNA Sequencing</span>
            </h1>
            <p className="text-xl text-stone-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Using bio-climatic modeling and AI, our system estimates the Shannon diversity index and Soil Biological Health Index (SBHI) in seconds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setState(AppState.FORM)}
                className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-xl shadow-emerald-200 hover:scale-105 active:scale-95 transition-all"
              >
                Start New Analysis
              </button>
              <button 
                className="px-8 py-4 bg-white text-emerald-700 border border-emerald-200 rounded-2xl font-bold hover:bg-emerald-50 transition-all"
              >
                View Case Studies
              </button>
            </div>
            
            <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div className="p-6">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center mb-4 font-bold text-xl">01</div>
                <h4 className="font-bold text-lg mb-2">Non-Invasive</h4>
                <p className="text-stone-500 text-sm">Eliminate the need for expensive genomic sequencing and laboratory turnaround times.</p>
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center mb-4 font-bold text-xl">02</div>
                <h4 className="font-bold text-lg mb-2">Climatic Context</h4>
                <p className="text-stone-500 text-sm">Models trained on temperature, rainfall, and regional soil datasets for high accuracy.</p>
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center mb-4 font-bold text-xl">03</div>
                <h4 className="font-bold text-lg mb-2">Bio-Indicative</h4>
                <p className="text-stone-500 text-sm">Introduces SBHI, a composite metric for holistic biological health monitoring.</p>
              </div>
            </div>
          </div>
        );

      case AppState.FORM:
        return (
          <>
            {error && (
              <div className="max-w-4xl mx-auto mt-8 p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-sm font-medium">
                {error}
              </div>
            )}
            <SoilInputForm onSubmit={handlePredict} />
          </>
        );

      case AppState.LOADING:
        return (
          <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
            <div className="relative w-32 h-32 mb-8">
              <div className="absolute inset-0 border-4 border-stone-200 rounded-full"></div>
              <div className="absolute inset-0 border-t-4 border-emerald-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center overflow-hidden">
                   <div className="w-full h-1 bg-emerald-400 scan-line"></div>
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-display text-emerald-900 mb-2">Calculating Biodiversity...</h3>
            <div className="text-stone-500 animate-pulse text-sm">
              Cross-referencing physicochemical properties with climatic models
            </div>
          </div>
        );

      case AppState.RESULTS:
        return prediction ? <ResultsDashboard result={prediction} /> : null;

      default:
        return null;
    }
  };

  return (
    <Layout onReset={reset}>
      {renderContent()}
    </Layout>
  );
};

export default App;
