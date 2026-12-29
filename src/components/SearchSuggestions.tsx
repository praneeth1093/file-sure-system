
import { Sparkles, ArrowUpRight } from 'lucide-react';

interface SearchSuggestionsProps {
  onSelect: (value: string) => void;
}

function SearchSuggestions({ onSelect }: SearchSuggestionsProps) {
  const suggestions = [
    {
      label: 'Bluepeak Infra India Limited',
      type: 'Company Name',
    },
    {
      label: 'Quillon Agro India Limited',
      type: 'Company Name',
    },
    {
      label: 'Everline Foods Pvt Ltd',
      type: 'Previous Name',
    },
    {
      label: 'U63241UP2023PTC100000',
      type: 'Company CIN',
    },
  ];

  return (
    <div className="mt-5">
      <div className="mb-3 flex items-center gap-2">
        <Sparkles size={15} className="text-[#B39727]" />
        <p className="text-xs font-bold uppercase tracking-wider text-[#8B8267]">
          Try searching
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion.label}
            type="button"
            onClick={() => onSelect(suggestion.label)}
            className="group inline-flex items-center gap-2 rounded-xl border border-[#E6C84A]/25 bg-white/70 px-3 py-2.5 text-left shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#E6C84A]/70 hover:bg-[#FFF9DB] hover:shadow-md"
          >
            <span>
              <span className="block text-xs font-semibold text-[#665A32] transition-colors group-hover:text-[#292719]">
                {suggestion.label}
              </span>
              <span className="mt-1 block text-[10px] text-[#A19569]">
                {suggestion.type}
              </span>
            </span>

            <ArrowUpRight
              size={14}
              className="text-[#B39727] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchSuggestions;
