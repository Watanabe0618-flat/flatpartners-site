import React from 'react';

const CONCERNS = [
  '利益は出ているのに、なぜか手元にお金が残らない',
  '税理士の先生には聞きにくい、「経営の未来」の相談相手がいない',
  '投資やM&Aの判断を、数字の裏付けなく "勘" で決めてしまっている',
];

export default function Concerns() {
  return (
    <section id="concerns" className="py-20 md:py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-navy mb-12">
          こんな「数字の悩み」はありませんか？
        </h2>

        <div className="space-y-4">
          {CONCERNS.map((text) => (
            <div
              key={text}
              className="flex items-start gap-4 bg-white rounded-xl border border-slate-200 shadow-sm p-5 md:p-6"
            >
              <svg
                className="w-6 h-6 text-accent shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M12 3a9 9 0 100 18 9 9 0 000-18z" />
              </svg>
              <p className="text-base md:text-lg text-slate-800 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-lg md:text-xl font-bold text-navy leading-relaxed">
          その悩み、M&A先に役員常駐した実務派会計士が、<br className="hidden md:block" />
          右腕となって解決します。
        </p>
      </div>
    </section>
  );
}
