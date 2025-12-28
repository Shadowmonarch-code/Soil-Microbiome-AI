
import React, { useState } from 'react';
import { SoilParameters } from '../types';

interface SoilInputFormProps {
  onSubmit: (params: SoilParameters) => void;
}

const SoilInputForm: React.FC<SoilInputFormProps> = ({ onSubmit }) => {
  const [params, setParams] = useState<SoilParameters>({
    pH: 6.5,
    organicCarbon: 2.1,
    soilType: 'Loam',
    nitrogen: 150,
    phosphorus: 40,
    potassium: 200,
    moisture: 25,
    temperature: 22,
    rainfall: 800,
    cropType: 'Wheat',
    tillageLevel: 'Minimum',
    fertilizerUsage: 'Mixed',
    season: 'Rabi',
    fieldArea: 1.0
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const stringFields = ['cropType', 'tillageLevel', 'fertilizerUsage', 'soilType', 'season'];
    setParams(prev => ({
      ...prev,
      [name]: stringFields.includes(name) ? value : parseFloat(value)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(params);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-display text-emerald-900 mb-2">Field Data Entry</h2>
        <p className="text-stone-600">Provide your field details for a personalized agricultural roadmap.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Section: Physicochemical */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2 text-emerald-800">
              <span className="w-1.5 h-6 bg-emerald-500 rounded-full inline-block"></span>
              Soil & Nutrients
            </h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Soil pH</label>
                  <input type="number" step="0.1" name="pH" value={params.pH} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-emerald-500 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Soil Type</label>
                  <select name="soilType" value={params.soilType} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-emerald-500 outline-none">
                    <option value="Sandy">Sandy</option>
                    <option value="Clay">Clay</option>
                    <option value="Loam">Loam</option>
                    <option value="Silty">Silty</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Organic Carbon (%)</label>
                <input type="number" step="0.1" name="organicCarbon" value={params.organicCarbon} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-emerald-500 outline-none" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-stone-500 mb-1">N (Nitrogen)</label>
                  <input type="number" name="nitrogen" value={params.nitrogen} onChange={handleChange} className="w-full px-2 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-emerald-500 outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-stone-500 mb-1">P (Phos)</label>
                  <input type="number" name="phosphorus" value={params.phosphorus} onChange={handleChange} className="w-full px-2 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-emerald-500 outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-stone-500 mb-1">K (Potas)</label>
                  <input type="number" name="potassium" value={params.potassium} onChange={handleChange} className="w-full px-2 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-emerald-500 outline-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Section: Crop & Field */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2 text-amber-800">
              <span className="w-1.5 h-6 bg-amber-500 rounded-full inline-block"></span>
              Crop & Planning
            </h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Crop Type</label>
                  <input type="text" name="cropType" value={params.cropType} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none" placeholder="e.g. Wheat" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Season</label>
                  <select name="season" value={params.season} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none">
                    <option value="Kharif">Kharif (Monsoon)</option>
                    <option value="Rabi">Rabi (Winter)</option>
                    <option value="Zaid">Zaid (Summer)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Field Area (Hectares)</label>
                <input type="number" step="0.1" name="fieldArea" value={params.fieldArea} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Temp (°C)</label>
                  <input type="number" name="temperature" value={params.temperature} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Rainfall (mm)</label>
                  <input type="number" name="rainfall" value={params.rainfall} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-xl shadow-emerald-200 transition-all hover:-translate-y-1 active:scale-[0.98]"
        >
          Generate Agricultural Roadmap
        </button>
      </form>
    </div>
  );
};

export default SoilInputForm;
