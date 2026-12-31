import React from 'react';

const ITEMS = [
  { label: 'ミッション（私たちの使命）', title: '情報の非対称性を克服し、経営者が「確信」をもって決断できる環境を創る', body: '会計や税務、ファイナンスの専門用語は、時に経営の視界を曇らせます。私たちは難解な事象を「フラット（平易）」な言葉に翻訳し、経営者が直感と論理の両面から、迷いなく次の一手を打てる環境を提供します。' },
  { label: 'ビジョン（目指す未来）', title: '経営者と専門家が「フラット」に響き合い、共に新しい光を共創する社会へ', body: '目指すのは、先生と生徒のような上下関係でも、単なる業務委託でもありません。互いに顔を突き合わせ、同じ目線を持つ「パートナー」として深く共鳴し合い、企業が自律的に成長し続けるWIN-WINの未来を社会に増やしていきます。' },
  { label: 'バリュー 1', title: '評論家ではなく、現場の当事者であれ', body: '投資先の取締役として、買収後の統合から売却まで携わった経験を生かし、現場で使える会計の仕組みづくりと、資金調達の準備をお手伝いします。' },
  { label: 'バリュー 2', title: '壁を作らず、本質をシンプルに伝える', body: '複雑な情報を整理・分解し、経営の意思決定に直結する重要なポイントだけを抽出します。専門知識を振りかざすのではなく、常に経営者とフラットな関係で、わかりやすく対話します。' },
  { label: 'バリュー 3', title: '目の前のお客様に尽くし、調和を重んじる', body: 'すべての出発点は、目の前のお客様に喜んでいただくこと。誠実な対話を通じて課題に正面から向き合い、関わるすべての人々にとって調和のとれた最適解を導き出します。' },
];

/* 代表プロフィールの中に畳んで表示する */
export default function MVV() {
  return (
    <dl className="space-y-6">
      {ITEMS.map((m) => (
        <div key={m.label}>
          <dt>
            <span className="block text-sm text-slate-500">{m.label}</span>
            <span className="block font-bold text-navy leading-snug mt-0.5">{m.title}</span>
          </dt>
          <dd className="mt-1.5 text-sm md:text-base text-slate-700 leading-relaxed">{m.body}</dd>
        </div>
      ))}
    </dl>
  );
}
