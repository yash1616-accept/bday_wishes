import React from 'react';
import { Languages } from 'lucide-react';
import { LANGUAGES } from '../data/translations';

export default function LanguageSwitcher({ lang, onChange }) {
  return (
    <div
      role="group"
      aria-label="Select language"
      className="inline-flex items-center gap-0.5 rounded-full border border-[#F4C430]/45 bg-[#FFF8E7]/95 p-1 shadow-md backdrop-blur-xs"
    >
      <span
        className="hidden items-center pr-1 pl-2 text-[#8B5A2B] sm:inline-flex"
        aria-hidden="true"
      >
        <Languages className="h-3.5 w-3.5" />
      </span>
      {LANGUAGES.map((item) => {
        const active = lang === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => onChange(item.code)}
            aria-pressed={active}
            className={`min-h-[44px] cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold transition sm:px-3.5 sm:text-[13px] ${
              active
                ? 'bg-[#1E5631] text-[#F4C430] shadow-xs'
                : 'text-[#5C4B3B] hover:bg-[#F4E6C4]/70'
            }`}
          >
            {item.native}
          </button>
        );
      })}
    </div>
  );
}
