import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Brand, Model, ModelYear, Trim } from '../data/mockData';

export interface WizardData {
  // Step 1: Car Details
  brand: Brand | null;
  model: Model | null;
  year: ModelYear | null;
  trim: Trim | null;

  // Step 2: Car Condition
  odometer: number | null;
  ownership: number | null;

  // Step 3: Contact Info
  name: string;
  phone: string;
  city: string;

  // Step 4: Estimated Price (computed)
  estimatedMin: number;
  estimatedMax: number;

  // Step 5: Trade-In Intent
  tradeInIntent: boolean | null;
  tradeInCondition: 'new' | 'used' | 'both' | null;
  tradeInBudgetMin: number;
  tradeInBudgetMax: number;
  tradeInPreferredMake: string;

  // Step 6: Inspection Location
  inspectionLocationId: number | null;
  inspectionAtHome: boolean;
  homeAddress: string;

  // Step 7: Inspection DateTime
  inspectionDate: string;
  inspectionTime: string;

  // Meta
  intent: 'sell' | 'trade-in';
  targetCarId: number | null;
}

interface WizardContextType {
  currentStep: number;
  totalSteps: number;
  data: WizardData;
  setCurrentStep: (step: number) => void;
  updateData: (partial: Partial<WizardData>) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
}

const defaultData: WizardData = {
  brand: null,
  model: null,
  year: null,
  trim: null,
  odometer: null,
  ownership: null,
  name: '',
  phone: '',
  city: '',
  estimatedMin: 45000,
  estimatedMax: 55000,
  tradeInIntent: null,
  tradeInCondition: null,
  tradeInBudgetMin: 50000,
  tradeInBudgetMax: 150000,
  tradeInPreferredMake: '',
  inspectionLocationId: null,
  inspectionAtHome: false,
  homeAddress: '',
  inspectionDate: '',
  inspectionTime: '',
  intent: 'sell',
  targetCarId: null,
};

const WizardContext = createContext<WizardContextType | null>(null);

export function WizardProvider({ children, initialIntent, initialTargetCarId }: {
  children: ReactNode;
  initialIntent?: string;
  initialTargetCarId?: string;
}) {
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState<WizardData>({
    ...defaultData,
    intent: initialIntent === 'trade-in' ? 'trade-in' : 'sell',
    targetCarId: initialTargetCarId ? Number(initialTargetCarId) : null,
    tradeInIntent: initialIntent === 'trade-in' ? true : null,
  });

  const totalSteps = 8;

  const updateData = useCallback((partial: Partial<WizardData>) => {
    setData(prev => ({ ...prev, ...partial }));
  }, []);

  const nextStep = useCallback(() => {
    setCurrentStep(prev => {
      // Skip trade-in step if user said No
      if (prev === 5 && data.tradeInIntent === false) {
        return prev + 1;
      }
      return Math.min(prev + 1, totalSteps);
    });
  }, [data.tradeInIntent]);

  const prevStep = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  }, []);

  const goToStep = useCallback((step: number) => {
    setCurrentStep(Math.max(1, Math.min(step, totalSteps)));
  }, []);

  return (
    <WizardContext.Provider value={{
      currentStep,
      totalSteps,
      data,
      setCurrentStep,
      updateData,
      nextStep,
      prevStep,
      goToStep,
    }}>
      {children}
    </WizardContext.Provider>
  );
}

export function useWizard() {
  const ctx = useContext(WizardContext);
  if (!ctx) throw new Error('useWizard must be used within WizardProvider');
  return ctx;
}
