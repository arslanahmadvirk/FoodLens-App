// context/OnboardingContext.tsx
import React, { createContext, ReactNode, useContext, useState } from "react";

export type Gender = "male" | "female";
export type Pace = 0.1 | 0.8 | 1.5; // kg/week
export type Workouts = "0-2" | "3-5" | "6+";

export interface OnboardingData {
  goal: "eat_healthier" | "boost_energy" | "stay_consistent" | "feel_better";
  diet: "classic" | "pescatarian" | "vegetarian" | "vegan";
  obstacles: string[];
  pace: Pace;
  birthDate: Date | null;
  gender: Gender | null;
  height: number; // cm
  weight: number; // kg
  desiredWeight: number;
  workouts: Workouts | null;
}

export interface OnboardingContextValue {
  data: OnboardingData;
  setField: <K extends keyof OnboardingData>(
    key: K,
    value: OnboardingData[K]
  ) => void;
}

const defaultData: OnboardingData = {
  goal: "eat_healthier",
  diet: "classic",
  obstacles: [],
  pace: 0.8,
  birthDate: null,
  gender: null,
  height: 170,
  desiredWeight: 65,
  weight: 70,
  workouts: null,
};

const OnboardingContext = createContext<OnboardingContextValue>({
  data: defaultData,
  setField: () => {},
});

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(defaultData);
  function setField(key: keyof OnboardingData, value: any) {
    setData((d) => ({ ...d, [key]: value }));
  }
  return (
    <OnboardingContext.Provider value={{ data, setField }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  return useContext(OnboardingContext);
}
