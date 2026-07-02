import React from 'react';
import { Landmark } from 'lucide-react';

interface Props {
  /** クリックでお問い合わせフォームのカテゴリを「金融機関連携」に初期設定して移動 */
  onInquire: () => void;
}

export default function FinancialInstitutions({ onInquire }: Props) {
  return (
    <section id="finance" className="py-20 md:py-24 bg-navy">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
            <Landmark className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white leading-tight">
            金融機関のご担当者様へ｜お取引先への社外CFO派遣
          </h2>
        </div>

        <p className="text-blue-100 leading-relaxed md:text-lg">
          銀行・信用金庫のお取引先で、「社長が一人で抱えている」「試算表が遅く、数字が見えていない」「投資判断に踏み出せない」といった課題はありませんか。御行・御庫の費用負担なく、お取引先の社長の右腕として経営の中身に伴走し、金融機関の皆さまが見たい数字と対話を引き出します。私自身、投資先企業の借り手側でコベナンツ管理（財務制限条項の遵守報告）やリファイナンスを担ってきたため、金融機関の皆さまが融資先に求める規律と資料を理解しています。守秘義務・利益相反には細心の注意を払い、既存の顧問税理士の先生との関係はそのままに、「守り」と「攻め」の役割分担で連携します。
        </p>

        <div className="mt-8">
          <button
            type="button"
            onClick={onInquire}
            data-ga-event="form_submit"
            className="inline-flex items-center justify-center gap-2 bg-white text-navy font-bold py-3.5 px-8 rounded-full shadow-lg hover:bg-slate-100 transition-colors min-h-[48px]"
          >
            連携について問い合わせる
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
