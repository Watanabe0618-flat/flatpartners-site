import React from 'react';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export default function FloatingCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
      <div className="flex gap-2 px-3 py-2.5">
        {/* 主ボタン：相談の申し込み（最優先） */}
        <motion.a
          href="#contact"
          data-ga-event="consult_click"
          whileTap={{ scale: 0.96 }}
          className="flex-[2] bg-navy text-white rounded-[10px] flex items-center justify-center gap-1.5 py-3 px-2 shadow-sm font-bold text-[13px]"
        >
          <Send className="w-4 h-4" />
          60分無料相談を申し込む
        </motion.a>

        {/* 副ボタン：LINE */}
        <motion.a
          href="https://line.me/R/ti/p/@602drfaq"
          target="_blank"
          rel="noopener noreferrer"
          data-ga-event="line_click"
          whileTap={{ scale: 0.96 }}
          className="flex-[1] bg-white text-[#06C755] border border-[#06C755] rounded-[10px] flex items-center justify-center gap-1.5 py-3 px-2 shadow-sm font-bold text-[13px]"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M24 10.304c0-5.369-5.383-9.738-12-9.738-6.616 0-12 4.369-12 9.738 0 4.814 4.269 8.846 10.036 9.608.391.084.922.258 1.057.592.122.303.079.778.039 1.085l-.171 1.027c-.053.303-.242 1.186 1.039.647 1.281-.54 6.911-4.069 9.428-6.967 1.739-1.907 2.572-3.843 2.572-5.992zM8.58 12.76H6.103c-.342 0-.622-.279-.622-.622V7.485c0-.342.279-.622.622-.622s.622.279.622.622v4.031h1.855c.342 0 .622.279.622.622s-.279.623-.622.623zm3.507 0h-1.244c-.342 0-.622-.279-.622-.622V7.485c0-.342.279-.622.622-.622s.622.279.622.622v4.653c0 .343-.279.622-.622.622zm4.496-3.111c0 .342-.279.622-.622.622h-1.244v1.867c0 .342-.279.622-.622.622s-.622-.279-.622-.622V7.485c0-.342.279-.622.622-.622s.622.279.622.622v1.867h1.244c.342 0 .622.279.622.622zm4.496-1.542c0 .342-.279.622-.622.622h-1.867l1.867 2.489c.124.166.166.373.104.56-.062.187-.228.332-.415.332h-1.244c-.207 0-.394-.104-.518-.269l-1.867-2.489v2.136c0 .342-.279.622-.622.622s-.622-.279-.622-.622V7.485c0-.342.279-.622.622-.622h1.244c.207 0 .394.104.518.269l1.867 2.489V7.485c0-.342.279-.622.622-.622s.622.279.622.622v2.489z" />
          </svg>
          LINE
        </motion.a>
      </div>
    </div>
  );
}
