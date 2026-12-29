
import {
  SearchX,
  RotateCcw,
  Lightbulb,
  Search,
} from 'lucide-react';

interface EmptyStateProps {
  query: string;
  onClear: () => void;
}

function EmptyState({ query, onClear }: EmptyStateProps) {
  return (
    <div className="glass-panel mx-auto flex max-w-3xl flex-col items-center rounded-[28px] px-6 py-14 text-center sm:px-12">

      {/* Illustration */}
      <div className="relative mb-7">
        <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-[#FFF3B0] text-[#A68A1D] shadow-lg shadow-yellow-200/40">
          <SearchX size={43} strokeWidth={1.6} />
        </div>

        <div className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6C84A]/30 bg-white text-[#B39727] shadow-md">
          <Search size={18} />
        </div>
      </div>

      {/* Message */}
      <span className="rounded-full border border-[#E6C84A]/30 bg-[#FFF9DB] px-4 py-1.5 text-[10px] font-bold uppercase tracking-[2px] text-[#927A25]">
        No matching records
      </span>

      <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-[#292719] sm:text-3xl">
        No companies found
      </h2>

      <p className="mt-3 max-w-md text-sm leading-7 text-[#77715D]">
        {query
          ? `We couldn't find any companies matching "${query}". Try a different company name, previous name, or CIN.`
          : 'No companies match your selected filters. Try changing your state or company status filters.'}
      </p>

      {/* Suggestions */}
      <div className="mt-7 w-full max-w-md rounded-2xl border border-[#E6C84A]/25 bg-white/65 p-5 text-left">
        <div className="mb-4 flex items-center gap-2">
          <Lightbulb size={18} className="text-[#B39727]" />
          <h3 className="text-sm font-bold text-[#665A32]">
            Try these tips
          </h3>
        </div>

        <ul className="space-y-3">
          {[
            'Check the spelling of the company name.',
            'Try searching with only part of the name.',
            'Use the company identification number (CIN).',
            'Check whether any filters are limiting results.',
          ].map((tip) => (
            <li key={tip} className="flex items-start gap-3 text-xs leading-5 text-[#77715D]">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B632]" />
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* Reset Button */}
      <button
        type="button"
        onClick={onClear}
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#E6C84A] px-6 py-3.5 text-sm font-bold text-[#292719] shadow-md shadow-yellow-200/50 transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C] hover:shadow-lg"
      >
        <RotateCcw size={17} />
        Clear Search and Filters
      </button>

    </div>
  );
}

export default EmptyState;
