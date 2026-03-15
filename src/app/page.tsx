export default function Home() {
  const pillars = [
    { icon: '🏃', title: '身體活動', desc: '規律有氧與阻力訓練，改善心肺功能與代謝健康', color: 'bg-green-bg' },
    { icon: '🥗', title: '健康飲食', desc: '全食物、植物為主的飲食模式，降低慢性病風險', color: 'bg-orange-bg' },
    { icon: '😴', title: '恢復性睡眠', desc: '建立良好睡眠衛生，確保每日 7-9 小時恢復性睡眠', color: 'bg-blue-50' },
    { icon: '🧠', title: '壓力管理', desc: '正念、冥想與認知行為策略，有效管理壓力反應', color: 'bg-purple-50' },
    { icon: '🤝', title: '社會連結', desc: '建立正向人際關係，參與社區活動，增進歸屬感', color: 'bg-yellow-bg' },
    { icon: '🚭', title: '避免危險物質', desc: '遠離菸酒檳榔等有害物質，守護長期健康', color: 'bg-red-bg' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-bg via-white to-green-bg py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-green-primary/10 rounded-full text-green-primary text-sm font-medium">
            基於實證醫學 · 六大生活醫學支柱
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-green-dark mb-6 leading-tight">
            您的個人化
            <span className="text-green-primary">綠色處方</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto mb-8 leading-relaxed">
            由 AI 結合國際實證文獻，為您量身打造涵蓋運動、飲食、睡眠、壓力管理、
            社會連結與物質戒除的全方位生活型態建議。每一條建議都有文獻依據。
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="/questionnaire"
              className="inline-block bg-green-primary text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-green-dark transition-colors shadow-md"
            >
              開始評估
            </a>
            <a
              href="/about"
              className="inline-block border-2 border-green-primary text-green-primary px-8 py-3 rounded-lg text-lg font-medium hover:bg-green-bg transition-colors"
            >
              了解更多
            </a>
          </div>
        </div>
      </section>

      {/* Six Pillars */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-2xl font-bold text-center text-green-dark mb-2">
            生活醫學六大支柱
          </h3>
          <p className="text-center text-muted mb-10">
            基於美國生活醫學學院（ACLM）實證框架
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className={`${pillar.color} rounded-xl p-6 hover:shadow-md transition-shadow border border-border/50`}
              >
                <div className="text-3xl mb-3">{pillar.icon}</div>
                <h4 className="text-lg font-bold text-foreground mb-2">{pillar.title}</h4>
                <p className="text-sm text-muted leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 bg-green-bg/30">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-2xl font-bold text-center text-green-dark mb-10">
            如何運作
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: '填寫標準化問卷',
                desc: '使用國際認證的評估工具（PSQI、PSS-10、IPAQ-SF 等），全面評估您的六大生活面向。約需 10-15 分鐘。'
              },
              {
                step: '02',
                title: 'AI 文獻檢索與分析',
                desc: 'Claude AI 結合 PubMed、Cochrane 等實證文獻庫，為您的健康狀況檢索最相關的研究證據。'
              },
              {
                step: '03',
                title: '取得個人化處方',
                desc: '獲得涵蓋六大支柱的個人化綠色處方，每條建議都附有文獻引用，可作為您健康管理的參考。'
              }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-primary text-white flex items-center justify-center text-xl font-bold">
                  {item.step}
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Evidence Banner */}
      <section className="py-12 bg-green-dark text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-lg font-medium mb-4">
            基於國際實證文獻，結合台灣在地醫療情境
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-sm opacity-80">
            <span>ACLM 生活醫學指引</span>
            <span>·</span>
            <span>ACSM 運動處方框架</span>
            <span>·</span>
            <span>AHA 心血管預防指引</span>
            <span>·</span>
            <span>PubMed / Cochrane 文獻庫</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h3 className="text-2xl font-bold text-green-dark mb-4">
            準備好開始了嗎？
          </h3>
          <p className="text-muted mb-8">
            填寫評估問卷，取得您的個人化綠色處方。整個過程約需 10-15 分鐘。
          </p>
          <a
            href="/questionnaire"
            className="inline-block bg-green-primary text-white px-10 py-4 rounded-lg text-lg font-medium hover:bg-green-dark transition-colors shadow-lg"
          >
            開始填寫問卷
          </a>
        </div>
      </section>
    </div>
  );
}
