import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cookie, RefreshCcw, X, Check } from 'lucide-react';

type PolicyTab = 'privacy' | 'refund' | 'cookies' | null;

export default function LegalFooterModals() {
  const [activeModal, setActiveModal] = useState<PolicyTab>(null);
  const [cookieChoice, setCookieChoice] = useState<string | null>(null);
  const [bannerVisible, setBannerVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('bibycoloring_gdpr_consent');
      if (!saved) {
        setBannerVisible(true);
      } else {
        setCookieChoice(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleConsent = (choice: 'essential' | 'accepted') => {
    try {
      localStorage.setItem('bibycoloring_gdpr_consent', choice);
    } catch {
      // ignore
    }
    setCookieChoice(choice);
    setBannerVisible(false);
  };

  return (
    <>
      {/* Footer Legal Links Row */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-[11px] font-bold text-slate-600">
        <button
          type="button"
          onClick={() => setActiveModal('privacy')}
          className="hover:text-slate-950 hover:underline cursor-pointer"
        >
          Privacy Policy (EU GDPR)
        </button>
        <span>•</span>
        <button
          type="button"
          onClick={() => setActiveModal('refund')}
          className="hover:text-slate-950 hover:underline cursor-pointer"
        >
          Refund Policy
        </button>
        <span>•</span>
        <button
          type="button"
          onClick={() => setActiveModal('cookies')}
          className="hover:text-slate-950 hover:underline cursor-pointer"
        >
          Cookies & GDPR
        </button>
      </div>

      {/* Minimal EU GDPR Cookie Notice Banner */}
      {bannerVisible && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:max-w-md z-40 bg-white border border-sky-200 rounded-2xl p-4 shadow-2xl text-left">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
              <Cookie className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="text-xs font-extrabold text-slate-900 mb-1">
                Privacy-First Cookies (EU GDPR)
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed mb-3">
                We use only essential browser storage to keep your coloring studio session working smoothly. Zero advertising or intrusive tracking cookies.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleConsent('accepted')}
                  className="px-3.5 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-[11px] font-extrabold cursor-pointer"
                >
                  Accept Essential
                </button>
                <button
                  type="button"
                  onClick={() => handleConsent('essential')}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold cursor-pointer"
                >
                  Essential Only
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal('cookies')}
                  className="text-[11px] font-bold text-sky-700 underline ml-auto cursor-pointer"
                >
                  Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Legal Policy Pop-Up Modal */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-sky-100 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {activeModal === 'privacy' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-slate-900">
                  <ShieldCheck className="w-6 h-6 text-sky-600" />
                  <h3 className="text-xl font-black font-fredoka">Privacy Policy (EU GDPR)</h3>
                </div>
                <p className="text-xs text-slate-500 font-semibold">
                  Effective {new Date().getFullYear()} • bibyColoring (bibycoloring.csaonlineshop.com)
                </p>
                <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <p>
                    <strong>1. Minimal Data Collection:</strong> We respect your family’s privacy. We only process the details you actively enter to personalize your coloring book (such as a child’s first name, creator credit, and email address for pass verification). If you order a physical printed coloring book, your shipping address is used strictly to fulfill and deliver your order.
                  </p>
                  <p>
                    <strong>2. Secure Payments:</strong> All purchases and license receipts are securely processed via Gumroad. We never see, handle, or store your credit card or banking details.
                  </p>
                  <p>
                    <strong>3. Zero Data Selling:</strong> We never sell, rent, or trade personal data to advertisers or data brokers.
                  </p>
                  <p>
                    <strong>4. Your EU GDPR Rights:</strong> Under GDPR (EU Regulation 2016/679), you have the right to access, correct, export, or request permanent deletion of your data at any time by contacting us through our official storefront support.
                  </p>
                </div>
              </div>
            )}

            {activeModal === 'refund' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-slate-900">
                  <RefreshCcw className="w-6 h-6 text-emerald-600" />
                  <h3 className="text-xl font-black font-fredoka">Refund & Print Guarantee</h3>
                </div>
                <p className="text-xs text-slate-500 font-semibold">
                  Clear & Fair Policy for Digital & Printed Coloring Books
                </p>
                <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <p>
                    <strong>1. Digital / Downloadable Coloring PDFs & Studio Passes:</strong> Because digital coloring book PDFs, PNG sheets, and studio passes are delivered and unlocked immediately upon checkout, digital orders are generally non-refundable once accessed or downloaded. However, if you experience a technical issue or accidental duplicate charge, contact us within 7 days and we will gladly resolve it.
                  </p>
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                    <p className="font-extrabold text-sm mb-1">
                      2. Physical Printed Coloring Books — 100% Damage-Free Guarantee:
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed">
                      Every printed paperback and hardcover coloring book is custom-printed to order and shipped directly to your address. If your printed book arrives <strong>damaged, misprinted, or not in good condition</strong>, simply share clear photo evidence within 14 days of delivery and you will receive a <strong>full refund or free replacement — no questions asked!</strong>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeModal === 'cookies' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-slate-900">
                  <Cookie className="w-6 h-6 text-sky-600" />
                  <h3 className="text-xl font-black font-fredoka">Cookies & EU GDPR Notice</h3>
                </div>
                <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <p>
                    In compliance with the EU ePrivacy Directive and GDPR, we keep cookie usage strictly minimal:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li><strong>Strictly Essential Storage:</strong> Used solely to keep your active coloring studio session and membership sign-in working smoothly.</li>
                    <li><strong>No Advertising or Cross-Site Trackers:</strong> We do not drop third-party ad-network cookies or track children across the web.</li>
                  </ul>
                  <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-emerald-600" />
                      Status: {cookieChoice === 'accepted' ? 'Essential Accepted' : 'Essential Only'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        handleConsent('essential');
                        setActiveModal(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-extrabold cursor-pointer"
                    >
                      Save Preference
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-slate-100 text-right">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
