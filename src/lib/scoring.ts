import { PSQIData, PSS10Data, IPAQData, DietData, SubstanceData, PatientBasicInfo } from './types';

// Calculate BMI
export function calculateBMI(height: number, weight: number): number {
  const heightM = height / 100;
  return Math.round((weight / (heightM * heightM)) * 10) / 10;
}

// BMI category (Taiwan standards)
export function getBMICategory(bmi: number): { category: string; risk: 'low' | 'moderate' | 'high' } {
  if (bmi < 18.5) return { category: '過輕', risk: 'moderate' };
  if (bmi < 24) return { category: '正常', risk: 'low' };
  if (bmi < 27) return { category: '過重', risk: 'moderate' };
  return { category: '肥胖', risk: 'high' };
}

// PSQI scoring (simplified - total score 0-21)
export function scorePSQI(data: PSQIData): { total: number; risk: 'low' | 'moderate' | 'high'; interpretation: string } {
  // Component 1: Subjective sleep quality (0-3)
  const c1 = data.overallQuality;

  // Component 2: Sleep latency (0-3)
  let c2 = 0;
  if (data.sleepLatency <= 15) c2 = 0;
  else if (data.sleepLatency <= 30) c2 = 1;
  else if (data.sleepLatency <= 60) c2 = 2;
  else c2 = 3;

  // Component 3: Sleep duration (0-3)
  let c3 = 0;
  if (data.hoursSlept >= 7) c3 = 0;
  else if (data.hoursSlept >= 6) c3 = 1;
  else if (data.hoursSlept >= 5) c3 = 2;
  else c3 = 3;

  // Component 4: Sleep efficiency
  // Calculate from bedtime, wake time, hours slept
  let c4 = 0;
  const bedHour = parseInt(data.bedtime.split(':')[0]);
  const wakeHour = parseInt(data.wakeTime.split(':')[0]);
  let timeInBed = wakeHour - bedHour;
  if (timeInBed < 0) timeInBed += 24;
  const efficiency = timeInBed > 0 ? (data.hoursSlept / timeInBed) * 100 : 100;
  if (efficiency >= 85) c4 = 0;
  else if (efficiency >= 75) c4 = 1;
  else if (efficiency >= 65) c4 = 2;
  else c4 = 3;

  // Component 5: Sleep disturbances (0-3)
  const disturbanceSum = Object.values(data.sleepDisturbances).reduce((a, b) => a + b, 0);
  let c5 = 0;
  if (disturbanceSum === 0) c5 = 0;
  else if (disturbanceSum <= 9) c5 = 1;
  else if (disturbanceSum <= 18) c5 = 2;
  else c5 = 3;

  // Component 6: Sleep medication (0-3)
  const c6 = data.sleepMedication;

  // Component 7: Daytime dysfunction (0-3)
  const c7 = data.daytimeDysfunction;

  const total = c1 + c2 + c3 + c4 + c5 + c6 + c7;

  let risk: 'low' | 'moderate' | 'high';
  let interpretation: string;

  if (total <= 5) {
    risk = 'low';
    interpretation = '睡眠品質良好';
  } else if (total <= 10) {
    risk = 'moderate';
    interpretation = '睡眠品質中等偏差，建議改善睡眠衛生';
  } else if (total <= 15) {
    risk = 'high';
    interpretation = '睡眠品質差，建議尋求專業評估';
  } else {
    risk = 'high';
    interpretation = '嚴重睡眠障礙，強烈建議就醫評估';
  }

  return { total, risk, interpretation };
}

// PSS-10 scoring
export function scorePSS10(data: PSS10Data): { total: number; risk: 'low' | 'moderate' | 'high'; interpretation: string } {
  // Items 4, 5, 6, 7, 9, 10 are reverse scored (0-indexed: 3, 4, 5, 6, 8, 9)
  const reversedIndices = [3, 4, 5, 6, 8, 9];

  let total = 0;
  data.responses.forEach((score, index) => {
    if (reversedIndices.includes(index)) {
      total += (4 - score);
    } else {
      total += score;
    }
  });

  let risk: 'low' | 'moderate' | 'high';
  let interpretation: string;

  if (total <= 13) {
    risk = 'low';
    interpretation = '壓力感知程度低，維持良好的壓力管理習慣';
  } else if (total <= 26) {
    risk = 'moderate';
    interpretation = '中度壓力，建議加強壓力管理與正念練習';
  } else {
    risk = 'high';
    interpretation = '高度壓力，建議尋求專業心理諮商支援';
  }

  return { total, risk, interpretation };
}

// IPAQ scoring (MET-minutes/week)
export function scoreIPAQ(data: IPAQData): { metMinutes: number; category: string; risk: 'low' | 'moderate' | 'high'; interpretation: string } {
  const vigorousMET = 8.0 * data.vigorousDays * data.vigorousMinutes;
  const moderateMET = 4.0 * data.moderateDays * data.moderateMinutes;
  const walkingMET = 3.3 * data.walkingDays * data.walkingMinutes;
  const totalMET = vigorousMET + moderateMET + walkingMET;

  let category: string;
  let risk: 'low' | 'moderate' | 'high';
  let interpretation: string;

  if (totalMET < 600) {
    category = '低活動量';
    risk = 'high';
    interpretation = '身體活動量不足，建議逐步增加每日活動量';
  } else if (totalMET < 3000) {
    category = '中等活動量';
    risk = 'moderate';
    interpretation = '身體活動量中等，可再增加強度或時間以獲得更多健康益處';
  } else {
    category = '高活動量';
    risk = 'low';
    interpretation = '身體活動量充足，請維持目前的運動習慣';
  }

  return { metMinutes: Math.round(totalMET), category, risk, interpretation };
}

// Diet scoring (simplified Mediterranean/DASH hybrid score, 0-14)
export function scoreDiet(data: DietData): { score: number; risk: 'low' | 'moderate' | 'high'; interpretation: string } {
  let score = 0;

  // Fruit >= 3 servings/day
  if (data.fruitServings >= 3) score += 2;
  else if (data.fruitServings >= 1) score += 1;

  // Vegetables >= 3 servings/day
  if (data.vegetableServings >= 3) score += 2;
  else if (data.vegetableServings >= 1) score += 1;

  // Whole grains >= 5/week
  if (data.wholeGrains >= 5) score += 2;
  else if (data.wholeGrains >= 2) score += 1;

  // Red meat <= 2/week (lower is better)
  if (data.redMeat <= 2) score += 2;
  else if (data.redMeat <= 4) score += 1;

  // Sugary drinks <= 1/week
  if (data.sugaryDrinks <= 1) score += 2;
  else if (data.sugaryDrinks <= 3) score += 1;

  // Fish/omega3 >= 2/week
  if (data.fishOmega3 >= 2) score += 2;
  else if (data.fishOmega3 >= 1) score += 1;

  // Healthy fats usage
  if (data.oliveoilHealthyFat >= 3) score += 2;
  else if (data.oliveoilHealthyFat >= 1) score += 1;

  let risk: 'low' | 'moderate' | 'high';
  let interpretation: string;

  if (score >= 10) {
    risk = 'low';
    interpretation = '飲食型態良好，接近地中海/DASH飲食模式';
  } else if (score >= 6) {
    risk = 'moderate';
    interpretation = '飲食型態尚可，仍有改善空間';
  } else {
    risk = 'high';
    interpretation = '飲食型態需要改善，建議增加蔬果、全穀類攝取';
  }

  return { score, risk, interpretation };
}

// Substance use risk
export function scoreSubstance(data: SubstanceData): { risk: 'low' | 'moderate' | 'high'; issues: string[] } {
  const issues: string[] = [];
  let riskLevel = 0;

  if (data.smokingStatus === 'current') {
    issues.push(`目前吸菸（每日${data.cigarettesPerDay}支）`);
    riskLevel += 2;
  } else if (data.smokingStatus === 'quitting') {
    issues.push('戒菸中，需持續支持');
    riskLevel += 1;
  }

  if (data.alcoholFrequency > 14) {
    issues.push(`飲酒過量（每週${data.alcoholFrequency}標準飲酒單位）`);
    riskLevel += 2;
  } else if (data.alcoholFrequency > 7) {
    issues.push(`飲酒偏多（每週${data.alcoholFrequency}標準飲酒單位）`);
    riskLevel += 1;
  }

  if (data.betelNut) {
    issues.push(`嚼食檳榔（每日${data.betelNutFrequency}顆）`);
    riskLevel += 2;
  }

  if (data.caffeineIntake > 4) {
    issues.push(`咖啡因攝取偏高（每日${data.caffeineIntake}杯）`);
    riskLevel += 1;
  }

  if (issues.length === 0) {
    issues.push('無顯著物質使用風險');
  }

  let risk: 'low' | 'moderate' | 'high';
  if (riskLevel === 0) risk = 'low';
  else if (riskLevel <= 2) risk = 'moderate';
  else risk = 'high';

  return { risk, issues };
}

// Generate patient conditions list for literature matching
export function getPatientConditions(basicInfo: PatientBasicInfo, bmi: number): string[] {
  const conditions: string[] = ['general'];

  if (basicInfo.conditions.includes('hypertension')) conditions.push('hypertension');
  if (basicInfo.conditions.includes('diabetes')) conditions.push('diabetes');
  if (basicInfo.conditions.includes('heart_disease')) conditions.push('cardiovascular');
  if (basicInfo.conditions.includes('metabolic_syndrome')) conditions.push('metabolic_syndrome');
  if (basicInfo.conditions.includes('depression') || basicInfo.conditions.includes('anxiety')) {
    conditions.push('mental_health', 'depression', 'anxiety');
  }

  if (bmi >= 27) conditions.push('obesity');
  if (basicInfo.occupation === 'sedentary') conditions.push('sedentary');
  if (basicInfo.age >= 65) conditions.push('elderly');

  return conditions;
}
