import React from 'react';

const STEPS = [
  { title: 'フォームかLINEで申し込み', body: '状況を一言書いていただくだけで大丈夫です。' },
  { title: '30分の壁打ち（無料・オンライン）', body: '今の状況を伺い、どこから手をつけるかを一緒に整理します。' },
  { title: '必要な場合だけ、ご提案とお見積り', body: '作るもの・期間・費用を書面でお出しします。' },
  { title: 'お断りいただいても構いません', body: '相談だけで終わっても大丈夫です。こちらから営業の連絡はしません。' },
];

export default function Flow() {
  return (
    <section id="flow" className="py-20 md:py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">ご相談の流れ</h2>
          <div className="w-16 h-1 bg-accent mx-auto" />
        </div>
        <ol className="space-y-5">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex items-start gap-4">
              <span className="w-10 h-10 rounded-full bg-accent text-white font-bold flex items-center justify-center shrink-0">{i + 1}</span>
              <div>
                <h3 className="text-base md:text-lg font-bold text-navy mt-1.5">{s.title}</h3>
                <p className="text-sm md:text-base text-slate-700">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
