import React, { createContext, useContext, useState } from 'react';
import { RecommendationResponse, Season } from '../types';

export interface RecommendationFormData {
  farmSize: string;
  unit: string;
  state: string;
  district: string;
  village: string;
  budget: string;
  season: Season;
}

interface RecommendationContextType {
  results: RecommendationResponse | null;
  formData: RecommendationFormData;
  setRecommendationData: (results: RecommendationResponse, formData: RecommendationFormData) => void;
  clearRecommendationData: () => void;
}

const defaultFormData: RecommendationFormData = {
  farmSize: '',
  unit: 'acre',
  state: '',
  district: '',
  village: '',
  budget: '',
  season: 'Rabi'
};

const RecommendationContext = createContext<RecommendationContextType | undefined>(undefined);

export const RecommendationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [results, setResults] = useState<RecommendationResponse | null>(null);
  const [formData, setFormData] = useState<RecommendationFormData>(defaultFormData);

  const setRecommendationData = (newResults: RecommendationResponse, newFormData: RecommendationFormData) => {
    setResults(newResults);
    setFormData(newFormData);
  };

  const clearRecommendationData = () => {
    setResults(null);
    setFormData(defaultFormData);
  };

  return (
    <RecommendationContext.Provider
      value={{
        results,
        formData,
        setRecommendationData,
        clearRecommendationData
      }}
    >
      {children}
    </RecommendationContext.Provider>
  );
};

export const useRecommendationContext = () => {
  const context = useContext(RecommendationContext);
  if (!context) {
    throw new Error('useRecommendationContext must be used within a RecommendationProvider');
  }
  return context;
};
