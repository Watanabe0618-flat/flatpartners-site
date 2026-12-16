import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { name: 'ホーム', href: '#home' },
  { name: 'お知らせ', href: '#news' },
  { name: '社外CFOサービス', href: '#services' },
  { name: '実績', href: '#story' },
  { name: '料金の目安', href: '#pricing' },
  { name: '分野別豆知識', href: '#knowledge' },
  { name: '代表プロフィール', href: '#about' },
  { name: '金融機関の方へ', href: '#finance' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-slate-100 bg-white ${
        isScrolled ? 'shadow-md py-2.5' : 'py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center gap-4">
          {/* ロゴ */}
          <a href="#home" className="flex items-center gap-2.5 group shrink-0">
            <BrandLogo theme="dark" className="w-9 h-9 group-hover:scale-105 transition-transform" />
            <div className="flex flex-col">
              <span className="text-sm sm:text-base lg:text-lg font-bold text-navy tracking-tight leading-none font-serif">
                税務会計フラットパートナーズ
              </span>
              <span className="hidden lg:block text-[9px] text-teal-600 font-bold tracking-[0.15em] uppercase leading-none mt-1">
                Flat Partners Tax &amp; Accounting
              </span>
            </div>
          </a>

          {/* デスクトップナビ（lg以上） */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-bold text-slate-700 hover:text-navy transition-colors whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            {/* 電話は補助。小さく表示 */}
            <a
              href="tel:05017201202"
              data-ga-event="tel_click"
              className="flex items-center text-navy font-bold text-sm hover:text-accent transition-colors leading-none"
            >
              <Phone className="w-3.5 h-3.5 mr-1" />
              050-1720-1202
            </a>
            {/* 主ボタン：相談の申し込み */}
            <a
              href="#contact"
              data-ga-event="consult_click"
              className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold rounded-full text-white bg-navy hover:bg-navy-dark transition-colors shadow-sm whitespace-nowrap"
            >
              60分無料相談を申し込む
            </a>
          </div>

          {/* モバイル（lg未満） */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href="#contact"
              data-ga-event="consult_click"
              className="inline-flex items-center justify-center px-3 py-2 text-xs font-bold rounded-full text-white bg-navy hover:bg-navy-dark transition-colors whitespace-nowrap"
            >
              申し込む
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none p-1"
              aria-label="メニューを開く"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* モバイルナビ */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
          <div className="px-3 pt-2 pb-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2.5 rounded-md text-base font-bold text-slate-700 hover:text-navy hover:bg-slate-50"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:05017201202"
              data-ga-event="tel_click"
              className="flex items-center px-3 py-2.5 text-navy font-bold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Phone className="w-4 h-4 mr-2" />
              050-1720-1202（平日 10:00〜18:00）
            </a>
            <a
              href="#contact"
              data-ga-event="consult_click"
              className="block w-full text-center mt-3 px-5 py-3 text-base font-bold rounded-full text-white bg-navy hover:bg-navy-dark"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              60分無料相談を申し込む
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
