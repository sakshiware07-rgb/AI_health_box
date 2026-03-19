import type React from "react";
import { createContext, useContext, useState } from "react";
import type { Disease } from "../backend.d";

interface DiagnosisContextValue {
  lastDisease: Disease | null;
  lastSymptoms: string[];
  setDiagnosisResult: (disease: Disease, symptoms: string[]) => void;
  clearDiagnosis: () => void;
}

const DiagnosisContext = createContext<DiagnosisContextValue | null>(null);

export function DiagnosisProvider({ children }: { children: React.ReactNode }) {
  const [lastDisease, setLastDisease] = useState<Disease | null>(null);
  const [lastSymptoms, setLastSymptoms] = useState<string[]>([]);

  const setDiagnosisResult = (disease: Disease, symptoms: string[]) => {
    setLastDisease(disease);
    setLastSymptoms(symptoms);
  };

  const clearDiagnosis = () => {
    setLastDisease(null);
    setLastSymptoms([]);
  };

  return (
    <DiagnosisContext.Provider
      value={{ lastDisease, lastSymptoms, setDiagnosisResult, clearDiagnosis }}
    >
      {children}
    </DiagnosisContext.Provider>
  );
}

export function useDiagnosis() {
  const ctx = useContext(DiagnosisContext);
  if (!ctx)
    throw new Error("useDiagnosis must be used within DiagnosisProvider");
  return ctx;
}
