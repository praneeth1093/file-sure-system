
import { Search, X, Sparkles } from 'lucide-react';

interface SearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  resultCount: number;
}

function SearchBar({
  query,
  onQueryChange,
  resultCount,
}: SearchBarProps) {
  return (
    <div className="relative w-full">

      <div className="glass-panel rounded-2xl p-3 transition-all duration-300 focus-within:border-[#E6C84A] focus-within:shadow-[0_0_25px_rgba(230,200,74,0.25)] sm:p-4">

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

          {/* Search Icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#A68A1D]">
            <Search size={23} />
          </div>

          {/* Input */}
          <div className="min-w-0 flex-1">
            <label
              htmlFor="company-search"
              className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#A19569]"
            >
              Search company database
            </label>

            <input
              id="company-search"
              type="text"
              value={query}
              onChange={(event) =>
                onQueryChange(event.target.value)
              }
              placeholder="Enter company name, previous name or CIN..."
              autoComplete="off"
              className="w-full border-none bg-transparent text-sm font-medium text-[#292719] outline-none placeholder:text-[#B5AC91] sm:text-base"
            />
          </div>

          {/* Clear Button */}
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Clear search"
              className="flex h-10 w-10 shrink-0 items-center justify-center self-end rounded-xl bg-[#FFF3B0] text-[#8A7425] transition-all duration-300 hover:rotate-90 hover:bg-[#E6C84A] hover:text-[#292719] sm:self-auto"
            >
              <X size={19} />
            </button>
          )}

        </div>

        {/* Bottom Information */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6C84A]/20 pt-3">

          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-[#C6A62B]" />
            <span className="text-xs text-[#8B8267]">
              Smart search with typo tolerance
            </span>
          </div>

          <span className="rounded-full bg-[#FFF9DB] px-3 py-1 text-xs font-bold text-[#8A7425]">
            {resultCount.toLocaleString('en-IN')} results
          </span>

        </div>
      </div>

    </div>
  );
}

export default SearchBar;
