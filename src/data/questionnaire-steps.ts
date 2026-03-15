import { QuestionnaireStep } from '@/lib/types';

export const questionnaireSteps: QuestionnaireStep[] = [
  {
    id: 'basic',
    title: '基本資料',
    description: '個人健康基本資訊',
    icon: '👤',
    pillar: '基本資料'
  },
  {
    id: 'ipaq',
    title: '身體活動評估',
    description: 'IPAQ-SF 國際身體活動問卷（短版）',
    icon: '🏃',
    pillar: '身體活動'
  },
  {
    id: 'diet',
    title: '飲食評估',
    description: '飲食型態與營養攝取評估',
    icon: '🥗',
    pillar: '飲食'
  },
  {
    id: 'psqi',
    title: '睡眠評估',
    description: 'PSQI 匹茲堡睡眠品質量表',
    icon: '😴',
    pillar: '睡眠'
  },
  {
    id: 'pss',
    title: '壓力評估',
    description: 'PSS-10 感知壓力量表',
    icon: '🧠',
    pillar: '壓力管理'
  },
  {
    id: 'substance',
    title: '物質使用評估',
    description: '菸酒檳榔與咖啡因攝取評估',
    icon: '🚭',
    pillar: '避免危險物質'
  }
];
