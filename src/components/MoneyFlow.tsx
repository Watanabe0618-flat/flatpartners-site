import React, { useEffect, useRef, useState } from 'react';
import Fold from './Fold';
import { ANIM_SECONDS, SCENES, drawScene } from '../moneyFlow';

/*
  動画を最初に見せ、下に「利益（PL）と預金（CF）を横に並べ、差をBSで説明する図」を畳んで置く。
  動画は再生を押すまで読み込まない（preload="none"）。
  自動では動かさず、読む人がボタンで進める。動きを減らす設定の人には結果だけを見せる。
*/
export default function MoneyFlow() {
  const [i, setI] = useState(0);
  const [u, setU] = useState(ANIM_SECONDS);
  const played = useRef(false);
  const end = i === SCENES.length - 1;
  const scene = SCENES[i];

  useEffect(() => {
    if (i === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setU(ANIM_SECONDS);
      return;
    }
    let id = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const s = Math.max(0, (now - start) / 1000);
      setU(Math.min(s, ANIM_SECONDS));
      if (s < ANIM_SECONDS) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [i]);

  // GA4計測：動画の再生（1回の表示につき1度だけ送る）
  const trackPlay = () => {
    if (played.current) return;
    played.current = true;
    (window as any).gtag?.('event', 'money_flow_video_play');
  };

  const go = (n: number) => {
    setU(0);
    setI(n);
  };

  return (
    <section id="money-flow" className="py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">
            <span className="inline-block">利益は出ているのに、</span>
            <span className="inline-block">なぜお金が残らないのか</span>
          </h2>
          <p className="text-base md:text-lg text-slate-700"><span className="inline-block">PL、CF、BSを見比べると、</span><span className="inline-block">お金の行き先が分かります。</span></p>
        </div>

        <video
          controls
          playsInline
          preload="none"
          width={1080}
          height={1350}
          poster="/videos/money-flow.jpg"
          src="/videos/money-flow.mp4"
          onPlay={trackPlay}
          aria-label="PLの利益がBSの純資産に加わり、CFの期末の預金がBSの預金と一致することを示す約1分の動画"
          className="block w-full h-auto max-w-[440px] mx-auto rounded-xl border border-slate-200"
        />
        <p className="mt-3 text-center text-xs md:text-sm text-slate-500"><span className="inline-block">約1分の動画です。音声はありません。</span><span className="inline-block">説明用の架空の会社の数字です。</span></p>

        <div className="mt-10 border-t border-slate-200 max-w-5xl mx-auto">
          <Fold label="money_flow_figure" title="1つずつ確かめる" lead="同じ会社の1年を、ボタンで順に見られます。">
            <div className="grid gap-5 lg:gap-x-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr]">
              <div aria-live="polite" className="min-h-[136px] lg:min-h-[190px] lg:pt-6 lg:col-start-2 lg:row-start-1">
                <h3 className="text-xl md:text-2xl font-bold text-navy leading-snug mb-3">
                  {/* 「。」の後だけで改行させ、語の途中で切れないようにする */}
                  {scene.title.split(/(?<=[。、])/).map((t) => (
                    <span key={t} className="inline-block">{t}</span>
                  ))}
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">{scene.text}</p>
              </div>

              <div className="lg:col-start-1 lg:row-start-1 lg:row-span-2">
                <svg
                  viewBox="-2 -2 704 732"
                  className="block w-full max-w-[600px] mx-auto"
                  role="img"
                  aria-label={`${scene.title} ${scene.text}`}
                  dangerouslySetInnerHTML={{ __html: drawScene(i, i === 0 ? ANIM_SECONDS : u) }}
                />
                <p className="text-center text-xs md:text-sm text-slate-500 mt-3">説明用の架空の会社の数字です（単位：百万円）</p>
              </div>

              <div className="lg:col-start-2 lg:row-start-2">
                <div className="flex gap-3 mb-4">
                  <button
                    type="button"
                    onClick={() => go(i - 1)}
                    disabled={i === 0}
                    className="min-h-[48px] px-5 rounded-lg border border-navy text-navy font-bold disabled:border-slate-200 disabled:text-slate-400"
                  >
                    戻る
                  </button>
                  <button
                    type="button"
                    onClick={() => go(end ? 0 : i + 1)}
                    data-ga-event="money_flow_step"
                    data-ga-label={end ? 'はじめから' : SCENES[i + 1].nav}
                    className="min-h-[48px] flex-1 lg:flex-none lg:px-10 rounded-lg bg-navy hover:bg-navy-dark text-white font-bold transition-colors"
                  >
                    {i === 0 ? '1年を順に見る' : end ? 'はじめから見る' : '次へ'}
                  </button>
                </div>
                <ol className="grid grid-cols-4 gap-2 lg:max-w-sm">
                  {SCENES.slice(1).map((s, j) => (
                    <li key={s.nav}>
                      <button
                        type="button"
                        onClick={() => go(j + 1)}
                        aria-current={i === j + 1 ? 'step' : undefined}
                        className={`w-full min-h-[44px] rounded-md text-sm transition-colors ${
                          i === j + 1 ? 'bg-navy text-white font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {s.nav}
                      </button>
                    </li>
                  ))}
                </ol>
                {end && (
                  <p className="mt-6 text-base text-slate-700 leading-relaxed">
                    御社の数字でも、同じように確かめられます。
                    <a href="#contact" data-ga-event="consult_click" data-ga-label="money_flow" className="block mt-1 font-bold text-navy underline underline-offset-4 hover:text-accent-dark">
                      30分無料の壁打ち相談へ
                    </a>
                  </p>
                )}
              </div>
            </div>
          </Fold>
        </div>
      </div>
    </section>
  );
}
