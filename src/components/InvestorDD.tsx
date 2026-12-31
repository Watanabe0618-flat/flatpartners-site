import React from 'react';
import Fold from './Fold';

interface Props {
  /** クリックでお問い合わせフォームのカテゴリを「M&A（買収・経営統合・売却）」に初期設定して移動 */
  onInquire: () => void;
}

const SERVICES = [
  {
    title: '財務・税務デューデリジェンス（DD）',
    body: '正常収益力（EBITDA）の把握、運転資本・ネットデットの分析、簿外債務・偶発債務の検出に加え、過年度申告の妥当性、潜在的な税務リスク、繰越欠損金の評価、買収ストラクチャーへの示唆までを一体で整理します。',
  },
  {
    title: '企業価値評価（バリュエーション）',
    body: 'DCF法・マルチプル法等による株式価値・事業価値の算定。前提条件の妥当性まで踏み込んで検証します。',
  },
  {
    title: '契約条件・PMIへの接続',
    body: '検出したレッドフラッグを、表明保証（レップ）・価格調整・買収後の統合計画（PMI）に落とし込む論点として整理します。',
  },
];

export default function InvestorDD({ onInquire }: Props) {
  return (
    <Fold id="investor-dd" label="investor_dd" title="投資家・M&A仲介会社の皆様へ" lead="財務・税務デューデリジェンスと企業価値評価">
          <p className="text-sm md:text-base text-slate-700 leading-relaxed">
            PEファンド・事業会社・M&A仲介／FAの皆様へ。投資検討先の財務・税務デューデリジェンス（DD）と企業価値評価（バリュエーション）を、投資実行からPMI・EXITまでを当事者として経験した公認会計士・税理士がご支援します。独立後もDD案件を受託し、クロージングまで完了しています（守秘義務により詳細は非開示）。
          </p>
          <ul className="mt-5 space-y-4">
            {SERVICES.map(({ title, body }) => (
              <li key={title}>
                <p className="font-bold text-navy">{title}</p>
                <p className="text-sm md:text-base text-slate-700 leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-bold text-navy">評論家のレポートで終わらせません。</p>
          <p className="mt-3 text-sm md:text-base text-slate-700 leading-relaxed">
            投資モデルの作成・DD・SPA交渉から、取締役としての常駐によるPMI、そしてEXITまでを当事者としてやり切った経験があります。だからこそ、DDで検出したレッドフラッグが「買収後に実際にどう効いてくるか」まで見据えて指摘いたします。投資判断と買収後の実行に直結するご報告をお約束します。
          </p>
          <p className="mt-4 text-xs md:text-sm text-slate-500">
            対象：PEファンド／事業会社の経営企画・M&A担当／M&A仲介・FA
          </p>
          <div className="mt-6">
          <button
            type="button"
            onClick={onInquire}
            data-ga-event="consult_click"
            data-ga-label="investor_dd"
            className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-dark text-white font-bold py-3.5 px-8 rounded-full transition-colors min-h-[48px]"
          >
            DD・評価業務について問い合わせる
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
          </div>
    </Fold>
  );
}
