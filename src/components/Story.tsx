import React from 'react';
import Fold from './Fold';

const PROCESS = [
  {
    no: '01',
    title: '買収の検討',
    body: '案件の発掘から買収の実行まで。事業計画・投資モデルの作成、買収前の調査（財務・税務の健康診断）、売買契約や買収資金の銀行との交渉。',
  },
  {
    no: '02',
    title: '買収後の経営統合',
    body: '投資した側の監査役・取締役として現場に常駐。会議やルールづくり、改善の仕組みづくり、財務・管理会計の立ち上げなど、管理体制づくりに携わりました。',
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

export default function Story() {
  return (
    <section id="story" className="py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-navy leading-snug mb-6">
            投資した側の当事者として、<br className="md:hidden" />
            M&Aの全工程を現場で完遂しました
          </h2>
        </div>

        {/* 数字の帯 */}
        <div className="border-y border-slate-200 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {NUMBERS.map((n) => (
              <div key={n.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-navy mb-2">{n.value}</div>
                <div className="text-xs md:text-sm text-slate-600 leading-snug">{n.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div id="cases" className="mt-12 max-w-4xl mx-auto">
          <h3 className="text-lg md:text-xl font-bold text-navy">これまでの立ち上げ事例</h3>
          <p className="mt-2 text-sm md:text-base text-slate-700">オリックス在籍時に、投資先に常駐して担当したものです（会社名は伏せています）。</p>
          <div className="mt-4 border-t border-slate-200">
            {CASES.map((c, i) => (
              <Fold key={c.title} label={`case_${i + 1}`} title={c.title} lead={c.label.replace(/^事例 \d　/, '')}>
                <dl className="space-y-3">
                  {c.steps.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[5rem_1fr] gap-3 text-sm md:text-base">
                      <dt className="font-bold text-navy">{k}</dt>
                      <dd className="text-slate-700 leading-relaxed">{v}</dd>
                    </div>
                  ))}
                </dl>
              </Fold>
            ))}
            <Fold label="ma_process" title="買収の検討から売却まで、担当した4つの工程">
              <p className="text-base text-slate-700 leading-relaxed">
            オリックスの事業投資部門を経て、投資先企業に監査役・取締役として常駐。中でも老舗サービス企業には取締役として7年間常駐し、経営管理体制の構築、同業他社の追加買収（ロールアップ）の主導、そして投資ファンドへの全株式売却（会社の出口）までを、投資した側の当事者として完遂しました。
          </p>
              <ol className="mt-5 space-y-4">
                {PROCESS.map((p, i) => (
                  <li key={p.no}>
                    <p className="font-bold text-navy">{i + 1}. {p.title}</p>
                    <p className="text-sm md:text-base text-slate-700 leading-relaxed">{p.body}</p>
                  </li>
                ))}
              </ol>
            </Fold>
            <Fold label="bank_covenant" title="銀行との「約束」を守り、そして不要にした経験">
              <p className="text-sm md:text-base text-slate-700 leading-relaxed">
            M&Aの借入には、銀行と約束した財務基準（返済能力や借入水準の指標）を毎期守り続け、報告する義務が付きます。私は投資先企業にて、その管理と報告を借り手側の当事者として担い続けました。さらに経営改善で会社の信用力を高め、より金利の低い通常借入への借り換えまでやり遂げています。銀行が会社のどこを見て、何を求めるのか——借りる側の席でそれを経験していることが、資金調達支援における私の強みです。
          </p>
            </Fold>
          </div>
        </div>
      </div>
    </section>
  );
}
