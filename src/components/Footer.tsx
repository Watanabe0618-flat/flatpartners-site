import React from 'react';
import BrandLogo from './BrandLogo';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenDisclaimer: () => void;
}

export default function Footer({ onOpenPrivacy, onOpenDisclaimer }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-3 mb-6 group">
              <BrandLogo theme="light" className="w-12 h-12 opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white tracking-tight leading-none mb-1 font-serif">税務会計フラットパートナーズ</span>
                <span className="text-[10px] text-teal-400 font-medium tracking-[0.15em] uppercase leading-none">Flat Partners Tax & Accounting</span>
                <span className="text-[8px] text-slate-500 font-normal tracking-wider mt-1">Certified Public Accountant · Tax Advisor</span>
              </div>
            </a>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              経営の次の一手を、確かな数字と戦略で導く。<br />
              高度なM&A・財務アドバイザリーから社外CFOまで、企業価値最大化を支援します。
            </p>
            <div className="mt-6 text-sm text-slate-400 space-y-1">
              <p>所在地：東京都</p>
              <p>面談場所：神楽坂（新宿区）またはオンライン</p>
              <div className="mt-4 mb-2">
                <p className="text-xs text-slate-500 mb-1">【初回無料】経営・財務の壁打ち相談専用ダイヤル</p>
                <a href="tel:05017201202" data-ga-event="tel_click" className="text-xl font-bold text-white hover:text-accent transition-colors inline-flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  050-1720-1202
                </a>
                <p className="text-xs text-slate-500 mt-1">受付：平日 10:00〜18:00（時間外はLINE・メールをご利用ください）</p>
              </div>
              <p>Email: <a href="mailto:info@flatpartners.net?subject=%E3%81%8A%E5%95%8F%E3%81%84%E5%90%88%E3%82%8F%E3%81%9B&body=%E3%81%8A%E5%90%8D%E5%89%8D%EF%BC%9A%0D%0A%E9%9B%BB%E8%A9%B1%E7%95%AA%E5%8F%B7%EF%BC%9A%0D%0A%E3%83%A1%E3%83%BC%E3%83%AB%E3%82%A2%E3%83%89%E3%83%AC%E3%82%B9%EF%BC%9A%0D%0A%E3%81%94%E7%9B%B8%E8%AB%87%E5%86%85%E5%AE%B9%EF%BC%9A" className="hover:text-white transition-colors underline decoration-slate-600 underline-offset-2">info@flatpartners.net</a></p>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">リンク</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">ホーム</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">社外CFOサービス</a></li>
              <li><a href="#story" className="hover:text-white transition-colors">実績</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">料金の目安</a></li>
              <li><a href="#knowledge" className="hover:text-white transition-colors">分野別豆知識</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">代表プロフィール</a></li>
              <li><a href="#finance" className="hover:text-white transition-colors">金融機関の方へ</a></li>
              <li><a href="#investor-dd" className="hover:text-white transition-colors">DD・企業価値評価（投資家向け）</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">その他</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={onOpenPrivacy}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  プライバシーポリシー
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenDisclaimer}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  免責事項
                </button>
              </li>
              <li><a href="#contact" className="hover:text-white transition-colors">お問い合わせ</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-sm text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} Tax & Accounting Flat Partners. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
