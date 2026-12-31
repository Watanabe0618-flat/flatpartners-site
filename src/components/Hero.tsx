import React from 'react';
import portrait from '../assets/portrait.jpg';

const BADGES = [
  '公認会計士・税理士',
  'M&A実務 約15年',
  '投資先常駐 3社／取締役7年',
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-white pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden"
    >
      {/* 淡いネイビーの装飾（星空・抽象CGは使わない） */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-navy/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-24 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          {/* 写真＋バッジ：スマホでは上（order-1）、PCでは右（order-2） */}
          <div className="order-1 md:order-2 flex flex-col items-center">
            {/* TODO: 高解像度写真に差し替え（現状131×130pxのため200px以下で表示） */}
            <div className="rounded-full ring-4 ring-white shadow-xl shadow-navy/20 overflow-hidden w-[160px] h-[160px] md:w-[200px] md:h-[200px] bg-slate-100">
              <img
                src={portrait}
                alt="代表 公認会計士・税理士 渡部興二"
                width={200}
                height={200}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-4 text-sm font-bold text-navy">代表 公認会計士・税理士　渡部 興二</p>

            {/* 信頼バッジ（写真の下に横並びで3つ） */}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {BADGES.map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center rounded-full border border-navy/20 bg-navy/5 px-3 py-1.5 text-xs md:text-sm font-bold text-navy"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* テキスト＋CTA：スマホでは下（order-2）、PCでは左（order-1） */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <p className="text-sm md:text-base font-bold text-accent-dark mb-3">
              オーナー系企業のM&A・事業承継のあとに
            </p>
            <h1 className="text-3xl md:text-[2.75rem] font-bold text-navy leading-tight mb-5">
              会社を買ったあと、<br />
              数字と組織の立ち上げを<br />
              一緒にやります。
            </h1>
            <p className="text-base md:text-lg text-slate-700 leading-relaxed mb-8">
              投資する側として買収を検討し、投資先に常駐して経営統合（PMI）を立ち上げてきた公認会計士です。会計の立ち上げ、管理会計・資金繰りの仕組みを作り、社員の方が自分で回せる状態にしてお渡しします。M&Aに関係なく、管理会計・資金繰り・社外CFOのご相談もお受けします。
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              {/* 主CTA：相談の申し込み（最優先） */}
              <a
                href="#contact"
                data-ga-event="consult_click"
                className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-dark text-white font-bold text-base py-4 px-6 rounded-full whitespace-nowrap shadow-lg shadow-navy/25 transition-colors min-h-[52px]"
              >
                30分無料の壁打ち相談を申し込む
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>

              {/* 副CTA：LINE（控えめ・アウトライン） */}
              <a
                href="https://line.me/R/ti/p/@602drfaq"
                target="_blank"
                rel="noopener noreferrer"
                data-ga-event="line_click"
                className="inline-flex items-center justify-center gap-2 border-2 border-[#06C755] text-[#06C755] hover:bg-[#06C755] hover:text-white font-bold py-3 px-5 rounded-full whitespace-nowrap transition-colors min-h-[48px]"
              >
                LINEで気軽に相談する
              </a>
            </div>

            <p className="mt-4 text-xs text-slate-500 text-center md:text-left">
              初回30分の壁打ち相談は無料です。相談だけで終わっても構いません。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
