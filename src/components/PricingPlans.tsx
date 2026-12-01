import React, { useState } from 'react';
import {
  Sparkles,
  Check,
  BookOpen,
  Paintbrush,
  FileText,
  Truck,
  ExternalLink,
  Printer
} from 'lucide-react';

export default function PricingPlans() {
  const [billingPeriod, setBillingPeriod] = useState<'payg' | 'yearly'>('payg');

  const payAsYouGoPlans = [
    {
      id: 'payg-starter',
      name: 'Coloring Starter Pack',
      price: '$5',
      badge: 'Start as low as $5',
      description: 'Try out bibyColoring or craft 3 personalized bold-line coloring books today.',
      features: [
        '3 Complete 32-Page Coloring Books (8.5" x 11")',
        'Up to 20 Bold-Line AI Coloring Pages (Zero Gray Shading)',
        'Personalized Dedication & Super Colorist Award Certificate',
        'Single-Sided Marker Bleed-Guard Pages Included',
        'Amazon KDP & Home-Print Ready PDF Export',
        'Instant PNG Copy & Single-Sheet Download'
      ],
      ctaText: 'Get Starter Pack ($5)',
      gumroadUrl: 'https://csaonlineshop.gumroad.com/l/axngqv?wanted=true',
      popular: false
    },
    {
      id: 'payg-family',
      name: 'Family Creative Bundle',
      price: '$12',
      badge: 'Best Value for Parents',
      description: 'Build a full shelf of screen-free coloring books across all 100+ worlds and professions.',
      features: [
        '10 Complete 32-Page Bold-Line Coloring Books',
        'Up to 80 AI Coloring Pages with Pure Black/White Purifier',
        'All 3 Age Tiers: Ages 3–5, Ages 4–8 & Ages 9–12',
        'All 10 Worlds: Professions, Kitchen, Animals, Vehicles & More',
        'Standalone Single-Page Coloring Canvas + Prompt Exporter',
        'Personal & Family Gift Rights'
      ],
      ctaText: 'Get Family Bundle ($12)',
      gumroadUrl: 'https://csaonlineshop.gumroad.com/l/nrnpql?wanted=true',
      popular: true
    },
    {
      id: 'payg-print',
      name: 'Printed Physical Coloring Book',
      price: '$24.99',
      badge: 'Printed & Shipped to Door',
      description: 'We format, bind on thick bleed-resistant paper, and ship your custom coloring book to your door.',
      features: [
        '1 Physical 32-Page Large 8.5" x 11" Coloring Book',
        'Thick White Bleed-Resistant Paper + Glossy Color Cover',
        'Single-Sided Pages with Dedicated Marker Bleed-Guard Backs',
        'Personalized Dedication with Your Child’s Name',
        'Includes Instant Digital 32-Page Printable PDF',
        'Worldwide Doorstep Shipping & Order Tracking'
      ],
      ctaText: 'Order Printed Book ($24.99)',
      gumroadUrl: 'https://csaonlineshop.gumroad.com/l/igrnfw?wanted=true',
      popular: false,
      isPhysicalPrint: true
    }
  ];

  const yearlyPlans = [
    {
      id: 'yearly-artist',
      name: 'Little Artist Pass',
      price: '$29',
      period: '/year ($2.41/mo)',
      badge: 'Yearly Savings',
      description: 'Rainy-day, weekend, and classroom coloring fun all year round.',
      features: [
        'Unlimited 32-Page Coloring Book Blueprints & Outlines',
        '60 Bold-Line AI Coloring Pages per year',
        'Fast Outline & Prompt Mode (Preserves AI tokens)',
        'Personalized Dedications, Directions & Award Certificates',
        'Unlimited Home-Print & Tablet PDF Exports'
      ],
      ctaText: 'Choose Little Artist ($29/yr)',
      gumroadUrl: 'https://csaonlineshop.gumroad.com/l/jhzrwj?wanted=true&variant=Little%20Artist%20(%2429%2Fyr)',
      popular: false
    },
    {
      id: 'yearly-studio',
      name: 'Family Coloring Studio',
      price: '$69',
      period: '/year ($5.75/mo)',
      badge: 'Most Popular for Families & Teachers',
      description: 'The complete coloring book studio for creative families, homeschoolers, and educators.',
      features: [
        'Unlimited 32-Page Amazon KDP Ready Coloring Books',
        '350 Bold-Line AI Coloring Pages per year',
        'All 3 Stroke Complexity Modes (Chunky, Pixie Bold, Crisp Ink)',
        'Standalone Single-Page Canvas & Instant PNG Copy',
        '15% Discount on all Physical Printed Coloring Book Orders'
      ],
      ctaText: 'Get Family Studio ($69/yr)',
      gumroadUrl: 'https://csaonlineshop.gumroad.com/l/jhzrwj?wanted=true&variant=Family%20Studio%20(%2469%2Fyr%20-%20350%20AI%20Pages)',
      popular: true
    },
    {
      id: 'yearly-publisher',
      name: 'Master Creator & KDP Publisher',
      price: '$119',
      period: '/year ($9.91/mo)',
      badge: 'Commercial Rights + Free Print',
      description: 'For power creators and authors publishing children’s coloring books on Amazon KDP or Etsy.',
      features: [
        'Unlimited Books + 1,000 Bold-Line AI Coloring Pages/year',
        'Priority Line-Art Pipeline + Pure B&W Threshold Mastering',
        '1 FREE Physical Printed Coloring Book shipped per year',
        'Full Commercial Publishing License (Sell on Amazon KDP & Etsy)',
        'Direct Raw High-Res PNG & Prompt Asset Exports'
      ],
      ctaText: 'Get Master Creator ($119/yr)',
      gumroadUrl: 'https://csaonlineshop.gumroad.com/l/jhzrwj?wanted=true&variant=Master%20Creator%20%26%20KDP%20Publisher%20(%24119%2Fyr%20-%201%2C000%20Pages%20%2B%201%20Free%20Printed%20Book)',
      popular: false
    }
  ];

  const activePlans = billingPeriod === 'payg' ? payAsYouGoPlans : yearlyPlans;

  return (
    <section id="pricing" className="py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-sky-100 text-sky-900 text-xs font-extrabold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-sky-600" />
          Flexible Pricing for Parents, Teachers & Creators
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-fredoka tracking-tight mb-4">
          Start as Low as $5, Pay As You Go, or Go Yearly
        </h2>
        <p className="text-slate-600 text-base sm:text-lg">
          Print unlimited copies at home tonight, upload directly to Amazon KDP, or order a thick-paper physical coloring book delivered straight to your doorstep.
        </p>

        {/* Billing Toggle */}
        <div className="inline-flex items-center p-1.5 mt-8 bg-sky-100/70 rounded-2xl border border-sky-200">
          <button
            onClick={() => setBillingPeriod('payg')}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer ${
              billingPeriod === 'payg'
                ? 'bg-sky-500 text-white shadow-md'
                : 'text-slate-800 hover:text-sky-700'
            }`}
          >
            Pay As You Go (Starts $5)
          </button>
          <button
            onClick={() => setBillingPeriod('yearly')}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer ${
              billingPeriod === 'yearly'
                ? 'bg-sky-500 text-white shadow-md'
                : 'text-slate-800 hover:text-sky-700'
            }`}
          >
            Yearly Passes (3 Tiers)
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
        {activePlans.map((plan) => (
          <div
            key={plan.id}
            className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
              plan.popular
                ? 'bg-gradient-to-b from-sky-50 to-indigo-50/50 border-2 border-sky-400 shadow-xl scale-[1.02]'
                : (plan as any).isPhysicalPrint
                ? 'bg-slate-900 text-white border-2 border-slate-800 shadow-xl'
                : 'bg-white border border-slate-200 shadow-sm hover:shadow-md'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-xs font-black uppercase tracking-wider shadow-md">
                ⭐ Most Popular Choice
              </div>
            )}

            <div>
              <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 ${(plan as any).isPhysicalPrint ? 'bg-sky-400/20 text-sky-300' : 'bg-sky-100 text-sky-900'}`}>
                {plan.badge}
              </div>

              <h3 className={`text-2xl font-black font-fredoka mb-2 ${(plan as any).isPhysicalPrint ? 'text-white' : 'text-slate-900'}`}>
                {plan.name}
              </h3>

              <p className={`text-xs sm:text-sm mb-6 ${(plan as any).isPhysicalPrint ? 'text-slate-300' : 'text-slate-600'}`}>
                {plan.description}
              </p>

              <div className="mb-6 flex items-baseline gap-1">
                <span className={`text-4xl sm:text-5xl font-black ${(plan as any).isPhysicalPrint ? 'text-white' : 'text-slate-900'}`}>
                  {plan.price}
                </span>
                {(plan as any).period && (
                  <span className={`text-xs font-semibold ${(plan as any).isPhysicalPrint ? 'text-slate-400' : 'text-slate-500'}`}>
                    {(plan as any).period}
                  </span>
                )}
              </div>

              <ul className="space-y-3 mb-8 text-sm">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className={`w-4 h-4 shrink-0 mt-0.5 ${(plan as any).isPhysicalPrint ? 'text-sky-400' : 'text-sky-600'}`} />
                    <span className={(plan as any).isPhysicalPrint ? 'text-slate-200' : 'text-slate-700 font-medium'}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <a
                href={plan.gumroadUrl}
                target="_blank"
                rel="noreferrer"
                className={`gumroad-button w-full py-4 px-6 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer ${
                  plan.popular
                    ? 'bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white shadow-sky-500/30'
                    : (plan as any).isPhysicalPrint
                    ? 'bg-sky-400 hover:bg-sky-300 text-slate-950 font-black'
                    : 'bg-slate-900 hover:bg-black text-white'
                }`}
              >
                {(plan as any).isPhysicalPrint ? <Printer className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                <span>{plan.ctaText}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
              <p className={`text-[11px] text-center mt-2.5 ${(plan as any).isPhysicalPrint ? 'text-slate-400' : 'text-slate-500'}`}>
                Instant digital unlock • Secure Checkout
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 3 Ways to Create in bibyColoring */}
      <div className="bg-gradient-to-br from-sky-50/70 via-white to-indigo-50/40 rounded-3xl p-8 sm:p-10 border border-sky-100 shadow-sm mb-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h3 className="text-2xl sm:text-3xl font-extrabold font-fredoka text-slate-900 mb-2">
            3 Ways to Create in bibyColoring
          </h3>
          <p className="text-sm text-slate-600">
            Generate complete 32-page KDP books, paint standalone coloring sheets, or plan chapters & prompts without spending image tokens.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold font-fredoka text-slate-900 mb-2">
              1. Complete 32-Page KDP Coloring Book
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              Standard 8.5" × 11" portrait layout with Front Cover, Dedication, Directions, Table of Contents, Color Test Swatches, 12 single-sided bold drawings with Marker Bleed-Guards, Award Certificate & End Notes.
            </p>
            <div className="text-xs font-bold text-sky-800 bg-sky-50 px-2.5 py-1 rounded-lg inline-block">
              Best for: Keepsakes, Gifts & Amazon KDP
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4">
              <Paintbrush className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold font-fredoka text-slate-900 mb-2">
              2. Single-Page Coloring Canvas
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              Type any idea or pick objects like Doctor + Stethoscope or Mum in Kitchen + Cupcakes to paint crisp pure black-and-white sheets. Copy Image or Download PNG in one click.
            </p>
            <div className="text-xs font-bold text-indigo-800 bg-indigo-50 px-2.5 py-1 rounded-lg inline-block">
              Best for: Instant Home Printing & Classrooms
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold font-fredoka text-slate-900 mb-2">
              3. Prompt & Chapter Blueprint Mode
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              Architect 12 themed chapters, titles, captions, and bold-line prompts without spending image tokens. Export your structured prompt blueprint PDF anytime.
            </p>
            <div className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg inline-block">
              Best for: Preserving Tokens & Bulk Planning
            </div>
          </div>
        </div>
      </div>

      {/* White-Label Doorstep Physical Print Comparison Table */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full">
              Doorstep Print Fulfillment
            </span>
            <h3 className="text-2xl font-black font-fredoka text-slate-900 mt-2">
              Printed Physical Coloring Books: Specs & Pricing
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
            <Truck className="w-4 h-4 text-sky-600" /> Shipped Direct to Parents Worldwide
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 text-xs uppercase font-extrabold">
                <th className="py-3 px-4">Edition</th>
                <th className="py-3 px-4">Size & Paper Specs</th>
                <th className="py-3 px-4">Binding & Cover</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Why Kids Love It</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              <tr>
                <td className="py-4 px-4 font-bold text-slate-900">Large-Format Paperback Coloring Book</td>
                <td className="py-4 px-4 text-slate-600">8.5" × 11" Portrait • 32 Pages • Thick White Paper</td>
                <td className="py-4 px-4 text-slate-600">Glossy Full-Color Softcover</td>
                <td className="py-4 px-4 font-black text-sky-600 text-base">$24.99</td>
                <td className="py-4 px-4 text-emerald-600 font-bold">🖍️ Lays Flat & Marker Bleed-Guard</td>
              </tr>
              <tr>
                <td className="py-4 px-4 font-bold text-slate-900">Keepsake Hardcover Coloring Edition</td>
                <td className="py-4 px-4 text-slate-600">8.5" × 11" Portrait • 32 Pages • Heavyweight Interior</td>
                <td className="py-4 px-4 text-slate-600">Durable Hardcover Casewrap</td>
                <td className="py-4 px-4 font-black text-indigo-600 text-base">$34.99</td>
                <td className="py-4 px-4 text-indigo-600 font-bold">👑 Gift-Ready Forever Keepsake</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
