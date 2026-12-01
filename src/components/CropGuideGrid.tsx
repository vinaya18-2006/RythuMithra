import React, { useState } from 'react';
import { ArrowRight, Leaf } from 'lucide-react';
import type { CropCatalogItem, LanguageCode } from '../types/advisor';
import { CROP_IMAGE_PATHS, UI_COPY } from '../utils/i18n';

interface CropGuideGridProps {
  crops: CropCatalogItem[];
  language: LanguageCode;
  onSelectCropPrompt: (crop: CropCatalogItem) => void;
}

export const CropGuideGrid: React.FC<CropGuideGridProps> = ({
  crops,
  language,
  onSelectCropPrompt,
}) => {
  const t = UI_COPY[language];
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Show the 4 signature illustrated crops first
  const illustratedCrops = crops.filter((c) => Boolean(CROP_IMAGE_PATHS[c.id]));

  if (illustratedCrops.length === 0) return null;

  return (
    <section id="crops" className="scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#162419] tracking-tight">
            {t.cropsTitle}
          </h2>
          <p className="mt-1 text-sm sm:text-[15px] text-[#4B584B]">{t.cropsSubtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {illustratedCrops.map((crop) => {
          const imageUrl = CROP_IMAGE_PATHS[crop.id];
          const showFallback = !imageUrl || failedImages[crop.id];

          return (
            <article
              key={crop.id}
              className="group flex flex-col bg-white border border-[#E4E8DF] rounded-2xl overflow-hidden transition-colors hover:border-[#BFD2C3]"
            >
              <div className="aspect-[4/3] w-full bg-[#FAF8F2] overflow-hidden border-b border-[#ECEFE7]">
                {showFallback ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF5EF] to-[#FAF8F2] text-[#1D6B3E] p-4">
                    <Leaf className="w-10 h-10 mb-2" />
                    <span className="font-display text-base font-semibold text-[#162419]">
                      {crop.names[language]}
                    </span>
                  </div>
                ) : (
                  <img
                    src={imageUrl}
                    alt={`${crop.names.en} botanical illustration`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [crop.id]: true,
                      }))
                    }
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                )}
              </div>

              <div className="flex-1 flex flex-col justify-between p-5">
                <div>
                  <div className="text-xs text-[#566558]">
                    <span>{crop.season[language]}</span>
                    {language !== 'en' && (
                      <>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span>{crop.names.en}</span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#162419]">
                    {crop.names[language]}
                  </h3>
                  <p className="mt-2 text-sm text-[#4B584B] leading-relaxed">
                    {crop.quickTip[language]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCropPrompt(crop)}
                  className="mt-5 min-h-[44px] w-full px-4 py-2.5 rounded-xl bg-[#F3F6F1] hover:bg-[#1D6B3E] text-[#162419] hover:text-white text-sm font-semibold inline-flex items-center justify-between gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D6B3E]"
                >
                  <span className="truncate">{t.askAboutCropBtn}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
