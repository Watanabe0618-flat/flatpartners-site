import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import News from './components/News';
import Concerns from './components/Concerns';
import Story from './components/Story';
import MoneyFlow from './components/MoneyFlow';
import Services from './components/Services';
import Strengths from './components/Strengths';
import NoteArticles from './components/NoteArticles';
import Flow from './components/Flow';
import Pricing from './components/Pricing';
import Knowledge from './components/Knowledge';
import FinancialInstitutions from './components/FinancialInstitutions';
import InvestorDD from './components/InvestorDD';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import LineFloatingButton from './components/LineFloatingButton';
import LegalModal from './components/LegalModal';
import { ChevronUp } from 'lucide-react';

/** id の要素と、それを包む開閉欄（details）をすべて開く */
function openFoldsFor(id: string) {
  let el: Element | null = document.getElementById(id);
  while (el) {
    if (el instanceof HTMLDetailsElement) el.open = true;
    el = el.parentElement;
  }
}

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeModal, setActiveModal] = useState<'privacy' | 'disclaimer' | null>(null);
  const [presetCategory, setPresetCategory] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // noteなど外部から「#欄の名前」付きで来たときに、描画後にその欄まで移動する
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    openFoldsFor(id);
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 100);
    return () => window.clearTimeout(t);
  }, []);

  // ページ内リンクの行き先が畳まれていたら、移動の前に開く
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const href = (e.target as HTMLElement | null)?.closest('a')?.getAttribute('href');
      if (href?.startsWith('#') && href.length > 1) openFoldsFor(decodeURIComponent(href.slice(1)));
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  // GA4計測：data-ga-event 属性を持つ要素のクリックを dataLayer / gtag へ送信
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const el = target?.closest('[data-ga-event]');
      if (!el) return;
      const eventName = el.getAttribute('data-ga-event');
      if (!eventName) return;
      const label = el.getAttribute('data-ga-label') || undefined;
      const w = window as any;
      if (typeof w.gtag === 'function') {
        w.gtag('event', eventName, label ? { event_label: label } : undefined);
      } else if (Array.isArray(w.dataLayer)) {
        w.dataLayer.push({ event: eventName, ...(label ? { event_label: label } : {}) });
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleFinanceInquire = () => {
    setPresetCategory('金融機関連携');
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDashboardInquire = () => {
    setPresetCategory('管理会計・KPI・資金繰り');
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInvestorInquire = () => {
    setPresetCategory('M&A（買収・経営統合・売却）');
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const privacyContent = (
    <div className="space-y-4">
      <h4 className="font-bold text-lg mb-2">1. 個人情報の取得</h4>
      <p>当事務所は、適法かつ公正な手段によって、個人情報を取得いたします。</p>

      <h4 className="font-bold text-lg mb-2 mt-6">2. 個人情報の利用</h4>
      <p>当事務所は、個人情報を、取得の際に示した利用目的の範囲内で、業務の遂行上必要な限りにおいて利用します。</p>

      <h4 className="font-bold text-lg mb-2 mt-6">3. 個人情報の第三者提供</h4>
      <p>当事務所は、法令に定める場合を除き、個人情報を、事前に本人の同意を得ることなく、第三者に提供しません。</p>

      <h4 className="font-bold text-lg mb-2 mt-6">4. 個人情報の管理</h4>
      <p>当事務所は、個人情報の正確性を保ち、これを安全に管理致します。</p>
    </div>
  );

  const disclaimerContent = (
    <div className="space-y-4">
      <p>当ウェブサイトに掲載されている情報の正確性については万全を期しておりますが、当事務所は利用者が当ウェブサイトの情報を用いて行う一切の行為について、何ら責任を負うものではありません。</p>
      <p>当ウェブサイトの利用により発生した利用者の損害及び利用者が第三者に与えた損害については、当事務所は一切の責任を負わないものとします。</p>
      <p>当ウェブサイトからリンクされている他サイトの情報、サービス等について、当事務所は一切の責任を負いません。</p>
      <p>当ウェブサイトに掲載されている情報は、予告なしに変更または削除されることがありますので、あらかじめご了承ください。</p>
    </div>
  );

  return (
    // スマホ用固定CTAバーの高さ分の余白を最下部に設ける
    <div className="min-h-screen bg-white font-sans text-slate-900 pb-[64px] md:pb-0">
      <Header />

      <main>
        <Hero />
        <Concerns />
        <MoneyFlow />
        <Services onDashboardInquire={handleDashboardInquire} />
        <Strengths />
        <Story />
        <About />
        <NoteArticles />
        <News />
        <Knowledge />
        <Flow />
        <Pricing />
        <Contact presetCategory={presetCategory} />
        <section className="pb-16 md:pb-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200">
            <FinancialInstitutions onInquire={handleFinanceInquire} />
            <InvestorDD onInquire={handleInvestorInquire} />
          </div>
        </section>
      </main>

      <Footer
        onOpenPrivacy={() => setActiveModal('privacy')}
        onOpenDisclaimer={() => setActiveModal('disclaimer')}
      />

      <FloatingCTA />
      <LineFloatingButton />

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed right-6 p-3 bg-navy text-white rounded-full shadow-lg transition-all duration-300 hover:bg-navy-dark focus:outline-none z-40 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        } bottom-[88px] md:bottom-6`}
        aria-label="ページトップへ戻る"
      >
        <ChevronUp className="w-6 h-6" />
      </button>

      {/* Modals */}
      <LegalModal
        isOpen={activeModal === 'privacy'}
        onClose={() => setActiveModal(null)}
        title="プライバシーポリシー"
        content={privacyContent}
      />
      <LegalModal
        isOpen={activeModal === 'disclaimer'}
        onClose={() => setActiveModal(null)}
        title="免責事項"
        content={disclaimerContent}
      />
    </div>
  );
}

export default App;
