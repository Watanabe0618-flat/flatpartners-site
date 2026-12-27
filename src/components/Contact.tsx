import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface ContactProps {
  /** 金融機関セクション等から遷移した際に初期選択するカテゴリ */
  presetCategory?: string;
}

const CATEGORIES = ['買収前の調査（DD）', 'M&A後の会計の立ち上げ', '管理会計・KPI・資金繰り', '経理責任者の不在', '社外CFO・経営の相談', '税務・会計顧問', 'M&A（買収・経営統合・売却）', '金融機関連携', 'その他'];
// ご用件：相談と営業を分けて数えるための区分。GA4にはご用件ごとに別のイベント名で送る。
const PURPOSES = [
  { value: '無料相談', event: 'inquiry_consult' },
  { value: '営業・ご提案', event: 'inquiry_sales' },
  { value: 'その他', event: 'inquiry_other' },
];
const SOURCES = ['note', 'X（旧Twitter）', '検索', 'ご紹介', 'その他'];

export default function Contact({ presetCategory }: ContactProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    purpose: '',
    name: '',
    email: '',
    phone: '',
    category: '',
    source: '',
    message: '',
  });

  // 外部（金融機関CTA等）からカテゴリ指定があれば反映
  useEffect(() => {
    if (presetCategory) {
      setFormData((prev) => ({ ...prev, category: presetCategory }));
    }
  }, [presetCategory]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const body = new URLSearchParams();
      body.append('form-name', 'contact'); // Netlify がフォームを識別するために必須
      body.append('bot-field', ''); // ハニーポット（空で送信）
      body.append('purpose', formData.purpose);
      body.append('name', formData.name);
      body.append('phone', formData.phone);
      body.append('email', formData.email);
      body.append('category', formData.category);
      body.append('source', formData.source);
      body.append('message', formData.message);

      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      // 送信が完了したときだけ、ご用件ごとのイベントをGA4へ送る
      const ev = PURPOSES.find((p) => p.value === formData.purpose)?.event || 'inquiry_other';
      const w = window as any;
      const params = { inquiry_type: formData.purpose || 'その他', inquiry_category: formData.category };
      if (typeof w.gtag === 'function') {
        w.gtag('event', ev, params);
      } else if (Array.isArray(w.dataLayer)) {
        w.dataLayer.push({ event: ev, ...params });
      }

      setStatus('success');
      setFormData({ purpose: '', name: '', email: '', phone: '', category: '', source: '', message: '' });
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-20 md:py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">
            まずは30分、無料で壁打ちしませんか？
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-6" />
          <p className="text-base md:text-lg text-slate-700">
            セールスではありません。「こんなことを相談してもいいのかな？」という内容でも大丈夫です。
          </p>
        </div>

        {/* お問い合わせフォーム（主役）／ LINE・電話（補助） */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* LINE相談・電話（補助） */}
          <div className="bg-navy text-white rounded-3xl shadow-xl p-8 lg:p-10 flex flex-col order-2 lg:col-span-1">
            <h3 className="text-xl font-bold mb-6">LINEで相談する</h3>

            <div className="flex items-center gap-6 mb-8">
              <a
                href="https://line.me/R/ti/p/@602drfaq"
                target="_blank"
                rel="noopener noreferrer"
                data-ga-event="line_click"
                className="inline-flex items-center justify-center bg-[#06C755] hover:bg-[#05b34c] text-white font-bold py-3 px-6 rounded-full transition-colors min-h-[48px]"
              >
                LINEで相談する
              </a>
              <img
                src="https://qr-official.line.me/gs/M_602drfaq_GW.png?oat_content=qr"
                alt="LINE友だち追加用QRコード"
                loading="lazy"
                className="w-24 h-24 rounded bg-white p-1"
              />
            </div>

            <div className="space-y-6 text-sm mt-auto">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-300 shrink-0 mt-0.5" />
                <div>
                  <p className="text-blue-200 mb-1">お電話（補助）</p>
                  <a
                    href="tel:05017201202"
                    data-ga-event="tel_click"
                    className="text-2xl font-bold hover:text-accent transition-colors"
                  >
                    050-1720-1202
                  </a>
                  <p className="text-blue-200 mt-1">受付：平日 10:00〜18:00</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-300 shrink-0 mt-0.5" />
                <div>
                  <p className="text-blue-200 mb-1">メール</p>
                  <a href="mailto:info@flatpartners.net" className="text-lg font-medium hover:text-white transition-colors underline underline-offset-4 decoration-blue-400/50">
                    info@flatpartners.net
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-300 shrink-0 mt-0.5" />
                <div>
                  <p className="text-blue-200 mb-1">所在地</p>
                  <p className="leading-relaxed">東京都</p>
                  <p className="text-blue-200 mt-3 mb-1">面談場所</p>
                  <p className="leading-relaxed">神楽坂（新宿区）またはオンライン</p>
                </div>
              </div>
            </div>
          </div>

          {/* お問い合わせフォーム（主役・大きく） */}
          <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-10 border border-slate-200 order-1 lg:col-span-2">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center h-full text-center py-10"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-4">送信が完了しました</h4>
                  <p className="text-slate-600 mb-8 max-w-sm">
                    お問い合わせありがとうございます。内容を確認次第、ご連絡させていただきます。
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="px-8 py-3 bg-navy text-white font-bold rounded-lg hover:bg-navy-dark transition-colors"
                  >
                    フォームに戻る
                  </button>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">お問い合わせフォーム</h4>
                  <p className="text-sm text-slate-500 mb-5">
                    <span className="text-red-500">*</span> は必須項目です
                  </p>

                  {/* data-netlify と name は index.html の静的フォーム定義と一致させる */}
                  <form className="space-y-4" onSubmit={handleSubmit} data-netlify="true" name="contact">
                    <input type="hidden" name="form-name" value="contact" />
                    <p className="hidden">
                      <label>Don’t fill this out if you’re human: <input name="bot-field" /></label>
                    </p>

                    <fieldset>
                      <legend className="block text-sm font-medium text-slate-700 mb-2">
                        ご用件 <span className="text-red-500">*</span>
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {PURPOSES.map((p) => (
                          <label
                            key={p.value}
                            className={`flex items-center gap-2 rounded-lg border px-4 py-3 cursor-pointer text-base ${
                              formData.purpose === p.value ? 'border-navy bg-navy/5 font-bold text-navy' : 'border-slate-300 text-slate-700'
                            }`}
                          >
                            <input
                              type="radio" name="purpose" value={p.value} required
                              checked={formData.purpose === p.value} onChange={handleChange}
                              className="accent-navy"
                            />
                            {p.value}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                          お名前 <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text" id="name" name="name" required
                          value={formData.name} onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-navy/40 focus:border-transparent outline-none text-base"
                          placeholder="山田 太郎"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
                          電話番号 <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel" id="phone" name="phone" required
                          value={formData.phone} onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-navy/40 focus:border-transparent outline-none text-base"
                          placeholder="090-XXXX-XXXX"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                        メールアドレス <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email" id="email" name="email" required
                        value={formData.email} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-navy/40 focus:border-transparent outline-none text-base"
                        placeholder="yamada@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="category" className="block text-sm font-medium text-slate-700 mb-1">
                        ご相談内容のカテゴリ <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="category" name="category" required
                        value={formData.category} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-navy/40 focus:border-transparent outline-none bg-white text-base"
                      >
                        <option value="" disabled>選択してください</option>
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="source" className="block text-sm font-medium text-slate-700 mb-1">
                        当事務所を何で知りましたか（任意）
                      </label>
                      <select
                        id="source" name="source"
                        value={formData.source} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-navy/40 focus:border-transparent outline-none bg-white text-base"
                      >
                        <option value="">選択してください</option>
                        {SOURCES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
                        ご相談内容の詳細（任意）
                      </label>
                      <textarea
                        id="message" name="message" rows={4}
                        value={formData.message} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-navy/40 focus:border-transparent outline-none text-base resize-y"
                        placeholder="例：利益は出ているのに資金繰りが厳しく、原因がわからない"
                      />
                    </div>

                    {status === 'error' && (
                      <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg text-sm">
                        <AlertCircle className="w-4 h-4" />
                        <span>送信中にエラーが発生しました。時間をおいて再度お試しください。</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      data-ga-event="form_submit"
                      className="w-full flex justify-center items-center py-3.5 px-4 rounded-lg shadow-md text-base font-bold text-white bg-navy hover:bg-navy-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {status === 'loading' ? (
                        <><Loader2 className="w-5 h-5 mr-2 animate-spin" />送信中...</>
                      ) : (
                        <><Send className="w-5 h-5 mr-2" />送信する</>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
