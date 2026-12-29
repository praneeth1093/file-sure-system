
import { MapPin, Activity, RotateCcw, SlidersHorizontal } from 'lucide-react';

interface FilterPanelProps {
  states: string[];
  statuses: string[];
  selectedState: string;
  selectedStatus: string;
  onStateChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

function FilterPanel({
  states,
  statuses,
  selectedState,
  selectedStatus,
  onStateChange,
  onStatusChange,
}: FilterPanelProps) {
  const hasFilters = selectedState !== '' || selectedStatus !== '';

  const clearFilters = () => {
    onStateChange('');
    onStatusChange('');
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
              Refine your search
            </h3>
            <p className="mt-1 text-xs text-[#8B8267]">
              Filter companies by location and status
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

      <div className="grid gap-4 sm:grid-cols-2">
        {/* State Filter */}
        <div>
          <label
            htmlFor="state-filter"
            className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B8267]"
          >
            <MapPin size={15} className="text-[#B39727]" />
            State / Location
          </label>

          <select
            id="state-filter"
            value={selectedState}
            onChange={(event) => onStateChange(event.target.value)}
            className="w-full appearance-none rounded-xl border border-[#E6C84A]/30 bg-white/80 px-4 py-3 text-sm font-medium text-[#292719] outline-none transition-all duration-300 hover:border-[#E6C84A] focus:border-[#D6B632] focus:ring-4 focus:ring-[#E6C84A]/15"
          >
            <option value="">All States</option>
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label
            htmlFor="status-filter"
            className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B8267]"
          >
            <Activity size={15} className="text-[#B39727]" />
            Company Status
          </label>

          <select
            id="status-filter"
            value={selectedStatus}
            onChange={(event) => onStatusChange(event.target.value)}
            className="w-full appearance-none rounded-xl border border-[#E6C84A]/30 bg-white/80 px-4 py-3 text-sm font-medium text-[#292719] outline-none transition-all duration-300 hover:border-[#E6C84A] focus:border-[#D6B632] focus:ring-4 focus:ring-[#E6C84A]/15"
          >
            <option value="">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasFilters && (
        <div className="mt-4 flex flex-wrap gap-2">
          {selectedState && (
            <span className="rounded-full border border-[#E6C84A]/30 bg-[#FFF9DB] px-3 py-1.5 text-xs font-semibold text-[#8A7425]">
              State: {selectedState}
            </span>
          )}

          {selectedStatus && (
            <span className="rounded-full border border-[#E6C84A]/30 bg-[#FFF9DB] px-3 py-1.5 text-xs font-semibold text-[#8A7425]">
              Status: {selectedStatus}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default FilterPanel;
