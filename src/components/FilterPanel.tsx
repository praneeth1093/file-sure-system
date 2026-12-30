
import {
  MapPin,
  Activity,
  RotateCcw,
  SlidersHorizontal,
  CalendarDays,
} from 'lucide-react';

interface FilterPanelProps {
  states: string[];
  statuses: string[];
  years: string[];
  selectedStates: string[];
  selectedStatuses: string[];
  selectedYear: string;
  onStateChange: (value: string[]) => void;
  onStatusChange: (value: string[]) => void;
  onYearChange: (value: string) => void;
}

function FilterPanel({
  states,
  statuses,
  years,
  selectedStates,
  selectedStatuses,
  selectedYear,
  onStateChange,
  onStatusChange,
  onYearChange,
}: FilterPanelProps) {
  const hasFilters =
    selectedStates.length > 0 ||
    selectedStatuses.length > 0 ||
    selectedYear !== 'All';

  const toggleValue = (
    current: string[],
    value: string,
    callback: (value: string[]) => void
  ) => {
    callback(
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  };

  const clearFilters = () => {
    onStateChange([]);
    onStatusChange([]);
    onYearChange('All');
  };

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#A68A1D]">
            <SlidersHorizontal size={20} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#292719]">
              Advanced Filters
            </h3>
            <p className="mt-1 text-xs text-[#8B8267]">
              Refine companies by location, status and incorporation year
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={clearFilters}
          disabled={!hasFilters}
          className="inline-flex items-center gap-2 rounded-xl border border-[#E6C84A]/30 bg-white/70 px-3 py-2 text-xs font-bold text-[#8A7425] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF3B0] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
        >
          <RotateCcw size={14} />
          Clear filters
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* State Filter */}
        <div>
          <label className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B8267]">
            <MapPin size={15} className="text-[#B39727]" />
            State / Location
          </label>

          <div className="max-h-48 space-y-2 overflow-y-auto rounded-xl border border-[#E6C84A]/30 bg-white/70 p-3">
            {states.map((state) => (
              <label
                key={state}
                className="flex cursor-pointer items-center gap-2 rounded-lg p-1.5 text-sm text-[#514B38] transition-colors hover:bg-[#FFF9DB]"
              >
                <input
                  type="checkbox"
                  checked={selectedStates.includes(state)}
                  onChange={() =>
                    toggleValue(selectedStates, state, onStateChange)
                  }
                  className="h-4 w-4 accent-[#C6A52B]"
                />
                {state}
              </label>
            ))}

            {states.length === 0 && (
              <p className="text-xs text-[#8B8267]">No states available.</p>
            )}
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <label className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B8267]">
            <Activity size={15} className="text-[#B39727]" />
            Company Status
          </label>

          <div className="space-y-2 rounded-xl border border-[#E6C84A]/30 bg-white/70 p-3">
            {statuses.map((status) => (
              <label
                key={status}
                className="flex cursor-pointer items-center gap-2 rounded-lg p-1.5 text-sm text-[#514B38] transition-colors hover:bg-[#FFF9DB]"
              >
                <input
                  type="checkbox"
                  checked={selectedStatuses.includes(status)}
                  onChange={() =>
                    toggleValue(selectedStatuses, status, onStatusChange)
                  }
                  className="h-4 w-4 accent-[#C6A52B]"
                />
                {status}
              </label>
            ))}

            {statuses.length === 0 && (
              <p className="text-xs text-[#8B8267]">No statuses available.</p>
            )}
          </div>
        </div>

        {/* Incorporation Year */}
        <div>
          <label
            htmlFor="year-filter"
            className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B8267]"
          >
            <CalendarDays size={15} className="text-[#B39727]" />
            Incorporation Year
          </label>

          <select
            id="year-filter"
            value={selectedYear}
            onChange={(event) => onYearChange(event.target.value)}
            className="w-full rounded-xl border border-[#E6C84A]/30 bg-white/80 px-4 py-3 text-sm font-medium text-[#292719] outline-none transition-all duration-300 hover:border-[#E6C84A] focus:border-[#D6B632] focus:ring-4 focus:ring-[#E6C84A]/15"
          >
            <option value="All">All Years</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Selected Filters */}
      {hasFilters && (
        <div className="mt-5 flex flex-wrap gap-2">
          {selectedStates.map((state) => (
            <span
              key={state}
              className="rounded-full border border-[#E6C84A]/30 bg-[#FFF9DB] px-3 py-1.5 text-xs font-semibold text-[#8A7425]"
            >
              State: {state}
            </span>
          ))}

          {selectedStatuses.map((status) => (
            <span
              key={status}
              className="rounded-full border border-[#E6C84A]/30 bg-[#FFF9DB] px-3 py-1.5 text-xs font-semibold text-[#8A7425]"
            >
              Status: {status}
            </span>
          ))}

          {selectedYear !== 'All' && (
            <span className="rounded-full border border-[#E6C84A]/30 bg-[#FFF9DB] px-3 py-1.5 text-xs font-semibold text-[#8A7425]">
              Year: {selectedYear}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default FilterPanel;
