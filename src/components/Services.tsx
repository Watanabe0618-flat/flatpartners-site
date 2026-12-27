import React from 'react';
import dashboardExample from '../assets/dashboard-example.webp';
import { DASHBOARD_NOTE_URL } from '../noteLinks';

/*
  サービス：「PMI支援」のような言葉ではなく、「何を作ってお渡しするか」で説明する。
  各サービスの id（service-1〜4）は、悩み別の入口とnote記事からのリンク先。
*/
type Service = {
  id: string;
  title: string;
  body: string;
  givesLabel: string;
  gives: string[];
  price: string;
  priceNote?: string;
  forWhom: string;
};

const SERVICES: Service[] = [
  {
    id: 'service-dd',
    title: '買収前の財務・税務デューデリジェンス（DD）',
    body: '買う前に、相手の会社の数字と税務の中身を調べます。投資する側として買収を検討し、そのまま投資先に入って統合を進めてきたので、買収後の立ち上げで困る点まで見越して調べます。',
    givesLabel: 'お渡しするもの',
    gives: ['財務DDの報告書（正常収益力、運転資本・ネットデット、簿外債務など）', '税務DDの報告書（過年度の申告、潜在的な税務リスク、繰越欠損金など）', '契約条件と、買収後の統合（PMI）につなぐ論点の整理'],
    price: '個別お見積り',
    forWhom: '会社を買う予定の社長・経営企画、PEファンド、M&A仲介会社',
  },
  {
    id: 'service-1',
    title: 'M&A後の会計の立ち上げ',
    body: '買収した会社の決算を親会社に取り込み、新しい株主の基準で数字が出る状態を作ります。現場に入り、相手の経理の方と一緒に進めます。DDからお引き受けした場合は、調べた内容をそのまま立ち上げに生かせます。',
    givesLabel: 'お渡しするもの',
    gives: ['開始時の貸借対照表（開始BS）', '親会社への報告様式と、毎月の取り込み手順', '税務基準から日本の会計基準への切り替え', '合併・連結の会計処理の整理'],
    price: '個別お見積り',
    forWhom: '会社を買った側の経理責任者・経営企画、PEファンド、上場企業の子会社',
  },
  {
    id: 'service-2',
    title: '管理会計・KPI・資金繰りの仕組みづくり',
    body: '経営に必要な数字を、毎月決まった手順で出し、先の予測まで立てられるようにします。株主や銀行への報告にも対応します。現場の手が足りないときに入り、様式を作って回るまで伴走します。',
    givesLabel: 'お渡しするもの',
    gives: ['KPI（重要な指標）の設定と、毎月見る一覧表', '月次報告・予算実績の様式', '業績と資金繰りの予測', 'LBOローンのコベナンツ（財務制限条項）報告書の様式', '経理の方向けの作成手順書'],
    price: '個別お見積り',
    forWhom: '買収後の会社、ファンドの投資を受けた会社。M&Aに関係なく、成長中の中堅・中小企業の方も',
  },
  {
    id: 'service-3',
    title: '社外CFO・経営の相談相手',
    body: '毎月の数字を一緒に見ながら、投資・借入・組織の判断を壁打ちします。取締役として株主と経営陣の間に入り、調整してきた経験から、株主や金融機関への説明も一緒に考えます。',
    givesLabel: '毎月やること',
    gives: ['月次の数字の確認と、打ち手の相談', '投資・借入・設備投資の判断材料づくり', '銀行への説明資料の準備'],
    price: '月額15万円〜',
    priceNote: '訪問・オンライン併用',
    forWhom: '会社を買った社長、承継した社長、数字の相談相手がほしい成長企業の社長',
  },
  {
    id: 'service-4',
    title: '経理責任者の不在を埋める',
    body: '株主が変わると、求められる数字の水準やスピードが一気に上がります。その負担から、経理部長や経理責任者が退職・転職されるケースは珍しくありません。私自身、常駐先で経験してきました。そうして数字が止まりそうなときに、つなぎの責任者として入ります。',
    givesLabel: 'お渡しするもの',
    gives: ['止まっている月次・決算の立て直し', '業務の棚卸しと、引き継ぎ書', '後任の方の採用・立ち上がりの支援'],
    price: '個別お見積り',
    forWhom: '買収後の会社の社長、親会社・投資ファンドの担当者',
  },
];

type ServicesProps = {
  onDashboardInquire?: () => void;
};

export default function Services({ onDashboardInquire }: ServicesProps) {
  return (
    <section id="services" className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">お手伝いできること</h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-6" />
          <p className="text-base md:text-lg text-slate-700 max-w-3xl mx-auto">
            買う前の調査（DD）から、買ったあとの立ち上げまで、一続きでお引き受けできます。何を作ってお渡しするかで、ご説明します。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SERVICES.map((s, i) => (
            <article id={s.id} key={s.id} className="scroll-mt-28 rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-navy text-white px-6 py-5">
                <p className="text-xs font-bold text-white/70">サービス {i + 1}</p>
                <h3 className="text-xl font-bold leading-snug mt-1">{s.title}</h3>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-sm md:text-base text-slate-700 leading-relaxed">{s.body}</p>
                <p className="text-sm font-bold text-navy mt-5 mb-2">{s.givesLabel}</p>
                <ul className="space-y-2">
                  {s.gives.map((g) => (
                    <li key={g} className="flex items-start gap-2 bg-slate-50 rounded-lg px-3 py-2 text-sm text-slate-800">
                      <span className="w-2 h-2 rounded-sm bg-accent shrink-0 mt-1.5" aria-hidden="true" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
                {s.id === 'service-2' && (
                  <div id="dashboard-example" className="scroll-mt-24 mt-5 rounded-xl border-2 border-dashed border-accent/50 bg-orange-50/40 p-4">
                    <p className="text-sm font-bold text-navy mb-3">作れるものの例：社長が見る数字の画面</p>
                    <img
                      src={dashboardExample}
                      alt="経営ダッシュボードの見本。売上、粗利、営業利益、預金残高の推移と、気をつけたい点を1枚にまとめた画面"
                      width={1400}
                      height={823}
                      loading="lazy"
                      className="w-full h-auto rounded-lg border border-slate-200 bg-white"
                    />
                    <p className="mt-3 text-xs md:text-sm text-slate-700 leading-relaxed">
                      架空の会社の数字で作った見本です。売上から預金までを1枚にまとめ、気をつけたい所も並べています。御社の数字と、見たいことに合わせて作ります。
                    </p>
                    <button
                      type="button"
                      onClick={onDashboardInquire}
                      data-ga-event="consult_click"
                      data-ga-label="dashboard_example"
                      className="mt-4 w-full bg-navy hover:bg-navy/90 text-white font-bold rounded-full px-5 py-3 text-sm md:text-base transition"
                    >
                      この画面を自社の数字で作れるか相談する（30分無料）
                    </button>
                    {DASHBOARD_NOTE_URL && (
                      <p className="mt-3 text-center">
                        <a
                          href={DASHBOARD_NOTE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-ga-event="note_click"
                          data-ga-label="dashboard_example"
                          className="text-xs md:text-sm font-bold text-navy underline hover:text-accent-dark"
                        >
                          作った手順と、画面の読み方はnoteに書いています
                        </a>
                      </p>
                    )}
                  </div>
                )}
                <div className="mt-5 border border-slate-200 rounded-lg px-4 py-3 text-sm">
                  <span className="text-slate-500">料金：</span>
                  <span className="font-bold text-navy">{s.price}</span>
                  {s.priceNote && <span className="text-slate-500">（{s.priceNote}）</span>}
                </div>
                <p className="mt-4 text-xs md:text-sm text-slate-600">主なご依頼者：{s.forWhom}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm text-slate-600 text-center">
          税務・会計顧問（月額3万円〜）、会社の値段の算定（バリュエーション）も、それぞれ別の業務として引き続きお引き受けします。
          <a href="#investor-dd" className="ml-1 font-bold text-navy hover:text-accent-dark">投資家・仲介会社の方はこちら</a>
        </p>
      </div>
    </section>
  );
}
