import React from 'react';

const CASES = [
  {
    label: '事例 1　外資系保険会社の日本法人',
    title: '資産2兆円規模の開始時の貸借対照表を作成',
    steps: [
      ['状況', '資本参加にあたり、新しい株主の基準で会社の数字を出し直す必要があった'],
      ['したこと', '買収前の調査と投資モデルの作成から担当。常駐後は開始時の貸借対照表を作成'],
      ['結果', '親会社の決算に取り込める状態で引き継ぎ'],
    ],
  },
  {
    label: '事例 2　老舗医療機器ディーラー',
    title: '会計基準の切り替えと管理会計を立ち上げ',
    steps: [
      ['状況', 'オーナー時代のやり方から、グループとしての報告に変わる必要があった'],
      ['したこと', '監査役として常駐。複数社のグループ決算、日本の会計基準への切り替え、管理会計の立ち上げ'],
      ['結果', '現場で毎月回る報告の仕組みとして定着'],
    ],
  },
  {
    label: '事例 3　老舗のサービス業（BtoC）',
    title: '統合から追加買収、売却まで7年',
    steps: [
      ['状況', '資本参加後、上場企業並みの管理体制が求められた'],
      ['したこと', '取締役として常駐し、送り込まれたプロ経営者の社長と株主の間に入って経営を支えた。同業他社の追加買収も実行'],
      ['結果', '2023年に全株式を投資ファンドへ売却'],
    ],
  },
];

export default function Cases() {
  return (
    <section id="cases" className="py-20 md:py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">これまでの立ち上げ事例</h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-6" />
          <p className="text-base text-slate-700">オリックス在籍時に、投資先に常駐して担当したものです（会社名は伏せています）。</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {CASES.map((c) => (
            <div key={c.title} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <p className="text-xs font-bold text-accent-dark">{c.label}</p>
              <h3 className="text-lg font-bold text-navy leading-snug mt-1 mb-4">{c.title}</h3>
              <dl className="space-y-3">
                {c.steps.map(([k, v], i) => (
                  <div key={k} className="grid grid-cols-[4.5rem_1fr] gap-3 text-sm">
                    <dt className={`text-xs font-bold text-white text-center rounded-md py-1 self-start ${i === 2 ? 'bg-accent-dark' : 'bg-navy'}`}>{k}</dt>
                    <dd className="text-slate-700 leading-relaxed">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
