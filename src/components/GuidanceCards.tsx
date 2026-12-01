import React from 'react';
import { PhoneCall, ShieldAlert, Sprout, Eye, ClipboardCheck, HelpCircle } from 'lucide-react';
import type { GuidanceReport, LanguageCode } from '../types/advisor';
import { UI_COPY } from '../utils/i18n';

interface GuidanceCardsProps {
  guidance: GuidanceReport;
  language: LanguageCode;
}

export const GuidanceCards: React.FC<GuidanceCardsProps> = ({ guidance, language }) => {
  const t = UI_COPY[language];

  return (
    <section aria-label={t.guidanceSectionTitle} className="mt-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#E4E8DF]">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#162419] tracking-tight">
            {t.guidanceSectionTitle}
          </h2>
          <p className="mt-1 text-sm text-[#4B584B]">
            <span>{guidance.cropLabel}</span>
            <span aria-hidden="true" className="mx-2 text-[#9AA89B]">
              ·
            </span>
            <span>{guidance.symptomLabel}</span>
            <span aria-hidden="true" className="mx-2 text-[#9AA89B]">
              ·
            </span>
            <span>{guidance.durationSummary}</span>
          </p>
        </div>
        <span className="text-xs font-medium text-[#3F5A45] whitespace-nowrap">
          {t.guidanceSubtitle}
        </span>
      </div>

      {/* Summary Lead */}
      <p className="mt-5 text-[15px] sm:text-base text-[#1E3122] leading-relaxed max-w-4xl">
        {guidance.summary}
      </p>

      {/* 4 Structured Single-Elevation Cards */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Card 1: Possible Causes */}
        <article className="bg-white border border-[#E4E8DF] rounded-2xl p-6">
          <div className="flex items-center gap-2.5 mb-3.5">
            <HelpCircle className="w-5 h-5 text-[#1D6B3E] shrink-0" />
            <h3 className="font-display text-lg font-semibold text-[#162419]">{t.causesTitle}</h3>
          </div>
          <ul className="space-y-3 text-[15px] text-[#334335] leading-relaxed">
            {guidance.possibleCauses.map((item, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-medium text-[#5A6B5D] tabular-nums mt-1 shrink-0">
                  0{index + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        {/* Card 2: Safe Immediate Checks & Care */}
        <article className="bg-white border border-[#E4E8DF] rounded-2xl p-6">
          <div className="flex items-center gap-2.5 mb-3.5">
            <Sprout className="w-5 h-5 text-[#1D6B3E] shrink-0" />
            <h3 className="font-display text-lg font-semibold text-[#162419]">{t.stepsTitle}</h3>
          </div>
          <ul className="space-y-3 text-[15px] text-[#334335] leading-relaxed">
            {guidance.safeImmediateSteps.map((step, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-medium text-[#1D6B3E] tabular-nums mt-1 shrink-0">
                  0{index + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </article>

        {/* Card 3: What to Observe */}
        <article className="bg-white border border-[#E4E8DF] rounded-2xl p-6">
          <div className="flex items-center gap-2.5 mb-3.5">
            <Eye className="w-5 h-5 text-[#1D6B3E] shrink-0" />
            <h3 className="font-display text-lg font-semibold text-[#162419]">{t.observeTitle}</h3>
          </div>
          <ul className="space-y-3 text-[15px] text-[#334335] leading-relaxed">
            {guidance.whatToObserve.map((point, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-medium text-[#5A6B5D] tabular-nums mt-1 shrink-0">
                  0{index + 1}.
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>

        {/* Card 4: When to Seek Verified Expert Help */}
        <article className="bg-[#F6F9F5] border border-[#D4E2D6] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-3.5">
              <ClipboardCheck className="w-5 h-5 text-[#15522F] shrink-0" />
              <h3 className="font-display text-lg font-semibold text-[#162419]">{t.expertTitle}</h3>
            </div>
            <ul className="space-y-3 text-[15px] text-[#28392B] leading-relaxed">
              {guidance.whenToSeekExpert.map((item, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-medium text-[#15522F] tabular-nums mt-1 shrink-0">
                    0{index + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 pt-4 border-t border-[#DCE7DE] flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#3F5A45]">{t.helplineLabel}</span>
            <a
              href={`tel:${guidance.helplineNumber.replace(/[^0-9]/g, '')}`}
              className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#1D6B3E] hover:bg-[#15522F] text-white font-mono text-sm font-medium tabular-nums transition-colors whitespace-nowrap shrink-0"
            >
              <PhoneCall className="w-4 h-4" />
              {guidance.helplineNumber}
            </a>
          </div>
        </article>
      </div>

      {/* Preliminary Guidance vs Verified Expert Advice & Chemical Safety Notice */}
      <div className="mt-5 rounded-2xl bg-[#FEF9EE] border border-[#EEDBB3] p-5 flex items-start gap-3.5">
        <ShieldAlert className="w-5 h-5 text-[#9A5B06] shrink-0 mt-0.5" />
        <div className="space-y-1.5 text-sm text-[#5C3A06] leading-relaxed">
          <p className="font-semibold">{guidance.expertDisclaimer}</p>
          <p className="text-[#724C12]">{guidance.chemicalSafetyNote}</p>
        </div>
      </div>
    </section>
  );
};
