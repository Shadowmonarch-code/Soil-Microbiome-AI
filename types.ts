
export interface SoilParameters {
  pH: number;
  organicCarbon: number; // %
  soilType: 'Sandy' | 'Clay' | 'Loam' | 'Silty';
  nitrogen: number; // mg/kg
  phosphorus: number; // mg/kg
  potassium: number; // mg/kg
  moisture: number; // %
  temperature: number; // Celsius
  rainfall: number; // mm/year
  cropType: string;
  tillageLevel: 'Zero' | 'Minimum' | 'Conventional';
  fertilizerUsage: 'Organic' | 'Synthetic' | 'Mixed';
  season: 'Kharif' | 'Rabi' | 'Zaid';
  fieldArea: number; // in hectares
}

export interface PredictionResult {
  shannonIndex: number;
  sbhi: number;
  predictedMoisture: number;
  microbialProfile: {
    category: string;
    abundance: number;
  }[];
  healthScore: 'Poor' | 'Fair' | 'Good' | 'Excellent';
  insights: string;
  recommendations: string[];
  seedRate: string;
  agronomicPlanner: {
    day: string;
    task: string;
    description: string;
  }[];
  treatmentGuidance: {
    fertilizer: string;
    pesticide: string;
    insecticide: string;
    generalGuidance: string;
  };
  glossary: {
    term: string;
    definition: string;
  }[];
  groundingSources?: {
    title: string;
    uri: string;
  }[];
}

export enum AppState {
  LANDING,
  FORM,
  LOADING,
  RESULTS
}
