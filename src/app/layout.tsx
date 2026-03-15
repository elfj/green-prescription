import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "綠色處方 Green Prescription — AI 個人化生活醫學處方",
  description: "以實證醫學為基礎，運用 AI 技術為您生成個人化的綠色處方，涵蓋運動、飲食、睡眠、壓力管理、社會連結與物質戒除六大生活醫學支柱。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {/* Header */}
        <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <a href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-primary flex items-center justify-center text-white text-lg font-bold">
                GRx
              </div>
              <div>
                <h1 className="text-lg font-bold text-green-dark leading-tight">綠色處方</h1>
                <p className="text-xs text-muted">Green Prescription</p>
              </div>
            </a>
            <nav className="flex items-center gap-6 text-sm">
              <a href="/" className="text-muted hover:text-green-primary transition-colors">首頁</a>
              <a href="/questionnaire" className="text-muted hover:text-green-primary transition-colors">填寫問卷</a>
              <a href="/about" className="text-muted hover:text-green-primary transition-colors">關於</a>
            </nav>
          </div>
        </header>

        <main className="min-h-[calc(100vh-140px)]">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-green-dark text-white py-6">
          <div className="max-w-6xl mx-auto px-4 text-center text-sm opacity-80">
            <p>綠色處方 Green Prescription © 2026</p>
            <p className="mt-1">
              本系統由 AI 生成建議，僅供生活型態參考，不構成醫療診斷或治療建議。
            </p>
            <p className="mt-1 text-xs opacity-60">
              Powered by Claude AI · 基於 ACLM 生活醫學六大支柱
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
