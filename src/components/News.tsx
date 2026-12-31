import React from 'react';
import Fold from './Fold';

/*
  お知らせ（News）
  新しいお知らせは NEWS_ITEMS の先頭に追加してください（新しい順に表示）。
*/
type NewsItem = {
  date: string; // 表示用の日付（例：2026.12.07）
  tag: string;
  title: string;
  body: string;
  link?: { href: string; label: string };
};

/* HPに出すのは新しい順に3件まで */
const MAX_NEWS = 3;

const NEWS_ITEMS: NewsItem[] = [
  {
    date: '2026.12.17',
    tag: 'note',
    title: 'AXエバンジェリスト講座の学びをnoteにまとめました',
    body:
      '「AIは「下ごしらえ」、人は「判断」。松尾研のAX講座で学んだ、会社のAI活用」と題して、東京大学のAXエバンジェリスト講座で学んだことをnoteに書きました。',
    link: { href: 'https://note.com/flatpartners/n/nb3d43d2206c5', label: 'noteで記事を読む' },
  },
  {
    date: '2026.12.07',
    tag: '資格・認定',
    title: '東京大学「AXエバンジェリスト講座2026」を修了し、AXエバンジェリストに認定されました',
    body:
      '東京大学大学院 工学系研究科 技術経営戦略学専攻が主宰する「AXエバンジェリスト講座2026」を修了し、AXエバンジェリストとして認定されました。本講座は、組織へのAI活用（AX：AIトランスフォーメーション）を世の中に広める「普及役」を育てることを目的とした講座です。社外CFOとしての支援に、AIを活用した経営管理・業務効率化の視点を取り入れてまいります。',
  },
  {
    date: '2026.04.10',
    tag: '資格・認定',
    title: '東京大学 AI経営寄付講座「AI Business Insights 2026」を修了しました',
    body:
      '松尾豊教授らによる東京大学 AI経営寄付講座「AI Business Insights 2026」を修了しました。AIを経営戦略に活かすための基礎知識、研究事例、企業の先行事例を学びました。',
  },
];

export default function News() {
  return (
    <section id="news" className="pb-16 md:pb-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-lg md:text-xl font-bold text-navy mb-4">お知らせ</h2>
        <div className="border-t border-slate-200">
          {NEWS_ITEMS.slice(0, MAX_NEWS).map((item) => (
            <Fold
              key={item.date + item.title}
              label={`news_${item.date}`}
              title={
                <>
                  <time className="block text-xs md:text-sm font-normal text-slate-500">{item.date}</time>
                  <span className="text-sm md:text-base">{item.title}</span>
                </>
              }
            >
              <p className="text-sm md:text-base text-slate-700 leading-relaxed">{item.body}</p>
              {item.link && (
                <a
                  href={item.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ga-event="news_link_click"
                  data-ga-label={item.link.href}
                  className="inline-block mt-3 text-sm font-bold text-navy underline underline-offset-4"
                >
                  {item.link.label}
                </a>
              )}
            </Fold>
          ))}
        </div>
      </div>
    </section>
  );
}
