// Patient basic info
export interface PatientBasicInfo {
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number;  // cm
  weight: number;  // kg
  occupation: 'sedentary' | 'standing' | 'labor';
  conditions: string[];  // chronic conditions
  medications: string;
  healthGoals: string[];
  referralReason: string;
}

// PSQI (Pittsburgh Sleep Quality Index) - 7 components
export interface PSQIData {
  bedtime: string;
  sleepLatency: number;  // minutes to fall asleep
  wakeTime: string;
  hoursSlept: number;
  sleepDisturbances: Record<string, number>;  // 0-3 scale
  sleepMedication: number;  // 0-3 frequency
  daytimeDysfunction: number;  // 0-3
  overallQuality: number;  // 0-3
}

// PSS-10 (Perceived Stress Scale)
export interface PSS10Data {
  responses: number[];  // 10 items, each 0-4
}

// IPAQ-SF (International Physical Activity Questionnaire - Short Form)
export interface IPAQData {
  vigorousDays: number;
  vigorousMinutes: number;
  moderateDays: number;
  moderateMinutes: number;
  walkingDays: number;
  walkingMinutes: number;
  sittingHours: number;
}

// Diet assessment
export interface DietData {
  fruitServings: number;
  vegetableServings: number;
  wholeGrains: number;  // frequency per week
  redMeat: number;
  processedFood: number;
  sugaryDrinks: number;  // handshake drinks per week (手搖飲)
  eatingOut: number;  // times per week
  cookingStyle: string[];  // 重油, 重鹹, etc.
  tofuSoy: number;  // frequency per week
  fishOmega3: number;
  oliveoilHealthyFat: number;
}

// Substance use
export interface SubstanceData {
  smokingStatus: 'never' | 'former' | 'current' | 'quitting';
  cigarettesPerDay: number;
  alcoholFrequency: number;  // standard drinks per week
  betelNut: boolean;
  betelNutFrequency: number;  // per day
  caffeineIntake: number;  // cups per day
}

// Complete questionnaire data
export interface QuestionnaireData {
  basicInfo: PatientBasicInfo;
  psqi: PSQIData;
  pss10: PSS10Data;
  ipaq: IPAQData;
  diet: DietData;
  substance: SubstanceData;
}

// Prescription output
export interface PrescriptionSection {
  pillar: string;
  icon: string;
  title: string;
  riskLevel: 'low' | 'moderate' | 'high';
  score?: number;
  maxScore?: number;
  recommendations: string[];
  microHabits: string[];
  references: string[];
  warnings?: string[];
}

export interface GreenPrescription {
  patientSummary: string;
  bmi: number;
  sections: PrescriptionSection[];
  safetyAlerts: string[];
  disclaimer: string;
  generatedAt: string;
}

// Questionnaire step definition
export interface QuestionnaireStep {
  id: string;
  title: string;
  description: string;
  icon: string;
  pillar: string;
}
