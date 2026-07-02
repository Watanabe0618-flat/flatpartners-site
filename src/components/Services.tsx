import React from 'react';
import { LineChart, Building, Briefcase } from 'lucide-react';

const MAIN_LIST = [
  '決算書（BS/PL/CF）の相関理解と活用支援',
  '資金繰り表の作成とキャッシュフロー管理',
  '管理会計体制構築',
  '予算・事業計画の策定',
];

type SubService = {
  icon: React.ElementType;
  title: string;
  position: string;
  body: string;
  link?: { href: string; text: string };
};

const SUB: SubService[] = [
  {
    icon: Building,
    title: '税務・会計顧問サービス',
    position: '社外CFOの土台となる、月次の数字づくり',
    body: '顧問税理士としての税務申告はもちろん、会計面のご相談も幅広く承ります。月次決算の早期化と数値の可視化で、経営者が「本業の成長」に集中できる基盤を整えます。',
  },
  {
    icon: Briefcase,
    title: 'M&A・財務アドバイザリー',
    position: '社外CFOの延長にある、出口・成長支援',
    body: '会社を買収する前の調査（財務・税務の健康診断＝DD）や、企業価値・株式価値の評価（会社の値段の算定＝バリュエーション）のレポート作成、買収後の経営統合（管理体制づくり＝PMI）の実行支援まで、当事者としての経験に基づいてサポートします。',
    link: { href: '#investor-dd', text: '投資家・仲介会社の方はこちら' },
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">サービス</h2>
          <div className="w-16 h-1 bg-accent mx-auto" />
        </div>

        {/* メイン（大きく1枚）：社外CFO */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-8 md:p-10 mb-8">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div>
              <span className="inline-block text-xs font-bold text-white bg-navy px-3 py-1 rounded-full mb-4">
                メインサービス
              </span>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-xl bg-navy/5 flex items-center justify-center shrink-0">
                  <LineChart className="w-7 h-7 text-navy" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-navy leading-tight">
                  社外CFO・経営管理体制の構築
                </h3>
              </div>
              <p className="text-slate-700 leading-relaxed">
                「利益は出ているのに現金がない」「月次の数字を経営判断に使えていない」。M&A投資先に常駐し、ゼロから管理会計を立ち上げてきた経験をもとに、御社の社外CFOとして経営管理体制の構築を伴走します。
              </p>
              <p className="mt-4 text-navy font-bold leading-relaxed">
                壁打ち相手にとどまらず、決算書を「意思決定のツール」に変えるところまで、一緒に手を動かします。
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6">
              <p className="text-sm font-bold text-slate-800 mb-4">主な支援内容</p>
              <ul className="space-y-3">
                {MAIN_LIST.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <svg className="w-5 h-5 text-accent shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* サブ（横並び小さめ2枚） */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SUB.map(({ icon: Icon, title, position, body, link }) => (
            <div key={title} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-7 flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 rounded-lg bg-navy/5 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-navy" />
                </div>
                <h3 className="text-lg font-bold text-navy leading-tight">{title}</h3>
              </div>
              <p className="text-xs font-bold text-accent-dark mb-3">{position}</p>
              <p className="text-sm text-slate-700 leading-relaxed">{body}</p>
              {link && (
                <a
                  href={link.href}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-navy hover:text-accent-dark transition-colors"
                >
                  {link.text}
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
