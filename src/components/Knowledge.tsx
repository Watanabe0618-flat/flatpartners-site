import React from 'react';
import { FileText } from 'lucide-react';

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

function StepBadge({ step, mood, subtitle }: { step: number; mood: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <div className="w-12 h-12 rounded-full flex items-center justify-center bg-navy text-white font-bold text-lg shrink-0 shadow-lg shadow-navy/30">
        {step}
      </div>
      <div>
        <p className="text-navy font-bold text-sm tracking-wider">STEP {step}</p>
        <h3 className="text-lg md:text-xl font-bold text-slate-800 leading-tight">
          {mood}
          <span className="block md:inline text-sm md:text-base font-normal text-slate-500 md:ml-2 mt-1 md:mt-0">
            ——{subtitle}
          </span>
        </h3>
      </div>
    </div>
  );
}

function ResourceCard({ title, description, links }: { title: string; description: string; links: ResourceLink[] }) {
  const single = links.length === 1;
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden">
      {/* ストックフォトは撤去し、アイコン＋図解風のヘッダーに置き換え */}
      <div className="bg-navy/5 border-b border-slate-100 p-6 flex items-center gap-3">
        <div className="w-12 h-12 rounded-lg bg-white shadow-sm flex items-center justify-center shrink-0">
          <FileText className="w-6 h-6 text-navy" />
        </div>
        <span className="text-xs font-bold text-navy/70 tracking-wider">無料公開資料</span>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h4 className="text-lg font-bold text-slate-800 mb-3 leading-snug">{title}</h4>
        <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-grow">{description}</p>

        <div className="mt-auto space-y-3">
          {links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              data-ga-event="pdf_view"
              data-ga-label={link.label}
              className="flex items-center justify-between w-full bg-navy hover:bg-navy-dark text-white px-4 py-3 rounded-lg text-sm font-semibold transition-all min-h-[44px]"
            >
              <span className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                {single ? '資料を読む（PDF）' : `${link.label}（PDF）`}
              </span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          ))}

          {/* 資料から相談への導線 */}
          <a
            href="#contact"
            data-ga-event="consult_click"
            className="block text-xs text-slate-500 hover:text-navy transition-colors pt-1"
          >
            読んだ内容を御社の数字で実践するなら → <span className="font-bold text-navy">60分無料の壁打ち相談</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Knowledge() {
  return (
    <section id="knowledge" className="py-20 md:py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">分野別豆知識</h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-6" />
          <p className="text-slate-600 max-w-2xl mx-auto">
            経営に役立つ専門的な知見を、分かりやすい資料にまとめました。
            <br />
            すべて無料で公開しています。御社の状況に近いステップから、お読みください。
          </p>
        </div>

        <div className="space-y-12 md:space-y-16">
          {STEPS.map((stepData) => (
            <div key={stepData.step}>
              <StepBadge step={stepData.step} mood={stepData.mood} subtitle={stepData.subtitle} />
              <div
                className={`grid gap-6 md:ml-16 ${
                  stepData.cards.length === 1 ? 'grid-cols-1 max-w-2xl' : 'grid-cols-1 md:grid-cols-2'
                }`}
              >
                {stepData.cards.map((card, i) => (
                  <div key={i} className="contents">
                    <ResourceCard title={card.title} description={card.description} links={card.links} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
