import React from 'react';

const POINTS = [
  {
    title: '買う側と、買われる側の両方の立場が分かる',
    body: '新しい株主の基準と、それまでのオーナーのやり方。その間で経理の方が戸惑う場面を、何度も見てきました。両方の事情をふまえて、会計の進め方を一緒に考えます。',
  },
  {
    title: '作って終わりにせず、社員の方が回せるまで',
    body: '様式や手順を作るだけでなく、現場の方が毎月自分で回せるようになるまで伴走し、そこで手を離します。',
  },
  {
    title: '株主と経営陣の間に入って調整してきた',
    body: '投資先にプロ経営者が送り込まれたとき、取締役として株主と経営陣の間に入り、方針や数字のすり合わせなど様々な調整を担ってきました。今は外部の立場から、株主や経営陣に説明する数字と資料づくりをお手伝いします。',
  },
];

export default function Strengths() {
  return (
    <section id="strengths" className="py-16 md:py-20 bg-navy text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">株主側と現場、両方の事情を見てきました</h2>
        <p className="text-white/80 mb-8">オリックスでは投資した側の人間が投資先に常駐する文化があり、3社で統合の現場に立ってきました。今は外部の専門家として、その経験を会計と数字の支援に生かします。</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {POINTS.map((p) => (
            <div key={p.title} className="border-t border-white/25 pt-5">
              <h3 className="text-lg font-bold mb-2">{p.title}</h3>
              <p className="text-sm md:text-base text-white/85 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
