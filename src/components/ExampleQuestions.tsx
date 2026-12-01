import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { LanguageCode } from '../types/advisor';
import { EXAMPLE_QUESTIONS, type ExampleQuestionItem, UI_COPY } from '../utils/i18n';

interface ExampleQuestionsProps {
  language: LanguageCode;
  isProcessing: boolean;
  onSelectExample: (example: ExampleQuestionItem) => void;
}

export const ExampleQuestions: React.FC<ExampleQuestionsProps> = ({
  language,
  isProcessing,
  onSelectExample,
}) => {
  const t = UI_COPY[language];
  const [filter, setFilter] = useState<'all' | LanguageCode>('all');

  const visibleExamples =
    filter === 'all'
      ? EXAMPLE_QUESTIONS
      : EXAMPLE_QUESTIONS.filter((item) => item.language === filter);

  return (
    <section id="examples" className="scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#162419] tracking-tight">
            {t.examplesTitle}
          </h2>
          <p className="mt-1 text-sm sm:text-[15px] text-[#4B584B]">{t.examplesSubtitle}</p>
        </div>

        <div
          role="group"
          aria-label="Filter example questions by language"
          className="inline-flex items-center gap-1 p-1 bg-[#F3F5EF] border border-[#E4E8DF] rounded-xl self-start md:self-auto"
        >
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'te', label: 'తెలుగు' },
              { id: 'en', label: 'English' },
              { id: 'hi', label: 'हिन्दी' },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#162419] shadow-sm'
                    : 'text-[#4B584B] hover:text-[#162419]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleExamples.map((item) => {
          const langName =
            item.language === 'te' ? 'Telugu' : item.language === 'hi' ? 'Hindi' : 'English';

          return (
            <button
              key={item.id}
              type="button"
              disabled={isProcessing}
              onClick={() => onSelectExample(item)}
              className="group text-left bg-white border border-[#E4E8DF] hover:border-[#1D6B3E] rounded-2xl p-5 flex flex-col justify-between transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D6B3E]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#566558]">
                  <span>
                    {item.cropLabel}
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    {langName}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#1D6B3E] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-2.5 text-[15px] font-semibold text-[#162419] leading-snug">
                  “{item.text}”
                </p>
                {item.helperTranslation && (
                  <p className="mt-1.5 text-xs text-[#566558] leading-relaxed">
                    {item.helperTranslation}
                  </p>
                )}
              </div>

              <span className="mt-4 pt-3 border-t border-[#F0F2EC] text-xs font-semibold text-[#1D6B3E] block">
                {t.examplesTryLabel}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
