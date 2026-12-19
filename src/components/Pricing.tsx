import React from 'react';

/*
  料金の目安（新設）
  税務・会計顧問／社外CFO の金額は確定済み。M&Aは案件ごとの個別見積り。
*/
const PLANS = [
  {
    name: '税務・会計顧問',
    price: '月額3万円〜',
    note: '月次の数字づくりと税務申告',
    highlight: false,
  },
  {
    name: '社外CFO',
    price: '月額15万円〜',
    note: '訪問・オンライン併用',
    highlight: true,
  },
  {
    name: '立ち上げ・仕組みづくり・M&A',
    price: '個別お見積り',
    note: '買収前の調査（DD）、M&A後の会計の立ち上げ、管理会計・KPI・資金繰り、経理責任者の代行など',
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-4">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">料金の目安</h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-6" />
          <p className="text-base md:text-lg text-slate-700 max-w-2xl mx-auto">
            案件の内容・企業規模・ご状況に応じて柔軟にお見積りします。まずは目安としてご覧ください。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 flex flex-col text-center border ${
                plan.highlight
                  ? 'bg-navy text-white border-navy shadow-xl md:scale-105'
                  : 'bg-slate-50 text-slate-900 border-slate-200 shadow-sm'
              }`}
            >
              {plan.highlight && (
                <span className="self-center inline-block text-xs font-bold text-navy bg-accent px-3 py-1 rounded-full mb-3">
                  おすすめ
                </span>
              )}
              <h3 className={`text-lg font-bold mb-2 ${plan.highlight ? 'text-white' : 'text-navy'}`}>
                {plan.name}
              </h3>
              <p className={`text-2xl font-bold mb-3 ${plan.highlight ? 'text-white' : 'text-navy'}`}>
                {plan.price}
              </p>
              <p className={`text-sm ${plan.highlight ? 'text-blue-100' : 'text-slate-600'}`}>
                {plan.note}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm md:text-base text-slate-700 bg-accent/10 border border-accent/30 rounded-xl py-4 px-6 max-w-2xl mx-auto">
          初回30分の壁打ち相談は<span className="font-bold text-accent-dark">無料</span>です。相談だけで終わっても構いません。
        </p>
      </div>
    </section>
  );
}
