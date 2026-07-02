import React from 'react';

const PROCESS = [
  {
    no: '01',
    title: '買収の検討',
    body: '案件の発掘から買収の実行まで。事業計画・投資モデルの作成、買収前の調査（財務・税務の健康診断）、売買契約や買収資金の銀行との交渉。',
  },
  {
    no: '02',
    title: '買収後の経営統合',
    body: '監査役・取締役として現場に常駐。会議やルールづくり、改善の仕組みづくり、財務・管理会計の立ち上げなど、管理体制を一から構築。',
  },
  {
    no: '03',
    title: '同業他社の追加買収',
    body: '投資先と同じ業種の会社を追加で買収し、事業を拡大。買収前のビジネス・財務・税務の調査を担当。',
  },
  {
    no: '04',
    title: '会社の売却（出口）',
    body: '会社紹介資料の作成、買い手候補への対応、売買契約の交渉。投資ファンドへの全株式売却を、きれいにやり切りました。',
  },
];

const NUMBERS = [
  { value: '約15年', label: 'M&A関連実務' },
  { value: '7年', label: '投資先への取締役常駐' },
  { value: '2兆円', label: '常駐先で作成した開始時の貸借対照表の総資産規模' },
  { value: '3社', label: '常駐した投資先の数' },
];

export default function Story() {
  return (
    <section id="story" className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-navy leading-snug mb-6">
            評論家ではなく、当事者。<br className="md:hidden" />
            M&Aの全工程を現場で完遂しました
          </h2>
          <p className="text-base md:text-lg text-slate-700 leading-relaxed text-left md:text-center">
            オリックスの事業投資部門を経て、投資先企業に監査役・取締役として常駐。中でも老舗サービス企業には取締役として7年間常駐し、経営管理体制の構築、同業他社の追加買収（ロールアップ）の主導、そして投資ファンドへの全株式売却（会社の出口）までを、助言者ではなく「当事者」としてやり切りました。
          </p>
        </div>

        {/* 4工程カード（番号付き・矢印でつなぐ） */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-16">
          {PROCESS.map((p, i) => (
            <div key={p.no} className="relative bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col">
              <span className="text-3xl font-bold text-accent mb-2">{p.no}</span>
              <h3 className="text-lg font-bold text-navy mb-2">{p.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{p.body}</p>
              {i < PROCESS.length - 1 && (
                <>
                  {/* PC：右向き矢印 / スマホ：下向き矢印 */}
                  <span className="hidden md:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10 items-center justify-center w-6 h-6 rounded-full bg-navy text-white text-xs" aria-hidden="true">→</span>
                  <span className="md:hidden flex absolute left-1/2 -bottom-3 -translate-x-1/2 z-10 items-center justify-center w-6 h-6 rounded-full bg-navy text-white text-xs" aria-hidden="true">↓</span>
                </>
              )}
            </div>
          ))}
        </div>

        {/* 数字の帯 */}
        <div className="bg-navy rounded-2xl px-6 py-10 md:py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {NUMBERS.map((n) => (
              <div key={n.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{n.value}</div>
                <div className="text-xs md:text-sm text-blue-200 leading-snug">{n.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 金融機関対応の実務経験 */}
        <div className="mt-12 bg-slate-50 border border-slate-200 border-l-4 border-l-accent rounded-xl p-6 md:p-8 max-w-4xl mx-auto">
          <h3 className="text-lg md:text-xl font-bold text-navy mb-4">
            銀行との「約束」を守り、そして不要にした経験
          </h3>
          <p className="text-sm md:text-base text-slate-700 leading-relaxed">
            M&Aの借入には、銀行と約束した財務基準（返済能力や借入水準の指標）を毎期守り続け、報告する義務が付きます。私は投資先企業にて、その管理と報告を借り手側の当事者として担い続けました。さらに経営改善で会社の信用力を高め、より金利の低い通常借入への借り換えまでやり遂げています。銀行が会社のどこを見て、何を求めるのか——借りる側の席でそれを経験していることが、資金調達支援における私の強みです。
          </p>
        </div>
      </div>
    </section>
  );
}
