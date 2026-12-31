import React from 'react';
import { FileText } from 'lucide-react';
import Fold from './Fold';

type ResourceLink = { label: string; url: string };

const STEPS: {
  step: number;
  mood: string;
  subtitle: string;
  cards: { title: string; description: string; links: ResourceLink[] }[];
}[] = [
  {
    step: 1,
    mood: '「なんかヤバい気がする」',
    subtitle: 'まず現状を知る',
    cards: [
      {
        title: '「勘ピューター経営」からの脱却',
        description:
          '資金ショートの危機を「たまたま」乗り切ることを繰り返していませんか？直感への依存を捨て、データに基づく意思決定の基盤を作るための最初の一歩です。',
        links: [{ label: '脱・勘ピュータ経営', url: '/docs/kanpyuta-keiei.pdf' }],
      },
    ],
  },
  {
    step: 2,
    mood: '「利益は出てるのに、お金がない」',
    subtitle: '利益構造を見える化する',
    cards: [
      {
        title: '経営判断のための「利益の方程式」',
        description:
          'P（単価）× Q（数量）− V（変動費）− F（固定費）＝ G（利益）。たった5つの記号で、利益創出の仕組みを読み解きます。',
        links: [{ label: '変動損益計算の実例', url: '/docs/hendo-soneki.pdf' }],
      },
    ],
  },
  {
    step: 3,
    mood: '「銀行 / 投資で具体的に困った」',
    subtitle: '資金と投資を数字で判断する',
    cards: [
      {
        title: '銀行員はここを見ている！「銀行対策とCF予測」',
        description:
          '「夢」を語る前に、「返済の確実性」を数字で証明する。資金調達を成功させるキャッシュフロー予測のポイントを解説します。',
        links: [{ label: '銀行対策マニュアル', url: '/docs/ginko-taisaku.pdf' }],
      },
      {
        title: '会社の命運を分ける「設備投資の意思決定」',
        description:
          'なんとなくの直感ではなく、回収期間や、将来のお金を今の価値に直して見る指標などのデータを用いて、投資回収の道すじを見える化するアプローチです。',
        links: [{ label: '設備投資の意思決定', url: '/docs/setsubi-toshi.pdf' }],
      },
    ],
  },
  {
    step: 4,
    mood: '「そろそろ誰かに任せたい」',
    subtitle: '専門家と一緒に実行する',
    cards: [
      {
        title: '経営を加速させる新しい選択肢「社外CFO」',
        description:
          '売上づくりに集中したいのに、お金の仕事に時間を取られていませんか？成長する中堅・中小企業の賢い選択肢です。',
        links: [{ label: '社外CFOの活用法', url: '/docs/shagai-cfo.pdf' }],
      },
      {
        title: '顧問税理士先生と「社外CFO」の役割分担マップ',
        description:
          '既存の先生との関係性はそのままに、「守り」と「攻め」の両輪で強力な経営チームを構築します。',
        links: [{ label: '役割分担マップ', url: '/docs/yakuwari-buntan.pdf' }],
      },
    ],
  },
  {
    step: 5,
    mood: '「会社の出口を考え始めた」',
    subtitle: '会社の価値を知る',
    cards: [
      {
        title: '会社の値段はどう決まる？「株価算定（バリュエーション）」',
        description:
          'M&Aの現場でプロが使う「価値を測る3つのレンズ」と、見えない価値（のれん）の正体を解説します。',
        links: [
          { label: '株価算定ロジック（簡易版）', url: '/docs/kabuka-santei-kani.pdf' },
          { label: '株価算定ロジック（標準版）', url: '/docs/kabuka-santei-hyojun.pdf' },
        ],
      },
    ],
  },
];

export default function Knowledge() {
  return (
    <section id="knowledge" className="py-16 md:py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">分野別豆知識</h2>
          <p className="text-base text-slate-700">無料の資料です。御社の状況に近いものからお読みください。</p>
        </div>
        <div className="border-t border-slate-200">
          {STEPS.map((s) => (
            <Fold key={s.step} label={`knowledge_${s.step}`} title={s.mood} lead={s.subtitle}>
              <div className="space-y-6">
                {s.cards.map((c) => (
                  <div key={c.title}>
                    <h4 className="font-bold text-slate-800 leading-snug">{c.title}</h4>
                    <p className="mt-1 text-sm md:text-base text-slate-700 leading-relaxed">{c.description}</p>
                    {c.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-ga-event="pdf_view"
                        data-ga-label={link.label}
                        className="flex items-center gap-2 min-h-[44px] text-sm md:text-base font-bold text-navy underline underline-offset-4 hover:text-accent-dark"
                      >
                        <FileText className="w-4 h-4 shrink-0" />
                        {link.label}（PDF）
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </Fold>
          ))}
        </div>
      </div>
    </section>
  );
}
