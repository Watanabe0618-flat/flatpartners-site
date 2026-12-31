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
    name: '買収前の調査・会計の立ち上げ・仕組みづくり',
    price: '個別お見積り',
    note: '買収前の調査（DD）、M&A後の会計の立ち上げ、管理会計・KPI・資金繰り、経理責任者が不在の間の実務支援など',
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-4">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">料金の目安</h2>
          <p className="text-base md:text-lg text-slate-700 max-w-2xl mx-auto">
            案件の内容・企業規模・ご状況に応じて柔軟にお見積りします。まずは目安としてご覧ください。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-8">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl p-6 md:p-8 flex flex-col text-center border ${
                plan.highlight
                  ? 'bg-navy text-white border-navy'
                  : 'bg-white text-slate-900 border-slate-200'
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
      </div>
    </section>
  );
}
