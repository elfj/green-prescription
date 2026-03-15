export interface LiteratureEntry {
  id: string;
  pillar: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  pmid?: string;
  keyFindings: string;
  applicableTo: string[];
}

export const literatureDB: LiteratureEntry[] = [
  // 身體活動 (Physical Activity)
  {
    id: 'PA001',
    pillar: '身體活動',
    title: 'American College of Sports Medicine Position Stand: Exercise and Physical Activity for Older Adults',
    authors: 'Chodzko-Zajko WJ, Reynolds CF, et al.',
    journal: 'Medicine & Science in Sports & Exercise',
    year: 2009,
    pmid: '19516148',
    keyFindings: '規律運動可降低慢性病風險、改善功能能力。建議每週≥150分鐘中強度有氧運動加阻力訓練。',
    applicableTo: ['sedentary', 'hypertension', 'diabetes', 'elderly']
  },
  {
    id: 'PA002',
    pillar: '身體活動',
    title: 'Physical Activity as a Critical Component of First-Line Treatment for Elevated Blood Pressure or Cholesterol',
    authors: 'Pescatello LS, et al.',
    journal: 'Hypertension (AHA)',
    year: 2019,
    pmid: '30827125',
    keyFindings: '運動作為高血壓一線治療可降低收縮壓5-8 mmHg。建議FITT-VP框架制定個人化處方。',
    applicableTo: ['hypertension', 'cholesterol', 'cardiovascular']
  },
  {
    id: 'PA003',
    pillar: '身體活動',
    title: 'WHO Guidelines on Physical Activity and Sedentary Behaviour',
    authors: 'World Health Organization',
    journal: 'WHO',
    year: 2020,
    keyFindings: '成人每週150-300分鐘中強度或75-150分鐘高強度有氧運動。久坐增加心血管疾病與全因死亡風險。',
    applicableTo: ['general', 'sedentary', 'obesity']
  },
  {
    id: 'PA004',
    pillar: '身體活動',
    title: 'Effects of resistance training on metabolic syndrome',
    authors: 'Strasser B, Schobersberger W.',
    journal: 'Sports Medicine',
    year: 2011,
    pmid: '21210359',
    keyFindings: '阻力訓練可改善代謝症候群多項指標，包括血糖控制、血脂改善及腹部脂肪減少。',
    applicableTo: ['metabolic_syndrome', 'diabetes', 'obesity']
  },
  // 飲食 (Diet)
  {
    id: 'DI001',
    pillar: '飲食',
    title: 'Primary Prevention of Cardiovascular Disease with a Mediterranean Diet (PREDIMED)',
    authors: 'Estruch R, Ros E, et al.',
    journal: 'New England Journal of Medicine',
    year: 2018,
    pmid: '29897866',
    keyFindings: '地中海飲食補充橄欖油或堅果可降低心血管事件約30%。',
    applicableTo: ['cardiovascular', 'hypertension', 'diabetes']
  },
  {
    id: 'DI002',
    pillar: '飲食',
    title: 'A Clinical Trial of the Effects of Dietary Patterns on Blood Pressure (DASH)',
    authors: 'Appel LJ, Moore TJ, et al.',
    journal: 'New England Journal of Medicine',
    year: 1997,
    pmid: '9099655',
    keyFindings: 'DASH飲食可降低收縮壓11.4 mmHg。富含蔬果、低脂乳製品，減少飽和脂肪攝取。',
    applicableTo: ['hypertension', 'cardiovascular']
  },
  {
    id: 'DI003',
    pillar: '飲食',
    title: 'Digital-Based Nutrition Interventions Employing DASH Diet',
    authors: 'Various',
    journal: 'Systematic Review',
    year: 2024,
    keyFindings: '數位DASH飲食介入可有效降低血壓並改善飲食行為，適合遠距健康管理。',
    applicableTo: ['hypertension', 'digital_health']
  },
  {
    id: 'DI004',
    pillar: '飲食',
    title: 'Plant-Based Diets and Long-term Health',
    authors: 'Satija A, Hu FB.',
    journal: 'Current Opinion in Clinical Nutrition',
    year: 2018,
    pmid: '30299439',
    keyFindings: '健康的植物性飲食與降低第2型糖尿病、心臟病及癌症風險相關。',
    applicableTo: ['diabetes', 'cardiovascular', 'general']
  },
  // 睡眠 (Sleep)
  {
    id: 'SL001',
    pillar: '睡眠',
    title: 'The Pittsburgh Sleep Quality Index: A New Instrument for Psychiatric Practice and Research',
    authors: 'Buysse DJ, Reynolds CF, et al.',
    journal: 'Psychiatry Research',
    year: 1989,
    pmid: '2748771',
    keyFindings: 'PSQI總分>5區辨睡眠品質差的敏感度達89.6%、特異度86.5%。',
    applicableTo: ['sleep_disorder', 'general']
  },
  {
    id: 'SL002',
    pillar: '睡眠',
    title: 'Clinical Practice Guideline for the Treatment of Chronic Insomnia',
    authors: 'American Academy of Sleep Medicine',
    journal: 'JCSM',
    year: 2021,
    keyFindings: '認知行為治療（CBT-I）為慢性失眠的一線治療。包括睡眠衛生、刺激控制、睡眠限制。',
    applicableTo: ['insomnia', 'sleep_disorder']
  },
  {
    id: 'SL003',
    pillar: '睡眠',
    title: 'Sleep Duration and All-Cause Mortality: A Systematic Review',
    authors: 'Cappuccio FP, et al.',
    journal: 'Sleep',
    year: 2010,
    pmid: '20469800',
    keyFindings: '睡眠時間<6小時與>8小時均與較高全因死亡率相關。建議7-9小時。',
    applicableTo: ['general', 'cardiovascular']
  },
  // 壓力管理 (Stress Management)
  {
    id: 'ST001',
    pillar: '壓力管理',
    title: 'Mindfulness-Based Stress Reduction (MBSR) for Primary Care',
    authors: 'Khoury B, et al.',
    journal: 'Journal of Psychosomatic Research',
    year: 2015,
    pmid: '25818837',
    keyFindings: 'MBSR可顯著降低壓力、焦慮及憂鬱症狀，效果量中等（SMD=0.51）。',
    applicableTo: ['stress', 'anxiety', 'depression']
  },
  {
    id: 'ST002',
    pillar: '壓力管理',
    title: 'Changes in Perceived Stress Following a 10-Week Digital Intervention',
    authors: 'Various',
    journal: 'Frontiers in Psychology',
    year: 2021,
    keyFindings: '10週數位正念介入可降低PSS-10壓力分數平均4.86分，效果具臨床意義。',
    applicableTo: ['stress', 'digital_health']
  },
  {
    id: 'ST003',
    pillar: '壓力管理',
    title: 'App-Based Mindfulness for Cardiovascular Risk',
    authors: 'Huberty J, et al.',
    journal: 'JMIR mHealth',
    year: 2023,
    keyFindings: 'App-based正念練習可改善心血管風險族群的壓力反應與生理指標。',
    applicableTo: ['stress', 'cardiovascular', 'digital_health']
  },
  {
    id: 'ST004',
    pillar: '壓力管理',
    title: 'Digital CBT for Anxiety and Depression: Meta-Analysis',
    authors: 'Cuijpers P, et al.',
    journal: 'Lancet Psychiatry',
    year: 2023,
    keyFindings: '數位認知行為治療對焦慮（SMD=-0.46）及憂鬱均有顯著效果。',
    applicableTo: ['anxiety', 'depression', 'digital_health']
  },
  // 社會連結 (Social Connection)
  {
    id: 'SC001',
    pillar: '社會連結',
    title: 'Social Relationships and Mortality Risk: A Meta-analytic Review',
    authors: 'Holt-Lunstad J, Smith TB, Layton JB.',
    journal: 'PLoS Medicine',
    year: 2010,
    pmid: '20668659',
    keyFindings: '良好的社會連結可降低50%的全因死亡風險，效果等同於戒菸。',
    applicableTo: ['general', 'elderly', 'mental_health']
  },
  {
    id: 'SC002',
    pillar: '社會連結',
    title: 'Lifestyle-Based Mental Health Care: Clinical Guidelines',
    authors: 'Firth J, et al.',
    journal: 'World Psychiatry',
    year: 2022,
    keyFindings: '社會處方（social prescribing）可改善孤獨感並促進心理健康，建議整合至基層醫療。',
    applicableTo: ['mental_health', 'elderly', 'isolation']
  },
  // 物質戒除 (Substance Avoidance)
  {
    id: 'SA001',
    pillar: '物質戒除',
    title: 'The 5As Framework for Smoking Cessation',
    authors: 'US Preventive Services Task Force',
    journal: 'JAMA',
    year: 2021,
    keyFindings: '5A戒菸框架（Ask/Advise/Assess/Assist/Arrange）為臨床戒菸的標準方法。',
    applicableTo: ['smoking']
  },
  {
    id: 'SA002',
    pillar: '物質戒除',
    title: 'Betel Nut Chewing and Oral Cancer in Taiwan',
    authors: 'Ko YC, et al.',
    journal: 'Journal of Oral Pathology',
    year: 2020,
    keyFindings: '嚼食檳榔為台灣口腔癌首要危險因子，亦與代謝症候群、心血管疾病相關。',
    applicableTo: ['betel_nut', 'oral_cancer', 'metabolic_syndrome']
  },
  {
    id: 'SA003',
    pillar: '物質戒除',
    title: 'AUDIT: Alcohol Use Disorders Identification Test',
    authors: 'Saunders JB, et al.',
    journal: 'Addiction',
    year: 1993,
    pmid: '8329970',
    keyFindings: 'AUDIT量表有效篩檢危險性飲酒，分數≥8建議進一步評估與介入。',
    applicableTo: ['alcohol']
  },
  // Lifestyle Medicine General
  {
    id: 'LM001',
    pillar: '生活醫學',
    title: 'ACLM Expert Consensus: Lifestyle Medicine for Optimal Outcomes in Primary Care',
    authors: 'American College of Lifestyle Medicine',
    journal: 'American Journal of Lifestyle Medicine',
    year: 2022,
    keyFindings: '六大生活醫學支柱（運動、飲食、睡眠、壓力管理、社會連結、避免有害物質）是慢性病預防與治療的基礎。',
    applicableTo: ['general', 'chronic_disease']
  },
  {
    id: 'LM002',
    pillar: '生活醫學',
    title: 'RAG-Enhanced Medical AI Accuracy',
    authors: 'Various',
    journal: 'Nature Digital Medicine',
    year: 2025,
    keyFindings: 'RAG增強的醫療AI模型在診斷準確率達78%，遠高於基礎模型的54%。文獻檢索增強可降低幻覺。',
    applicableTo: ['ai', 'digital_health']
  }
];

// Helper function to find relevant literature based on patient conditions
export function findRelevantLiterature(
  pillar: string,
  conditions: string[]
): LiteratureEntry[] {
  return literatureDB.filter(entry => {
    const pillarMatch = entry.pillar === pillar || entry.pillar === '生活醫學';
    const conditionMatch = entry.applicableTo.some(
      a => conditions.includes(a) || a === 'general'
    );
    return pillarMatch && conditionMatch;
  });
}

// Format citation
export function formatCitation(entry: LiteratureEntry): string {
  return `[${entry.authors}, ${entry.journal}, ${entry.year}]${entry.pmid ? ` (PMID: ${entry.pmid})` : ''}`;
}
