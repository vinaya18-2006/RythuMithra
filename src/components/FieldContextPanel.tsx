import React, { useState } from 'react';
import { Sprout } from 'lucide-react';
import type { LanguageCode } from '../types/advisor';
import { HERO_FARMLAND_IMAGE, UI_COPY } from '../utils/i18n';

interface FieldContextPanelProps {
  language: LanguageCode;
  cropLabel: string | null;
  symptomLabel: string | null;
  durationText: string | null;
}

export const FieldContextPanel: React.FC<FieldContextPanelProps> = ({
  language,
  cropLabel,
  symptomLabel,
  durationText,
}) => {
  const t = UI_COPY[language];
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <aside className="relative rounded-2xl overflow-hidden border border-[#DCE3D7] min-h-[340px] lg:h-full flex flex-col justify-end bg-[#1D3B26]">
      {!imgFailed ? (
        <img
          src={HERO_FARMLAND_IMAGE}
          alt="Lush green Indian farmland rows at morning golden hour"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#1C4D2E] via-[#275F3B] to-[#132E1C] flex items-center justify-center">
          <Sprout className="w-16 h-16 text-white/25" />
        </div>
      )}

      {/* Measured contrast scrim for 4.5:1+ legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0D1A11]/92 via-[#0D1A11]/45 to-transparent"
      />

      {/* Active Field Notes overlay */}
      <div className="relative z-10 p-6 sm:p-7 text-white">
        <p className="text-xs font-medium text-[#D6E7D9] tracking-wide">{t.contextCardTitle}</p>

        <dl className="mt-4 divide-y divide-white/15">
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-xs text-white/75 shrink-0">{t.contextCrop}</dt>
            <dd className="text-sm sm:text-[15px] font-semibold text-white text-right truncate">
              {cropLabel || t.contextWaiting}
            </dd>
          </div>
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-xs text-white/75 shrink-0">{t.contextSymptom}</dt>
            <dd className="text-sm sm:text-[15px] font-semibold text-white text-right truncate">
              {symptomLabel || t.contextWaiting}
            </dd>
          </div>
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-xs text-white/75 shrink-0">{t.contextDuration}</dt>
            <dd className="text-sm sm:text-[15px] font-semibold text-white text-right truncate">
              {durationText || t.contextWaiting}
            </dd>
          </div>
        </dl>

        <p className="mt-4 pt-3 border-t border-white/15 text-xs text-white/80 leading-relaxed">
          {language === 'te'
            ? 'కిసాన్ కాల్ సెంటర్ ఉచిత హెల్ప్‌లైన్ · 1800-180-1551'
            : language === 'hi'
              ? 'किसान कॉल सेंटर निशुल्क हेल्पलाइन · 1800-180-1551'
              : 'Kisan Call Centre Toll-Free Helpline · 1800-180-1551'}
        </p>
      </div>
    </aside>
  );
};
