import React from 'react';
import { DASHBOARD_NOTE_URL, DASHBOARD_NOTE_TITLE } from '../noteLinks';

/* HPに出すのは先頭から3件まで。記事を足しても欄は伸びない（残りはnoteの一覧へ）。 */
const MAX_ARTICLES = 3;

/* noteの記事紹介。URLには計測用のutmを付けない（HP→noteは外部リンク）。 */
const ARTICLES = [
  { tag: 'はじめての方へ', title: 'はじめての方へ。M&Aは、買ってからが本番です。', href: 'https://note.com/flatpartners/n/ncfe9d347219a' },
  ...(DASHBOARD_NOTE_URL ? [{ tag: '経営の数字とAI', title: DASHBOARD_NOTE_TITLE, href: DASHBOARD_NOTE_URL }] : []),
  { tag: 'M&A・PMIの現場から', title: 'M&Aは成約後が本番。2兆円企業の現場で学んだ、財務専門家の選び方', href: 'https://note.com/flatpartners/n/n5f0d030503fe' },
  { tag: 'M&A・PMIの現場から', title: '突然、税務調査官が10人来た日。年商500億円企業のPMI現場で学んだ「心と会計」の整え方', href: 'https://note.com/flatpartners/n/ndc91bf3a6b78' },
  { tag: 'M&A・PMIの現場から', title: '税理士法人が連結決算を組めなかった。朝4時半の福岡で学んだ、PMI専門家の選び方', href: 'https://note.com/flatpartners/n/n6877c8417271' },
  { tag: 'M&A・PMIの現場から', title: 'WEBマーケを「一人の営業の個人技」から会社の仕組みへ。広告費を下げ、明治創業の老舗を買うまで', href: 'https://note.com/flatpartners/n/n40844a7584b6' },
  { tag: 'M&A・PMIの現場から', title: '売却価格は、最後の交渉では決まらなかった。7年間常駐してEXITした会社の「正常な収益力」の作り方', href: 'https://note.com/flatpartners/n/n302c5c017b94' },
  { tag: '講座の学び', title: 'AIは「下ごしらえ」、人は「判断」。松尾研のAX講座で学んだ、会社のAI活用', href: 'https://note.com/flatpartners/n/nb3d43d2206c5' },
];

export default function NoteArticles() {
  return (
    <section id="note" className="py-16 md:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">現場の話は、noteに書いています</h2>
          <p className="text-base text-slate-700">投資から統合、売却までの実話です。</p>
        </div>
        <div className="border-t border-slate-200">
          {ARTICLES.slice(0, MAX_ARTICLES).map((a) => (
            <a
              key={a.href}
              href={a.href}
              target="_blank"
              rel="noopener noreferrer"
              data-ga-event="note_click"
              data-ga-label={a.title}
              className="flex items-center gap-4 border-b border-slate-200 py-4 hover:bg-slate-50 transition-colors"
            >
              <div className="flex-1">
                <p className="text-xs md:text-sm text-slate-500">{a.tag}</p>
                <p className="text-sm md:text-base font-bold text-navy leading-snug mt-0.5">{a.title}</p>
              </div>
              <svg className="w-4 h-4 text-navy shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          ))}
        </div>
        <div className="text-center mt-6">
          <a href="https://note.com/flatpartners" target="_blank" rel="noopener noreferrer" data-ga-event="note_click" data-ga-label="note_all" className="text-sm font-bold text-navy hover:text-accent-dark">
            noteの記事をすべて見る →
          </a>
        </div>
      </div>
    </section>
  );
}
