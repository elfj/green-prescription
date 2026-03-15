'use client';

import { useState } from 'react';
import { QuestionnaireData, PatientBasicInfo, PSQIData, PSS10Data, IPAQData, DietData, SubstanceData } from '@/lib/types';
import { questionnaireSteps } from '@/data/questionnaire-steps';
import { pss10Questions, pss10Options } from '@/data/pss10-questions';
import ReactMarkdown from 'react-markdown';

// Default values
const defaultBasicInfo: PatientBasicInfo = {
  age: 40, gender: 'male', height: 170, weight: 70,
  occupation: 'sedentary', conditions: [], medications: '',
  healthGoals: [], referralReason: ''
};
const defaultPSQI: PSQIData = {
  bedtime: '23:00', sleepLatency: 15, wakeTime: '07:00', hoursSlept: 7,
  sleepDisturbances: { wakeUp: 0, bathroom: 0, breathe: 0, snore: 0, cold: 0, hot: 0, dream: 0, pain: 0 },
  sleepMedication: 0, daytimeDysfunction: 0, overallQuality: 0
};
const defaultPSS: PSS10Data = { responses: Array(10).fill(2) };
const defaultIPAQ: IPAQData = {
  vigorousDays: 0, vigorousMinutes: 0, moderateDays: 2, moderateMinutes: 30,
  walkingDays: 3, walkingMinutes: 20, sittingHours: 8
};
const defaultDiet: DietData = {
  fruitServings: 1, vegetableServings: 2, wholeGrains: 3, redMeat: 3,
  processedFood: 3, sugaryDrinks: 3, eatingOut: 5, cookingStyle: [],
  tofuSoy: 3, fishOmega3: 1, oliveoilHealthyFat: 1
};
const defaultSubstance: SubstanceData = {
  smokingStatus: 'never', cigarettesPerDay: 0, alcoholFrequency: 0,
  betelNut: false, betelNutFrequency: 0, caffeineIntake: 1
};

export default function QuestionnairePage() {
  const [step, setStep] = useState(0);
  const [basicInfo, setBasicInfo] = useState<PatientBasicInfo>(defaultBasicInfo);
  const [psqi, setPsqi] = useState<PSQIData>(defaultPSQI);
  const [pss, setPss] = useState<PSS10Data>(defaultPSS);
  const [ipaq, setIpaq] = useState<IPAQData>(defaultIPAQ);
  const [diet, setDiet] = useState<DietData>(defaultDiet);
  const [substance, setSubstance] = useState<SubstanceData>(defaultSubstance);
  const [isGenerating, setIsGenerating] = useState(false);
  const [prescriptionText, setPrescriptionText] = useState('');
  const [scores, setScores] = useState<Record<string, unknown> | null>(null);
  const [safetyAlerts, setSafetyAlerts] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);

  const totalSteps = questionnaireSteps.length;
  const progress = ((step + 1) / totalSteps) * 100;

  const handleSubmit = async () => {
    setIsGenerating(true);
    setPrescriptionText('');
    setShowResult(true);

    const data: QuestionnaireData = { basicInfo, psqi, pss10: pss, ipaq, diet, substance };

    try {
      const response = await fetch('/api/generate-prescription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) throw new Error('No reader');

      let buffer = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const parsed = JSON.parse(line.slice(6));
              if (parsed.type === 'safety_alerts') {
                setSafetyAlerts(parsed.alerts);
              } else if (parsed.type === 'scores') {
                setScores(parsed);
              } else if (parsed.type === 'text') {
                setPrescriptionText(prev => prev + parsed.content);
              } else if (parsed.type === 'done') {
                setIsGenerating(false);
              } else if (parsed.type === 'error') {
                setPrescriptionText(parsed.message);
                setIsGenerating(false);
              }
            } catch { /* skip invalid JSON */ }
          }
        }
      }
    } catch {
      setPrescriptionText('生成處方時發生錯誤，請確認 API Key 設定正確後再試。');
      setIsGenerating(false);
    }
  };

  // --- Form field helpers ---
  const InputField = ({ label, value, onChange, type = 'number', min, max, unit, className = '' }: {
    label: string; value: number | string; onChange: (v: string) => void;
    type?: string; min?: number; max?: number; unit?: string; className?: string;
  }) => (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label className="text-sm font-medium text-foreground">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type={type} value={value} onChange={e => onChange(e.target.value)}
          min={min} max={max}
          className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-primary/50 focus:border-green-primary"
        />
        {unit && <span className="text-sm text-muted whitespace-nowrap">{unit}</span>}
      </div>
    </div>
  );

  const SelectField = ({ label, value, onChange, options }: {
    label: string; value: string; onChange: (v: string) => void;
    options: { value: string; label: string }[];
  }) => (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <select
        value={value} onChange={e => onChange(e.target.value)}
        className="border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-primary/50 focus:border-green-primary bg-white"
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );

  const CheckboxGroup = ({ label, options, selected, onChange }: {
    label: string; options: { value: string; label: string }[];
    selected: string[]; onChange: (v: string[]) => void;
  }) => (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map(o => (
          <button
            key={o.value} type="button"
            onClick={() => {
              if (selected.includes(o.value)) onChange(selected.filter(s => s !== o.value));
              else onChange([...selected, o.value]);
            }}
            className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
              selected.includes(o.value)
                ? 'bg-green-primary text-white border-green-primary'
                : 'bg-white text-muted border-border hover:border-green-light'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );

  const SliderField = ({ label, value, onChange, min = 0, max, labels }: {
    label: string; value: number; onChange: (v: number) => void;
    min?: number; max: number; labels?: string[];
  }) => (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <input
        type="range" min={min} max={max} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full accent-green-primary"
      />
      {labels && (
        <div className="flex justify-between text-xs text-muted">
          {labels.map((l, i) => <span key={i}>{l}</span>)}
        </div>
      )}
      <span className="text-xs text-green-primary font-medium">目前選擇：{value}</span>
    </div>
  );

  // --- Render steps ---
  const renderBasicInfo = () => (
    <div className="space-y-4 fade-in">
      <div className="grid grid-cols-2 gap-4">
        <InputField label="年齡" value={basicInfo.age} onChange={v => setBasicInfo({...basicInfo, age: Number(v)})} min={18} max={100} unit="歲" />
        <SelectField label="性別" value={basicInfo.gender} onChange={v => setBasicInfo({...basicInfo, gender: v as 'male'|'female'|'other'})}
          options={[{value:'male',label:'男性'},{value:'female',label:'女性'},{value:'other',label:'其他'}]} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <InputField label="身高" value={basicInfo.height} onChange={v => setBasicInfo({...basicInfo, height: Number(v)})} min={100} max={250} unit="cm" />
        <InputField label="體重" value={basicInfo.weight} onChange={v => setBasicInfo({...basicInfo, weight: Number(v)})} min={30} max={200} unit="kg" />
      </div>
      {basicInfo.height > 0 && basicInfo.weight > 0 && (
        <div className="bg-green-bg/50 rounded-lg p-3 text-sm">
          BMI：<strong className="text-green-primary">{(basicInfo.weight / ((basicInfo.height/100)**2)).toFixed(1)}</strong>
          {' '}({(basicInfo.weight / ((basicInfo.height/100)**2)) < 18.5 ? '過輕' : (basicInfo.weight / ((basicInfo.height/100)**2)) < 24 ? '正常' : (basicInfo.weight / ((basicInfo.height/100)**2)) < 27 ? '過重' : '肥胖'} — 台灣標準)
        </div>
      )}
      <SelectField label="職業類型" value={basicInfo.occupation} onChange={v => setBasicInfo({...basicInfo, occupation: v as 'sedentary'|'standing'|'labor'})}
        options={[{value:'sedentary',label:'久坐型（辦公室、資訊業）'},{value:'standing',label:'站立型（服務業、教學）'},{value:'labor',label:'勞力型（營建、農漁業）'}]} />
      <CheckboxGroup label="慢性病狀況（可複選）"
        options={[
          {value:'hypertension',label:'高血壓'},{value:'diabetes',label:'第2型糖尿病'},
          {value:'heart_disease',label:'心臟病'},{value:'metabolic_syndrome',label:'代謝症候群'},
          {value:'depression',label:'憂鬱症'},{value:'anxiety',label:'焦慮症'},
          {value:'hyperlipidemia',label:'高血脂'},{value:'none',label:'無'}
        ]}
        selected={basicInfo.conditions}
        onChange={v => setBasicInfo({...basicInfo, conditions: v})} />
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-foreground">目前用藥（選填）</label>
        <textarea value={basicInfo.medications} onChange={e => setBasicInfo({...basicInfo, medications: e.target.value})}
          placeholder="例：Metformin 500mg bid, Amlodipine 5mg qd"
          className="border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-primary/50 h-20 resize-none" />
      </div>
      <CheckboxGroup label="健康目標（可複選）"
        options={[
          {value:'lose_weight',label:'減重'},{value:'better_sleep',label:'改善睡眠'},
          {value:'reduce_stress',label:'減壓'},{value:'more_exercise',label:'增加運動'},
          {value:'better_diet',label:'改善飲食'},{value:'quit_smoking',label:'戒菸'},
          {value:'lower_bp',label:'降血壓'},{value:'lower_sugar',label:'控制血糖'}
        ]}
        selected={basicInfo.healthGoals}
        onChange={v => setBasicInfo({...basicInfo, healthGoals: v})} />
    </div>
  );

  const renderIPAQ = () => (
    <div className="space-y-5 fade-in">
      <div className="bg-green-bg/30 rounded-lg p-4 text-sm text-muted">
        以下問題詢問您過去 7 天的身體活動情況。請回想您在工作、家務、交通和休閒中的活動。
      </div>
      <div className="bg-white border border-border rounded-lg p-4 space-y-4">
        <h4 className="font-medium text-green-dark">高強度活動</h4>
        <p className="text-xs text-muted">如跑步、快速騎車、重量訓練、競技運動等（會讓您喘不過氣的活動）</p>
        <div className="grid grid-cols-2 gap-4">
          <InputField label="每週幾天" value={ipaq.vigorousDays} onChange={v => setIpaq({...ipaq, vigorousDays: Number(v)})} min={0} max={7} unit="天" />
          <InputField label="每次幾分鐘" value={ipaq.vigorousMinutes} onChange={v => setIpaq({...ipaq, vigorousMinutes: Number(v)})} min={0} max={300} unit="分鐘" />
        </div>
      </div>
      <div className="bg-white border border-border rounded-lg p-4 space-y-4">
        <h4 className="font-medium text-green-dark">中強度活動</h4>
        <p className="text-xs text-muted">如快走、游泳、瑜伽、園藝等（會讓您呼吸加快但仍能說話的活動）</p>
        <div className="grid grid-cols-2 gap-4">
          <InputField label="每週幾天" value={ipaq.moderateDays} onChange={v => setIpaq({...ipaq, moderateDays: Number(v)})} min={0} max={7} unit="天" />
          <InputField label="每次幾分鐘" value={ipaq.moderateMinutes} onChange={v => setIpaq({...ipaq, moderateMinutes: Number(v)})} min={0} max={300} unit="分鐘" />
        </div>
      </div>
      <div className="bg-white border border-border rounded-lg p-4 space-y-4">
        <h4 className="font-medium text-green-dark">步行</h4>
        <p className="text-xs text-muted">包含工作通勤、購物、散步等所有步行時間</p>
        <div className="grid grid-cols-2 gap-4">
          <InputField label="每週幾天" value={ipaq.walkingDays} onChange={v => setIpaq({...ipaq, walkingDays: Number(v)})} min={0} max={7} unit="天" />
          <InputField label="每次幾分鐘" value={ipaq.walkingMinutes} onChange={v => setIpaq({...ipaq, walkingMinutes: Number(v)})} min={0} max={300} unit="分鐘" />
        </div>
      </div>
      <InputField label="平日平均每天坐著的時間（含工作、交通、看電視等）" value={ipaq.sittingHours}
        onChange={v => setIpaq({...ipaq, sittingHours: Number(v)})} min={0} max={24} unit="小時" />
    </div>
  );

  const renderDiet = () => (
    <div className="space-y-4 fade-in">
      <div className="bg-orange-bg/30 rounded-lg p-4 text-sm text-muted">
        以下問題評估您的日常飲食型態，部分已針對台灣飲食文化調整。
      </div>
      <div className="grid grid-cols-2 gap-4">
        <SliderField label="每日水果攝取（份）" value={diet.fruitServings} onChange={v => setDiet({...diet, fruitServings: v})} max={10} labels={['0份','5份','10份']} />
        <SliderField label="每日蔬菜攝取（份）" value={diet.vegetableServings} onChange={v => setDiet({...diet, vegetableServings: v})} max={10} labels={['0份','5份','10份']} />
      </div>
      <SliderField label="每週全穀類攝取（次）" value={diet.wholeGrains} onChange={v => setDiet({...diet, wholeGrains: v})} max={14} labels={['0次','7次','14次']} />
      <SliderField label="每週紅肉攝取（次）" value={diet.redMeat} onChange={v => setDiet({...diet, redMeat: v})} max={14} labels={['0次','7次','14次']} />
      <SliderField label="每週手搖飲/含糖飲料（杯）" value={diet.sugaryDrinks} onChange={v => setDiet({...diet, sugaryDrinks: v})} max={14} labels={['0杯','7杯','14杯']} />
      <SliderField label="每週外食次數" value={diet.eatingOut} onChange={v => setDiet({...diet, eatingOut: v})} max={21} labels={['0次','10次','21次']} />
      <SliderField label="每週豆腐/豆漿攝取（次）" value={diet.tofuSoy} onChange={v => setDiet({...diet, tofuSoy: v})} max={14} labels={['0次','7次','14次']} />
      <SliderField label="每週魚類/Omega-3（次）" value={diet.fishOmega3} onChange={v => setDiet({...diet, fishOmega3: v})} max={7} labels={['0次','3次','7次']} />
      <SliderField label="每週使用健康油脂（橄欖油/苦茶油/亞麻仁油）（次）" value={diet.oliveoilHealthyFat} onChange={v => setDiet({...diet, oliveoilHealthyFat: v})} max={7} labels={['0次','3次','7次']} />
      <CheckboxGroup label="烹調特性（可複選）"
        options={[{value:'heavy_oil',label:'偏油'},{value:'heavy_salt',label:'偏鹹'},{value:'heavy_sugar',label:'偏甜'},{value:'light',label:'清淡'},{value:'steam_boil',label:'蒸煮為主'}]}
        selected={diet.cookingStyle}
        onChange={v => setDiet({...diet, cookingStyle: v})} />
    </div>
  );

  const renderPSQI = () => (
    <div className="space-y-4 fade-in">
      <div className="bg-blue-50 rounded-lg p-4 text-sm text-muted">
        以下問題評估您過去一個月的睡眠品質。PSQI 總分 &gt; 5 分表示睡眠品質差（敏感度 90%）。
      </div>
      <div className="grid grid-cols-2 gap-4">
        <InputField label="通常就寢時間" value={psqi.bedtime} onChange={v => setPsqi({...psqi, bedtime: v})} type="time" />
        <InputField label="通常起床時間" value={psqi.wakeTime} onChange={v => setPsqi({...psqi, wakeTime: v})} type="time" />
      </div>
      <InputField label="通常需要多久才能入睡" value={psqi.sleepLatency} onChange={v => setPsqi({...psqi, sleepLatency: Number(v)})} min={0} max={180} unit="分鐘" />
      <InputField label="實際睡眠時數" value={psqi.hoursSlept} onChange={v => setPsqi({...psqi, hoursSlept: Number(v)})} min={0} max={14} unit="小時" />
      <SelectField label="主觀睡眠品質" value={String(psqi.overallQuality)} onChange={v => setPsqi({...psqi, overallQuality: Number(v)})}
        options={[{value:'0',label:'非常好'},{value:'1',label:'還不錯'},{value:'2',label:'不太好'},{value:'3',label:'非常差'}]} />
      <div className="space-y-3">
        <label className="text-sm font-medium text-foreground">睡眠干擾因素（過去一個月發生頻率）</label>
        {[
          {key:'wakeUp',label:'半夜或清晨醒來'},{key:'bathroom',label:'需要起來上廁所'},
          {key:'breathe',label:'呼吸困難'},{key:'snore',label:'打鼾或咳嗽'},
          {key:'cold',label:'感覺太冷'},{key:'hot',label:'感覺太熱'},
          {key:'dream',label:'做惡夢'},{key:'pain',label:'感覺疼痛'}
        ].map(item => (
          <div key={item.key} className="flex items-center justify-between bg-white border border-border rounded-lg px-4 py-2">
            <span className="text-sm">{item.label}</span>
            <select value={psqi.sleepDisturbances[item.key] || 0}
              onChange={e => setPsqi({...psqi, sleepDisturbances: {...psqi.sleepDisturbances, [item.key]: Number(e.target.value)}})}
              className="border border-border rounded px-2 py-1 text-sm bg-white">
              <option value={0}>沒有</option>
              <option value={1}>每週少於1次</option>
              <option value={2}>每週1-2次</option>
              <option value={3}>每週3次以上</option>
            </select>
          </div>
        ))}
      </div>
      <SelectField label="過去一個月使用安眠藥的頻率" value={String(psqi.sleepMedication)}
        onChange={v => setPsqi({...psqi, sleepMedication: Number(v)})}
        options={[{value:'0',label:'沒有'},{value:'1',label:'每週少於1次'},{value:'2',label:'每週1-2次'},{value:'3',label:'每週3次以上'}]} />
      <SelectField label="日間功能障礙（嗜睡、精神不濟）" value={String(psqi.daytimeDysfunction)}
        onChange={v => setPsqi({...psqi, daytimeDysfunction: Number(v)})}
        options={[{value:'0',label:'沒有問題'},{value:'1',label:'輕微問題'},{value:'2',label:'中度問題'},{value:'3',label:'嚴重問題'}]} />
    </div>
  );

  const renderPSS = () => (
    <div className="space-y-4 fade-in">
      <div className="bg-purple-50 rounded-lg p-4 text-sm text-muted">
        以下 10 題詢問您過去一個月的壓力感受。PSS-10 評分 0-40 分，分數越高壓力感知越大。
      </div>
      {pss10Questions.map((q, idx) => (
        <div key={q.id} className="bg-white border border-border rounded-lg p-4">
          <p className="text-sm font-medium mb-3">{idx + 1}. {q.text}</p>
          <div className="flex flex-wrap gap-2">
            {pss10Options.map(opt => (
              <button key={opt.value} type="button"
                onClick={() => {
                  const newResponses = [...pss.responses];
                  newResponses[idx] = opt.value;
                  setPss({responses: newResponses});
                }}
                className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                  pss.responses[idx] === opt.value
                    ? 'bg-green-primary text-white border-green-primary'
                    : 'bg-white text-muted border-border hover:border-green-light'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const renderSubstance = () => (
    <div className="space-y-4 fade-in">
      <div className="bg-red-bg/30 rounded-lg p-4 text-sm text-muted">
        以下問題評估您的菸酒檳榔與咖啡因使用狀況，這些物質與多種慢性病密切相關。
      </div>
      <SelectField label="吸菸狀態" value={substance.smokingStatus}
        onChange={v => setSubstance({...substance, smokingStatus: v as 'never'|'former'|'current'|'quitting'})}
        options={[{value:'never',label:'從不吸菸'},{value:'former',label:'已戒菸'},{value:'current',label:'目前吸菸'},{value:'quitting',label:'戒菸中'}]} />
      {(substance.smokingStatus === 'current' || substance.smokingStatus === 'quitting') && (
        <InputField label="每日吸菸量" value={substance.cigarettesPerDay}
          onChange={v => setSubstance({...substance, cigarettesPerDay: Number(v)})} min={0} max={100} unit="支" />
      )}
      <SliderField label="每週飲酒量（標準杯）" value={substance.alcoholFrequency}
        onChange={v => setSubstance({...substance, alcoholFrequency: v})} max={30}
        labels={['0杯','15杯','30杯']} />
      <div className="text-xs text-muted bg-yellow-bg/50 rounded p-2">
        1 標準杯 ≈ 啤酒 350ml / 紅酒 150ml / 烈酒 45ml
      </div>
      <div className="flex items-center gap-3">
        <label className="text-sm font-medium text-foreground">是否嚼食檳榔</label>
        <button type="button"
          onClick={() => setSubstance({...substance, betelNut: !substance.betelNut})}
          className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
            substance.betelNut ? 'bg-red-alert text-white border-red-alert' : 'bg-white text-muted border-border'
          }`}>
          {substance.betelNut ? '是' : '否'}
        </button>
      </div>
      {substance.betelNut && (
        <InputField label="每日檳榔量" value={substance.betelNutFrequency}
          onChange={v => setSubstance({...substance, betelNutFrequency: Number(v)})} min={0} max={50} unit="顆" />
      )}
      <SliderField label="每日咖啡因攝取" value={substance.caffeineIntake}
        onChange={v => setSubstance({...substance, caffeineIntake: v})} max={10}
        labels={['0杯','5杯','10杯']} />
    </div>
  );

  const renderStepContent = () => {
    switch (step) {
      case 0: return renderBasicInfo();
      case 1: return renderIPAQ();
      case 2: return renderDiet();
      case 3: return renderPSQI();
      case 4: return renderPSS();
      case 5: return renderSubstance();
      default: return null;
    }
  };

  // --- Result view ---
  if (showResult) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-green-dark mb-6">您的綠色處方</h2>

        {/* Safety Alerts */}
        {safetyAlerts.length > 0 && (
          <div className="bg-red-bg border border-red-alert/30 rounded-lg p-4 mb-6">
            <h3 className="font-bold text-red-alert mb-2">安全提醒</h3>
            {safetyAlerts.map((alert, i) => (
              <p key={i} className="text-sm text-red-alert">⚠️ {alert}</p>
            ))}
          </div>
        )}

        {/* Scores Summary */}
        {scores && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
            {[
              { label: 'BMI', value: (scores as Record<string, unknown>).bmi as number, unit: '' },
              { label: 'PSQI 睡眠', value: ((scores as Record<string, unknown>).psqi as Record<string, unknown>)?.total, unit: '/21' },
              { label: 'PSS-10 壓力', value: ((scores as Record<string, unknown>).pss10 as Record<string, unknown>)?.total, unit: '/40' },
              { label: 'IPAQ 活動', value: ((scores as Record<string, unknown>).ipaq as Record<string, unknown>)?.metMinutes, unit: ' MET-min' },
              { label: '飲食評分', value: ((scores as Record<string, unknown>).diet as Record<string, unknown>)?.score, unit: '/14' },
            ].map(s => (
              <div key={s.label} className="bg-white border border-border rounded-lg p-3 text-center">
                <div className="text-xs text-muted">{s.label}</div>
                <div className="text-xl font-bold text-green-dark">{String(s.value)}<span className="text-sm text-muted">{s.unit}</span></div>
              </div>
            ))}
          </div>
        )}

        {/* Prescription Content */}
        <div className="bg-white border border-border rounded-xl p-6 shadow-sm">
          {isGenerating && prescriptionText.length === 0 && (
            <div className="flex items-center gap-3 text-muted">
              <div className="typing-indicator"><span></span><span></span><span></span></div>
              <span className="text-sm">AI 正在結合實證文獻生成您的個人化處方...</span>
            </div>
          )}
          <div className="prescription-content">
            <ReactMarkdown>{prescriptionText}</ReactMarkdown>
          </div>
          {isGenerating && prescriptionText.length > 0 && (
            <div className="typing-indicator mt-4"><span></span><span></span><span></span></div>
          )}
        </div>

        {!isGenerating && prescriptionText && (
          <div className="mt-6 flex gap-4">
            <button onClick={() => { setShowResult(false); setStep(0); setPrescriptionText(''); setScores(null); setSafetyAlerts([]); }}
              className="px-6 py-2 border border-green-primary text-green-primary rounded-lg hover:bg-green-bg transition-colors">
              重新填寫
            </button>
            <button onClick={() => window.print()}
              className="px-6 py-2 bg-green-primary text-white rounded-lg hover:bg-green-dark transition-colors">
              列印處方
            </button>
          </div>
        )}
      </div>
    );
  }

  // --- Questionnaire view ---
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-muted">步驟 {step + 1} / {totalSteps}</span>
          <span className="text-sm text-muted">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-green-bg rounded-full h-2">
          <div className="bg-green-primary h-2 rounded-full transition-all duration-300" style={{width: `${progress}%`}} />
        </div>
      </div>

      {/* Step indicators */}
      <div className="flex gap-1 mb-6 overflow-x-auto">
        {questionnaireSteps.map((s, i) => (
          <button key={s.id} onClick={() => setStep(i)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-colors ${
              i === step ? 'bg-green-primary text-white' : i < step ? 'bg-green-bg text-green-dark' : 'bg-gray-100 text-muted'
            }`}>
            <span>{s.icon}</span> {s.title}
          </button>
        ))}
      </div>

      {/* Step Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-green-dark flex items-center gap-2">
          <span className="text-3xl">{questionnaireSteps[step].icon}</span>
          {questionnaireSteps[step].title}
        </h2>
        <p className="text-sm text-muted mt-1">{questionnaireSteps[step].description}</p>
      </div>

      {/* Step Content */}
      <div className="mb-8">
        {renderStepContent()}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
          className="px-6 py-2 border border-border text-muted rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-30">
          上一步
        </button>
        {step < totalSteps - 1 ? (
          <button
            onClick={() => setStep(step + 1)}
            className="px-6 py-2 bg-green-primary text-white rounded-lg hover:bg-green-dark transition-colors">
            下一步
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={isGenerating}
            className="px-8 py-2 bg-orange-accent text-white rounded-lg hover:bg-orange-accent/90 transition-colors font-medium disabled:opacity-50">
            {isGenerating ? '生成中...' : '生成綠色處方'}
          </button>
        )}
      </div>
    </div>
  );
}
