import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import type { FaqItem } from '../data/content';

interface FaqAccordionProps {
  items: FaqItem[];
  theme?: 'light' | 'dark';
  defaultOpenFirst?: boolean;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({
  items,
  theme = 'light',
  defaultOpenFirst = false,
}) => {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenFirst && items.length > 0 ? items[0].id : null
  );

  const isDark = theme === 'dark';
  const borderClass = isDark ? 'border-ivory/18' : 'border-hairline';
  const questionColor = isDark ? 'text-ivory' : 'text-petrol';
  const answerColor = isDark ? 'text-ivory/80' : 'text-muted';
  const iconColor = isDark ? 'text-gold' : 'text-petrol';

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={`border-t ${borderClass}`}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-btn-${item.id}`;

        return (
          <div key={item.id} className={`border-b ${borderClass}`}>
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left transition-opacity duration-200 hover:opacity-80 sm:py-6"
              >
                <span
                  className={`font-editorial text-[22px] font-normal leading-snug sm:text-[25px] ${questionColor}`}
                >
                  {item.question}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center ${iconColor}`}
                  aria-hidden="true"
                >
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              data-open={isOpen}
              className="accordion-panel"
            >
              <div className="accordion-inner">
                <div className={`pb-6 pr-6 text-[16.5px] leading-[1.7] ${answerColor}`}>
                  <p className="m-0">{item.answer}</p>
                  {item.isPendingPolicy && (
                    <p
                      className={`mt-2.5 text-[13px] italic ${
                        isDark ? 'text-ivory/60' : 'text-muted/85'
                      }`}
                    >
                      Provisional policy statement — exact details confirmed directly by the
                      practice.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
