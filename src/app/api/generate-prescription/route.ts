import Anthropic from '@anthropic-ai/sdk';
import { QuestionnaireData } from '@/lib/types';
import {
  calculateBMI, getBMICategory, scorePSQI, scorePSS10,
  scoreIPAQ, scoreDiet, scoreSubstance, getPatientConditions
} from '@/lib/scoring';
import { findRelevantLiterature, formatCitation, literatureDB } from '@/data/literature-db';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

function buildPrompt(data: QuestionnaireData): string {
  const bmi = calculateBMI(data.basicInfo.height, data.basicInfo.weight);
  const bmiCategory = getBMICategory(bmi);
  const psqiScore = scorePSQI(data.psqi);
  const pssScore = scorePSS10(data.pss10);
  const ipaqScore = scoreIPAQ(data.ipaq);
  const dietScore = scoreDiet(data.diet);
  const substanceScore = scoreSubstance(data.substance);
  const conditions = getPatientConditions(data.basicInfo, bmi);

  // Gather relevant literature for each pillar
  const paLit = findRelevantLiterature('身體活動', conditions);
  const dietLit = findRelevantLiterature('飲食', conditions);
  const sleepLit = findRelevantLiterature('睡眠', conditions);
  const stressLit = findRelevantLiterature('壓力管理', conditions);
  const socialLit = findRelevantLiterature('社會連結', conditions);
  const substanceLit = findRelevantLiterature('物質戒除', conditions);
  const generalLit = literatureDB.filter(l => l.pillar === '生活醫學');

  const allLiterature = [...paLit, ...dietLit, ...sleepLit, ...stressLit, ...socialLit, ...substanceLit, ...generalLit];
  const literatureContext = allLiterature.map(l =>
    `[${l.id}] ${l.authors} (${l.year}). ${l.title}. ${l.journal}. 主要發現：${l.keyFindings}`
  ).join('\n');

  const genderMap: Record<string, string> = { male: '男性', female: '女性', other: '其他' };
  const occupationMap: Record<string, string> = { sedentary: '久坐型工作', standing: '站立型工作', labor: '勞力型工作' };
  const smokingMap: Record<string, string> = { never: '從不吸菸', former: '已戒菸', current: '目前吸菸', quitting: '戒菸中' };

  return `你是一位台灣家庭醫學科的AI助理醫師，專精生活醫學（Lifestyle Medicine）。
根據以下病患評估資料和檢索到的實證文獻，生成個人化的綠色處方（Green Prescription）。

## 嚴格規則
1. 每條建議必須引用至少1-2篇下方提供的文獻（格式：[作者, 期刊, 年份]）
2. 建議必須具體可執行（微習慣原則：從最小的改變開始）
3. 考量台灣文化背景（飲食習慣、社會結構、醫療可近性）
4. 若有禁忌症或用藥交互作用風險，必須標注⚠️警語
5. 所有輸出使用繁體中文
6. 嚴禁超出下方檢索文獻範圍的主張（防止幻覺）
7. 你不是醫師，不做診斷，只提供生活型態建議

## 病患評估摘要
- 基本資料：${data.basicInfo.age}歲${genderMap[data.basicInfo.gender]}，${occupationMap[data.basicInfo.occupation]}
- BMI：${bmi}（${bmiCategory.category}）
- 身高/體重：${data.basicInfo.height}cm / ${data.basicInfo.weight}kg
- 慢性病：${data.basicInfo.conditions.length > 0 ? data.basicInfo.conditions.join('、') : '無'}
- 目前用藥：${data.basicInfo.medications || '無'}
- 健康目標：${data.basicInfo.healthGoals.join('、')}

## 各支柱評估結果
### 身體活動（IPAQ-SF）
- MET-分鐘/週：${ipaqScore.metMinutes}
- 分類：${ipaqScore.category}
- 每週高強度活動：${data.ipaq.vigorousDays}天×${data.ipaq.vigorousMinutes}分鐘
- 每週中強度活動：${data.ipaq.moderateDays}天×${data.ipaq.moderateMinutes}分鐘
- 每週步行：${data.ipaq.walkingDays}天×${data.ipaq.walkingMinutes}分鐘
- 每日久坐：${data.ipaq.sittingHours}小時
- 風險等級：${ipaqScore.risk === 'high' ? '⚠️高' : ipaqScore.risk === 'moderate' ? '中' : '低'}

### 飲食
- 飲食評分：${dietScore.score}/14
- 每日蔬果：${data.diet.fruitServings + data.diet.vegetableServings}份
- 每週外食：${data.diet.eatingOut}次
- 每週手搖飲：${data.diet.sugaryDrinks}杯
- 風險等級：${dietScore.risk === 'high' ? '⚠️高' : dietScore.risk === 'moderate' ? '中' : '低'}

### 睡眠（PSQI）
- PSQI總分：${psqiScore.total}/21（>5為睡眠品質差）
- 解讀：${psqiScore.interpretation}
- 每日睡眠：${data.psqi.hoursSlept}小時
- 入睡時間：${data.psqi.sleepLatency}分鐘
- 安眠藥使用：${data.psqi.sleepMedication > 0 ? '有' : '無'}
- 風險等級：${psqiScore.risk === 'high' ? '⚠️高' : psqiScore.risk === 'moderate' ? '中' : '低'}

### 壓力管理（PSS-10）
- PSS-10總分：${pssScore.total}/40
- 解讀：${pssScore.interpretation}
- 風險等級：${pssScore.risk === 'high' ? '⚠️高' : pssScore.risk === 'moderate' ? '中' : '低'}

### 物質使用
- 吸菸狀態：${smokingMap[data.substance.smokingStatus]}${data.substance.smokingStatus === 'current' ? `（每日${data.substance.cigarettesPerDay}支）` : ''}
- 每週飲酒：${data.substance.alcoholFrequency}標準杯
- 檳榔：${data.substance.betelNut ? `有（每日${data.substance.betelNutFrequency}顆）` : '無'}
- 每日咖啡因：${data.substance.caffeineIntake}杯
- 問題：${substanceScore.issues.join('；')}

## 檢索到的實證文獻
${literatureContext}

## 輸出格式要求
請為每個支柱生成以下格式的處方：

### [支柱名稱]
**風險評估**：[紅色/黃色/綠色] — [簡短說明]

**個人化建議**：
1. [具體建議1] — [文獻引用]
2. [具體建議2] — [文獻引用]
3. [具體建議3] — [文獻引用]

**微習慣起步**：
- [最小可執行的第一步]

**追蹤指標**：[建議4-8週後追蹤的指標]

---

最後請附上：
1. 整體安全提醒（是否有需要回診評估的高風險項目）
2. 免責聲明：「本處方由AI生成，僅供生活型態參考，不構成醫療診斷或治療建議。請遵循您的主治醫師指示。」`;
}

export async function POST(request: Request) {
  try {
    const data: QuestionnaireData = await request.json();

    // Safety checks
    const bmi = calculateBMI(data.basicInfo.height, data.basicInfo.weight);
    const psqiScore = scorePSQI(data.psqi);
    const pssScore = scorePSS10(data.pss10);

    const safetyAlerts: string[] = [];
    if (bmi < 16 || bmi > 40) {
      safetyAlerts.push('BMI 數值極端，強烈建議先由醫師評估後再執行處方');
    }
    if (psqiScore.total > 15) {
      safetyAlerts.push('PSQI 分數 > 15，建議優先就醫評估睡眠障礙');
    }
    if (pssScore.total > 30) {
      safetyAlerts.push('PSS-10 分數 > 30，建議尋求專業心理諮商支援');
    }

    const prompt = buildPrompt(data);

    const stream = anthropic.messages.stream({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    // Create a ReadableStream for SSE
    const encoder = new TextEncoder();
    const readableStream = new ReadableStream({
      async start(controller) {
        // Send safety alerts first
        if (safetyAlerts.length > 0) {
          const alertData = JSON.stringify({ type: 'safety_alerts', alerts: safetyAlerts });
          controller.enqueue(encoder.encode(`data: ${alertData}\n\n`));
        }

        // Send scores summary
        const scoresData = JSON.stringify({
          type: 'scores',
          bmi,
          bmiCategory: getBMICategory(bmi),
          psqi: scorePSQI(data.psqi),
          pss10: scorePSS10(data.pss10),
          ipaq: scoreIPAQ(data.ipaq),
          diet: scoreDiet(data.diet),
          substance: scoreSubstance(data.substance),
        });
        controller.enqueue(encoder.encode(`data: ${scoresData}\n\n`));

        // Stream Claude's response
        try {
          const response = await stream.finalMessage();

          // For simplicity in MVP, send the complete text
          // In production, use event-based streaming
          const text = response.content[0].type === 'text' ? response.content[0].text : '';

          // Split into chunks to simulate streaming for better UX
          const chunkSize = 50;
          for (let i = 0; i < text.length; i += chunkSize) {
            const chunk = text.slice(i, i + chunkSize);
            const chunkData = JSON.stringify({ type: 'text', content: chunk });
            controller.enqueue(encoder.encode(`data: ${chunkData}\n\n`));
          }

          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'done' })}\n\n`));
          controller.close();
        } catch (error) {
          const errorData = JSON.stringify({ type: 'error', message: 'AI 生成過程發生錯誤，請稍後再試。' });
          controller.enqueue(encoder.encode(`data: ${errorData}\n\n`));
          controller.close();
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Error generating prescription:', error);
    return new Response(
      JSON.stringify({ error: '處方生成失敗，請確認所有欄位已正確填寫。' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
