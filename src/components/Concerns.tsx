import React from 'react';

/*
  悩み別の入口：読者が自分の悩みから該当サービスへ進めるようにする。
  noteの記事末尾からも、各サービス（#service-1〜4）へ直接リンクする。
*/
type Door = { who: string; title: string; items: string[]; href: string; go: string };

const DOORS: Door[] = [
  {
    who: '会社の買収を検討している社長・経営企画の方',
    title: '買う前に、相手の会社の中身をきちんと知りたい',
    items: ['数字や税務に隠れたリスクがないか確かめたい', 'この値段で買ってよいか判断したい', '買ったあとの立ち上げまで見通しておきたい'],
    href: '#service-dd',
    go: '買収前の財務・税務DD',
  },
  {
    who: '会社を買った（買う予定の）社長・経営企画の方',
    title: '買ったあと、何から手をつければいいか分からない',
    items: ['相手の会社の数字がすぐに出てこない', '親会社への報告の形が決まっていない', '相手の社員とどう向き合えばいいか'],
    href: '#service-1',
    go: 'M&A後の会計の立ち上げ',
  },
  {
    who: '新しい株主を迎えた会社の経営陣・経理の方',
    title: '株主が変わって、求められる数字が急に増えた',
    items: ['月次報告や予算の様式が追いつかない', '銀行のコベナンツ報告書の作り方が分からない', '経理の担当者が手一杯になっている'],
    href: '#service-2',
    go: '管理会計・KPI・資金繰りの仕組みづくり',
  },
  {
    who: '買収後の会社の社長・親会社の方',
    title: '経理部長・経理責任者が辞めてしまった',
    items: ['求められる水準が上がり、担当者が辞めてしまった', '月次や決算が止まりそう', '後任が見つかるまで、数字を見られる人がいない'],
    href: '#service-4',
    go: '経理責任者の不在を埋める',
  },
  {
    who: 'M&Aに関係なく、数字で経営したい会社',
    title: '数字をしっかり見て、先を予測したい',
    items: ['KPI（重要な指標）をきちんと置きたい', '業績や資金の見通しを立てたい', '利益は出ているのに、手元にお金が残らない'],
    href: '#service-2',
    go: '管理会計・KPI・資金繰りの仕組みづくり',
  },
  {
    who: '数字の相談相手がほしい社長',
    title: '経営の判断を相談できる相手がいない',
    items: ['数字は税理士に任せているが、判断の相談先がない', '投資や借入を数字で確かめたい', '株主や銀行への説明に悩んでいる'],
    href: '#service-3',
    go: '社外CFO・経営の相談相手',
  },
];

export default function Concerns() {
  return (
    <section id="concerns" className="py-20 md:py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">こんなご相談に対応します</h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-6" />
          <p className="text-base md:text-lg text-slate-700">ご自身に近いものを選んでください。それぞれの支援内容へ進みます。</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {DOORS.map((d) => (
            <a
              key={d.title}
              href={d.href}
              data-ga-event="concern_click"
              data-ga-label={d.go}
              className="group flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-navy/30 transition p-6"
            >
              <p className="text-xs md:text-sm font-bold text-accent-dark mb-2">{d.who}</p>
              <h3 className="text-lg font-bold text-navy leading-snug mb-3">{d.title}</h3>
              <ul className="space-y-1.5 text-sm text-slate-700 mb-4 list-disc pl-5">
                {d.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-navy group-hover:text-accent-dark">
                {d.go}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
