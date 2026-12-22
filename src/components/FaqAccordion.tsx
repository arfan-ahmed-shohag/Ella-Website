import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import type { FaqItem } from '../data/content';

export type FaqEntry = Pick<FaqItem, 'id' | 'question' | 'answer' | 'isPendingPolicy'>;

interface FaqAccordionProps {
  items: FaqEntry[];
  defaultOpenFirst?: boolean;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({
  items,
  defaultOpenFirst = false,
}) => {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenFirst && items.length > 0 ? items[0].id : null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-border-default rounded-editorial border border-border-default bg-bg-card">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-btn-${item.id}`;

        return (
          <div key={item.id}>
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="group flex w-full items-center justify-between gap-4 rounded-editorial px-4 py-4 text-left transition-colors hover:bg-bg-soft-blue sm:gap-6 sm:px-6"
              >
                <span
                  className="font-editorial text-[22px] font-medium leading-snug text-brand-navy group-hover:text-brand-deep-blue sm:text-[25px]"
                >
                  {item.question}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    isOpen ? 'bg-bg-soft-green text-brand-green-text' : 'bg-bg-blue-tint text-brand-deep-blue'
                  }`}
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
                <div className="px-4 pb-5 text-[16.5px] leading-[1.7] text-body-text sm:px-6">
                  <p className="m-0">{item.answer}</p>
                  {item.isPendingPolicy && (
                    <p className="mt-2.5 text-[13px] italic text-body-text">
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
