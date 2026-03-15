export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-green-dark mb-8">關於綠色處方</h2>

      <div className="space-y-8">
        <section className="bg-white border border-border rounded-xl p-6">
          <h3 className="text-xl font-bold text-green-dark mb-3">什麼是綠色處方？</h3>
          <p className="text-muted leading-relaxed">
            綠色處方（Green Prescription, GRx）是由醫療專業人員開立給病患的生活型態書面建議，
            作為健康管理的一部分，以非藥物的方式預防、治療或逆轉慢性病。它涵蓋運動、飲食、
            睡眠、壓力管理、社會連結，以及避免有害物質等六大面向。
          </p>
        </section>

        <section className="bg-white border border-border rounded-xl p-6">
          <h3 className="text-xl font-bold text-green-dark mb-3">理論基礎</h3>
          <p className="text-muted leading-relaxed mb-4">
            本系統以美國生活醫學學院（ACLM）確立的六大證據支柱（Six Pillars of Lifestyle Medicine）
            為核心架構，結合國際認證的標準化評估工具：
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { name: 'IPAQ-SF', desc: '國際身體活動問卷（短版）— 評估過去 7 天的身體活動量' },
              { name: 'PSQI', desc: '匹茲堡睡眠品質量表 — 評估過去 1 個月的睡眠品質（敏感度 90%）' },
              { name: 'PSS-10', desc: '感知壓力量表 — 評估過去 1 個月的壓力感知程度' },
              { name: 'PREDIMED', desc: '地中海飲食依從度評估 — 已依台灣飲食文化調整' },
            ].map(tool => (
              <div key={tool.name} className="bg-green-bg/30 rounded-lg p-3">
                <span className="font-bold text-green-primary text-sm">{tool.name}</span>
                <p className="text-xs text-muted mt-1">{tool.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-border rounded-xl p-6">
          <h3 className="text-xl font-bold text-green-dark mb-3">AI 技術</h3>
          <p className="text-muted leading-relaxed">
            本系統採用 Claude AI 結合實證文獻庫，確保每條建議都有研究依據。
            系統會根據您的評估結果，從 PubMed、Cochrane Reviews、ACSM/AHA 指引等
            來源檢索最相關的文獻，並在建議中附上明確的文獻引用。AI 不會做出超出
            文獻範圍的主張，以避免不實資訊。
          </p>
        </section>

        <section className="bg-white border border-border rounded-xl p-6">
          <h3 className="text-xl font-bold text-green-dark mb-3">計畫背景</h3>
          <p className="text-muted leading-relaxed">
            本計畫配合台灣健康台灣深耕計畫（114-118 年），目標為「營造健康生活型態」，
            以實證醫學為基礎，透過數位工具協助家庭醫學科醫師開立結構化的生活型態處方。
          </p>
        </section>

        <section className="bg-yellow-bg border border-yellow-warning/30 rounded-xl p-6">
          <h3 className="text-xl font-bold text-orange-accent mb-3">重要聲明</h3>
          <p className="text-muted leading-relaxed">
            本系統由 AI 生成建議，僅供生活型態參考，不構成醫療診斷或治療建議。
            系統不會取代醫師的專業判斷。如有任何健康疑慮，請諮詢您的主治醫師。
            若系統偵測到高風險指標，將主動建議您回診進行進一步評估。
          </p>
        </section>
      </div>

      <div className="mt-8 text-center">
        <a href="/questionnaire"
          className="inline-block bg-green-primary text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-green-dark transition-colors shadow-md">
          開始填寫問卷
        </a>
      </div>
    </div>
  );
}
