import React, {StrictMode, useState} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './looks.css';

/* 色の案の確認用。?look=a / b / now で切り替える。案が決まったら、この切り替えごと外してから本番に出す。 */
document.addEventListener('submit', (e) => { e.preventDefault(); e.stopPropagation(); }, true);

const LOOKS = [['now', '今'], ['a', 'A'], ['b', 'B']] as const;

function Preview() {
  const [look, setLook] = useState(new URLSearchParams(location.search).get('look') || 'a');
  const change = (k: string) => {
    setLook(k);
    history.replaceState(null, '', `?look=${k}${location.hash}`);
  };
  return (
    <div className={look === 'now' ? '' : `look look-${look}`}>
      <App />
      <div role="group" aria-label="色の案の切り替え" className="fixed left-3 bottom-[84px] md:left-4 md:bottom-4 z-[60] flex rounded-md overflow-hidden border border-slate-400 bg-white text-xs opacity-80 hover:opacity-100">
        {LOOKS.map(([k, n]) => (
          <button key={k} type="button" aria-pressed={look === k} onClick={() => change(k)}
            className={`min-w-[36px] h-9 px-2 font-bold ${look === k ? 'bg-slate-700 text-white' : 'text-slate-700'}`}>{n}</button>
        ))}
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Preview />
  </StrictMode>,
);
