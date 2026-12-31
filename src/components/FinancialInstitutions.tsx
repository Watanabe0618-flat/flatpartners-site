import React from 'react';
import Fold from './Fold';

interface Props {
  /** クリックでお問い合わせフォームのカテゴリを「金融機関連携」に初期設定して移動 */
  onInquire: () => void;
}

export default function FinancialInstitutions({ onInquire }: Props) {
  return (
    <Fold id="finance" label="finance" title="金融機関のご担当者様へ" lead="お取引先への社外CFO派遣">
        <p className="text-sm md:text-base text-slate-700 leading-relaxed">
          銀行・信用金庫のお取引先で、「社長が一人で抱えている」「試算表が遅く、数字が見えていない」「投資判断に踏み出せない」といった課題はありませんか。御行・御庫の費用負担なく、お取引先の社長の右腕として経営の中身に伴走し、金融機関の皆さまが見たい数字と対話を引き出します。私自身、投資先企業の借り手側でコベナンツ管理（財務制限条項の遵守報告）やリファイナンスを担ってきたため、金融機関の皆さまが融資先に求める規律と資料を理解しています。守秘義務・利益相反には細心の注意を払い、既存の顧問税理士の先生との関係はそのままに、「守り」と「攻め」の役割分担で連携します。
        </p>
        <div className="mt-6">
          <button
            type="button"
            onClick={onInquire}
            data-ga-event="form_submit"
            className="inline-flex items-center justify-center gap-2 bg-navy text-white font-bold py-3.5 px-8 rounded-full hover:bg-navy-dark transition-colors min-h-[48px]"
          >
            連携について問い合わせる
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
    </Fold>
  );
}
