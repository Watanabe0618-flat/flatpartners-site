import React from 'react';

/*
  開閉式の見出し。中身はHTMLに残したまま畳む。
  閉じた中への「#欄の名前」リンクは、App.tsx の openFoldsFor が開いてから移動する。
*/
type FoldProps = {
  key?: React.Key;
  id?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  /** GA4の fold_open のラベル */
  label: string;
  children: React.ReactNode;
};

export default function Fold({ id, title, lead, label, children }: FoldProps) {
  return (
    <details id={id} className="group border-b border-slate-200">
      <summary
        data-ga-event="fold_open"
        data-ga-label={label}
        className="flex items-center gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden"
      >
        <div className="flex-1 min-w-0">
          <h3 className="text-base md:text-lg font-bold text-navy leading-snug">{title}</h3>
          {lead && <p className="mt-1 text-sm md:text-base text-slate-700 leading-relaxed">{lead}</p>}
        </div>
        <svg className="w-5 h-5 text-navy shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <div className="pb-8">{children}</div>
    </details>
  );
}
