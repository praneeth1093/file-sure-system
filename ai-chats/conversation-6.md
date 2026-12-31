import { useMemo, useState } from 'react';
import type {
  Company,
  CompanyFilters,
  SortOption,
} from '../types/company';
import {
  createCompanySearch,
  searchCompanies,
} from '../utils/searchUtils';

export function useCompanySearch(companies: Company[]) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<CompanyFilters>({
    state: 'All',
    status: 'All',
  });
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');

  const fuse = useMemo(
    () => createCompanySearch(companies),
    [companies]
  );

  const results = useMemo(() => {
    const searchResults = query.trim()
      ? searchCompanies(fuse, query)
      : companies;

    const filteredResults = searchResults.filter((company) => {
      const matchesState =
        filters.state === 'All' || company.state === filters.state;

      const matchesStatus =
        filters.status === 'All' || company.status === filters.status;

      return matchesState && matchesStatus;
    });

    return [...filteredResults].sort((a, b) => {
      switch (sortBy) {
        case 'name-desc':
          return b.name.localeCompare(a.name);

        case 'newest':
          return b.incorporated.localeCompare(a.incorporated);

        case 'oldest':
          return a.incorporated.localeCompare(b.incorporated);

        case 'capital-high':
          return b.paid_up_capital_inr - a.paid_up_capital_inr;

        case 'capital-low':
          return a.paid_up_capital_inr - b.paid_up_capital_inr;

        case 'name-asc':
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }, [companies, fuse, query, filters, sortBy]);

  const states = useMemo(
    () => ['All', ...new Set(companies.map((company) => company.state).filter(Boolean))].sort(
      (a, b) => (a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b))
    ),
    [companies]
  );

  const statuses = useMemo(
    () => ['All', ...new Set(companies.map((company) => company.status).filter(Boolean))].sort(
      (a, b) => (a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b))
    ),
    [companies]
  );

  const updateFilter = (key: keyof CompanyFilters, value: string) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setQuery('');
    setFilters({
      state: 'All',
      status: 'All',
    });
    setSortBy('name-asc');
  };

  return {
    query,
    setQuery,
    filters,
    updateFilter,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    resultCount: results.length,
    clearFilters,
  };
}
Perfect, ra! Now we'll update the search hook to support all three advanced filters while preserving Fuse.js typo-tolerant search and all existing sorting options.

Step 3B — Replace src/hooks/useCompanySearch.ts
Replace the entire file with this code:


import { useMemo, useState } from 'react';
import type {
  Company,
  CompanyFilters,
  SortOption,
} from '../types/company';
import {
  createCompanySearch,
  searchCompanies,
} from '../utils/searchUtils';

export function useCompanySearch(companies: Company[]) {
  const [query, setQuery] = useState('');

  const [filters, setFilters] = useState<CompanyFilters>({
    states: [],
    statuses: [],
    incorporationYear: 'All',
  });

  const [sortBy, setSortBy] = useState<SortOption>('name-asc');

  const fuse = useMemo(
    () => createCompanySearch(companies),
    [companies]
  );

  const results = useMemo(() => {
    const searchResults = query.trim()
      ? searchCompanies(fuse, query)
      : companies;

    const filteredResults = searchResults.filter((company) => {
      const matchesState =
        filters.states.length === 0 ||
        filters.states.includes(company.state);

      const matchesStatus =
        filters.statuses.length === 0 ||
        filters.statuses.includes(company.status);

      const companyYear = company.incorporated?.slice(0, 4);

      const matchesYear =
        filters.incorporationYear === 'All' ||
        companyYear === filters.incorporationYear;

      return matchesState && matchesStatus && matchesYear;
    });

    return [...filteredResults].sort((a, b) => {
      switch (sortBy) {
        case 'name-desc':
          return b.name.localeCompare(a.name);

        case 'newest':
          return b.incorporated.localeCompare(a.incorporated);

        case 'oldest':
          return a.incorporated.localeCompare(b.incorporated);

        case 'capital-high':
          return b.paid_up_capital_inr - a.paid_up_capital_inr;

        case 'capital-low':
          return a.paid_up_capital_inr - b.paid_up_capital_inr;

        case 'name-asc':
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }, [companies, fuse, query, filters, sortBy]);

  const states = useMemo(
    () =>
      [...new Set(companies.map((company) => company.state).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b)),
    [companies]
  );

  const statuses = useMemo(
    () =>
      [...new Set(companies.map((company) => company.status).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b)),
    [companies]
  );

  const years = useMemo(
    () =>
      [...new Set(
        companies
          .map((company) => company.incorporated?.slice(0, 4))
          .filter((year): year is string => Boolean(year))
      )].sort((a, b) => b.localeCompare(a)),
    [companies]
  );

  const updateFilter = (
    key: 'states' | 'statuses',
    value: string[]
  ) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const updateIncorporationYear = (value: string) => {
    setFilters((previous) => ({
      ...previous,
      incorporationYear: value,
    }));
  };

  const clearFilters = () => {
    setQuery('');
    setFilters({
      states: [],
      statuses: [],
      incorporationYear: 'All',
    });
    setSortBy('name-asc');
  };

  return {
    query,
    setQuery,
    filters,
    updateFilter,
    updateIncorporationYear,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    years,
    resultCount: results.length,
    clearFilters,
  };
}

What changed?
States: Select multiple states.

Statuses: Select multiple company statuses.

Incorporation year: Filter companies by registration year.

Search: Existing Fuse.js search remains intact.

Sorting: All six existing sorting options remain intact.

Clear filters: Resets search, filters, and sorting.

Next action

Save the file and run:

npx tsc --noEmit

Send me the output, ra. If there are errors, we'll fix them before moving to FilterPanel.tsx.

ok nxt
Great ra! 🚀 Next, we'll update the FilterPanel to display multi-select State and Status filters, plus an Incorporation Year dropdown.

Step 3C — Send your FilterPanel
Open:

src/components/FilterPanel.tsx

Paste the entire existing code here.

I'll modify it to match our new search hook while keeping the light yellow, white glassmorphism design.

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
Perfect, ra! We'll keep your existing glassmorphism design and upgrade the filters.

Step 3C — Replace src/components/FilterPanel.tsx
This version supports:

Multi-select states using checkboxes.

Multi-select company statuses.

Incorporation year dropdown.

Selected filter tags.

Clear all filters button.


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

Next step
Save this file. Don't modify App.tsx yet because it still passes the old filter props.

Reply DONE, and we'll connect the updated filters to App.tsx.

ok nxt
Let's connect everything now, ra! 🚀

Step 3D — Update src/App.tsx
We need to connect the new multi-select filters and incorporation-year dropdown to the search hook.

Replace your existing App.tsx with the updated version below.

One important change: the FilterPanel now receives arrays for states and statuses instead of single selected values.

Please paste your latest complete src/App.tsx here first. I want to preserve your Analytics Dashboard integration, search suggestions, loading/error handling, and sorting rather than accidentally removing any existing functionality.

import { useEffect, useState } from 'react';
import {
  AlertCircle,
  RefreshCw,
  ArrowDownUp,
  Database,
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import CompanyList from './components/CompanyList';
import SearchSuggestions from './components/SearchSuggestions';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import Footer from './components/Footer';

import { fetchCompanies } from './services/companyService';
import { useCompanySearch } from './hooks/useCompanySearch';
import type { Company } from './types/company';

function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadCompanies = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await fetchCompanies();

        if (isMounted) {
          setCompanies(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load company records.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCompanies();

    return () => {
      isMounted = false;
    };
  }, []);

  const {
    query,
    setQuery,
    filters,
    updateFilter,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    resultCount,
    clearFilters,
  } = useCompanySearch(companies);

  const handleClear = () => {
    clearFilters();
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#FFFDF5] text-[#292719]">

      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Company Analytics Dashboard */}
        {!loading && !error && (
          <AnalyticsDashboard companies={companies} />
        )}

        {/* Search Section */}
        <section
          id="search"
          className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[#FFF3B0]/30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">

            {/* Section Heading */}
            <div className="mb-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C84A]/30 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#A68A1D]">
                <Database size={14} />
                Company Database
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#292719] sm:text-4xl">
                Find the Right Company
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77715D] sm:text-base">
                Search through company records using names,
                previous names, or Corporate Identification Numbers.
                Refine your results with smart filters.
              </p>
            </div>

            {/* Loading */}
            {loading && <LoadingState />}

            {/* Error */}
            {!loading && error && (
              <div className="glass-panel mx-auto max-w-2xl rounded-2xl p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0D9] text-[#A66B20]">
                  <AlertCircle size={28} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#292719]">
                  Unable to Load Companies
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#77715D]">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E6C84A] px-6 py-3 text-sm font-bold text-[#292719] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C]"
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>
              </div>
            )}

            {/* Main Search Interface */}
            {!loading && !error && (
              <div className="space-y-7">

                <SearchBar
                  query={query}
                  onQueryChange={setQuery}
                  resultCount={resultCount}
                />

                {!query && (
                  <SearchSuggestions onSelect={setQuery} />
                )}

                {/* Filters */}
                <FilterPanel
                  states={states}
                  statuses={statuses}
                  selectedState={filters.state}
                  selectedStatus={filters.status}
                  onStateChange={(value) =>
                    updateFilter('state', value)
                  }
                  onStatusChange={(value) =>
                    updateFilter('status', value)
                  }
                />

                {/* Sorting */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-sm font-bold text-[#292719]">
                      Company Records
                    </h3>
                    <p className="mt-1 text-xs text-[#8B8267]">
                      Browse and compare company information.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-2.5">
                    <ArrowDownUp size={16} className="text-[#A68A1D]" />

                    <label
                      htmlFor="sort-companies"
                      className="text-xs font-semibold text-[#8B8267]"
                    >
                      Sort by
                    </label>

                    <select
                      id="sort-companies"
                      value={sortBy}
                      onChange={(event) =>
                        setSortBy(event.target.value as typeof sortBy)
                      }
                      className="max-w-[190px] bg-transparent text-xs font-bold text-[#665A32] outline-none"
                    >
                      <option value="name-asc">Name: A to Z</option>
                      <option value="name-desc">Name: Z to A</option>
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="capital-high">Capital: High to Low</option>
                      <option value="capital-low">Capital: Low to High</option>
                    </select>
                  </div>
                </div>

                {/* Results or Empty State */}
                {results.length > 0 ? (
                  <CompanyList
                    companies={results}
                    totalCompanies={companies.length}
                    isSearching={false}
                  />
                ) : (
                  <EmptyState
                    query={query}
                    onClear={handleClear}
                  />
                )}

              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

    </div>
  );
}

export default App;
Perfect ra! Your Analytics Dashboard, loading state, error handling, suggestions, and sorting are all preserved.

Step 3D — Replace src/App.tsx
Replace the complete file with this updated version:


import { useEffect, useState } from 'react';
import {
  AlertCircle,
  RefreshCw,
  ArrowDownUp,
  Database,
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import CompanyList from './components/CompanyList';
import SearchSuggestions from './components/SearchSuggestions';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import Footer from './components/Footer';

import { fetchCompanies } from './services/companyService';
import { useCompanySearch } from './hooks/useCompanySearch';
import type { Company } from './types/company';

function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadCompanies = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await fetchCompanies();

        if (isMounted) {
          setCompanies(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load company records.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCompanies();

    return () => {
      isMounted = false;
    };
  }, []);

  const {
    query,
    setQuery,
    filters,
    updateFilter,
    updateIncorporationYear,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    years,
    resultCount,
    clearFilters,
  } = useCompanySearch(companies);

  const handleClear = () => {
    clearFilters();
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#FFFDF5] text-[#292719]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Company Analytics Dashboard */}
        {!loading && !error && (
          <AnalyticsDashboard companies={companies} />
        )}

        {/* Search Section */}
        <section
          id="search"
          className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[#FFF3B0]/30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            {/* Section Heading */}
            <div className="mb-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C84A]/30 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#A68A1D]">
                <Database size={14} />
                Company Database
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#292719] sm:text-4xl">
                Find the Right Company
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77715D] sm:text-base">
                Search through company records using names,
                previous names, or Corporate Identification Numbers.
                Refine your results with smart filters.
              </p>
            </div>

            {/* Loading */}
            {loading && <LoadingState />}

            {/* Error */}
            {!loading && error && (
              <div className="glass-panel mx-auto max-w-2xl rounded-2xl p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0D9] text-[#A66B20]">
                  <AlertCircle size={28} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#292719]">
                  Unable to Load Companies
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#77715D]">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E6C84A] px-6 py-3 text-sm font-bold text-[#292719] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C]"
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>
              </div>
            )}

            {/* Main Search Interface */}
            {!loading && !error && (
              <div className="space-y-7">
                <SearchBar
                  query={query}
                  onQueryChange={setQuery}
                  resultCount={resultCount}
                />

                {!query && (
                  <SearchSuggestions onSelect={setQuery} />
                )}

                {/* Advanced Filters */}
                <FilterPanel
                  states={states}
                  statuses={statuses}
                  years={years}
                  selectedStates={filters.states}
                  selectedStatuses={filters.statuses}
                  selectedYear={filters.incorporationYear}
                  onStateChange={(value) =>
                    updateFilter('states', value)
                  }
                  onStatusChange={(value) =>
                    updateFilter('statuses', value)
                  }
                  onYearChange={updateIncorporationYear}
                />

                {/* Sorting */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-sm font-bold text-[#292719]">
                      Company Records
                    </h3>
                    <p className="mt-1 text-xs text-[#8B8267]">
                      Browse and compare company information.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-2.5">
                    <ArrowDownUp size={16} className="text-[#A68A1D]" />

                    <label
                      htmlFor="sort-companies"
                      className="text-xs font-semibold text-[#8B8267]"
                    >
                      Sort by
                    </label>

                    <select
                      id="sort-companies"
                      value={sortBy}
                      onChange={(event) =>
                        setSortBy(event.target.value as typeof sortBy)
                      }
                      className="max-w-[190px] bg-transparent text-xs font-bold text-[#665A32] outline-none"
                    >
                      <option value="name-asc">Name: A to Z</option>
                      <option value="name-desc">Name: Z to A</option>
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="capital-high">Capital: High to Low</option>
                      <option value="capital-low">Capital: Low to High</option>
                    </select>
                  </div>
                </div>

                {/* Results or Empty State */}
                {results.length > 0 ? (
                  <CompanyList
                    companies={results}
                    totalCompanies={companies.length}
                    isSearching={false}
                  />
                ) : (
                  <EmptyState
                    query={query}
                    onClear={handleClear}
                  />
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;

Test this update
Save all files and run:

npx tsc --noEmit

Then:

npm run build

Check that:

You can select multiple states.

You can select multiple statuses.

You can filter by incorporation year.

Clear filters resets everything.

Search and sorting still work.

Send me the terminal output, ra. Once this passes, we'll implement the next feature: highlighting matching company names and CINs in search results.

ok nxt
Let's move to the next feature, ra! 🚀

Step 3E — Search Result Highlighting
When someone searches for a company, we'll highlight the matching text in:

Company name

Previous company name

Corporate Identification Number (CIN)

This makes it easier to identify exactly why a company appeared in the results.

First, send me your complete:

src/components/CompanyCard.tsx

I'll integrate highlighting into your existing card design without disturbing its layout or styling.

import {
  Building2,
  MapPin,
  CalendarDays,
  IndianRupee,
  Hash,
  ArrowUpRight,
  History,
} from 'lucide-react';

import type { Company } from '../types/company';
import { formatCurrency, formatDate } from '../utils/formatters';

interface CompanyCardProps {
  company: Company;
}

function CompanyCard({ company }: CompanyCardProps) {
  const statusStyles: Record<string, string> = {
    Active: 'bg-[#EAF5DF] text-[#557B32] border-[#D4E8C2]',
    'Strike Off': 'bg-[#FFF0D9] text-[#A66B20] border-[#F3DDB8]',
    Amalgamated: 'bg-[#F0EAFE] text-[#7556A8] border-[#E2D7F7]',
    'Under Liquidation': 'bg-[#FCE9E5] text-[#B45D4C] border-[#F2D2CA]',
  };

  const statusClass =
    statusStyles[company.status] ??
    'bg-[#FFF9DB] text-[#8A7425] border-[#E6C84A]/30';

  return (
    <article className="glass-card group relative overflow-hidden p-5 sm:p-6">

      {/* Decorative accent */}
      <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-[#FFF3B0]/40 transition-all duration-500 group-hover:scale-150" />

      <div className="relative">

        {/* Header */}
        <div className="flex items-start justify-between gap-3">

          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#A68A1D] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
              <Building2 size={23} />
            </div>

            <div className="min-w-0">
              <h3 className="break-words text-base font-bold leading-6 text-[#292719] transition-colors duration-300 group-hover:text-[#A68A1D]">
                {company.name}
              </h3>

              <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8B8267]">
                <Hash size={12} />
                {company.company_number}
              </p>
            </div>
          </div>

          <span
            className={shrink-0 rounded-full border px-3 py-1.5 text-[10px] font-bold ${statusClass}}
          >
            {company.status}
          </span>
        </div>

        {/* Previous Name */}
        {company.old_name && (
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#E6C84A]/20 bg-[#FFFDF5]/80 p-3">
            <History size={15} className="mt-0.5 shrink-0 text-[#B39727]" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#A19569]">
                Previous Name
              </p>
              <p className="mt-1 text-xs font-semibold text-[#665A32]">
                {company.old_name}
              </p>
            </div>
          </div>
        )}

        {/* Company Details */}
        <div className="mt-5 grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-[#E6C84A]/15 bg-white/60 p-3">
            <div className="mb-2 flex items-center gap-2 text-[#A68A1D]">
              <MapPin size={15} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A19569]">
                State
              </span>
            </div>
            <p className="text-xs font-semibold text-[#292719]">
              {company.state}
            </p>
          </div>

          <div className="rounded-xl border border-[#E6C84A]/15 bg-white/60 p-3">
            <div className="mb-2 flex items-center gap-2 text-[#A68A1D]">
              <CalendarDays size={15} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A19569]">
                Incorporated
              </span>
            </div>
            <p className="text-xs font-semibold text-[#292719]">
              {formatDate(company.incorporated)}
            </p>
          </div>

        </div>

        {/* Capital */}
        <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E6C84A]/25 bg-[#FFF9DB]/70 p-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#96834A]">
              Paid-up Capital
            </p>
            <p className="mt-1 text-base font-extrabold text-[#292719]">
              {formatCurrency(company.paid_up_capital_inr)}
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-[#B39727]">
            <IndianRupee size={19} />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-[#E6C84A]/20 pt-4">
          <span className="text-[10px] font-medium text-[#A19569]">
            Company Record
          </span>

          <span className="flex items-center gap-1 text-xs font-bold text-[#A68A1D] transition-all duration-300 group-hover:gap-2">
            Verified Details
            <ArrowUpRight size={14} />
          </span>
        </div>

      </div>
    </article>
  );
}

export default CompanyCard;
Nice, ra! Your company card already has a clean design. We'll preserve it and add dynamic search highlighting.

Step 3E — Update src/components/CompanyCard.tsx
We'll pass the search query into the card and highlight matching text in:

Company name

CIN

Previous company name

Replace the entire file:


import {
  Building2,
  MapPin,
  CalendarDays,
  IndianRupee,
  Hash,
  ArrowUpRight,
  History,
} from 'lucide-react';

import type { Company } from '../types/company';
import { formatCurrency, formatDate } from '../utils/formatters';

interface CompanyCardProps {
  company: Company;
  searchQuery?: string;
}

function HighlightText({
  text,
  query,
}: {
  text: string;
  query: string;
}) {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return <>{text}</>;
  }

  const escapedQuery = trimmedQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escapedQuery})`, 'gi'));

  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === trimmedQuery.toLowerCase() ? (
          <mark
            key={index}
            className="rounded bg-[#FFF0A3] px-0.5 font-bold text-[#795F00]"
          >
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  );
}

function CompanyCard({
  company,
  searchQuery = '',
}: CompanyCardProps) {
  const statusStyles: Record<string, string> = {
    Active: 'bg-[#EAF5DF] text-[#557B32] border-[#D4E8C2]',
    'Strike Off': 'bg-[#FFF0D9] text-[#A66B20] border-[#F3DDB8]',
    Amalgamated: 'bg-[#F0EAFE] text-[#7556A8] border-[#E2D7F7]',
    'Under Liquidation': 'bg-[#FCE9E5] text-[#B45D4C] border-[#F2D2CA]',
  };

  const statusClass =
    statusStyles[company.status] ??
    'bg-[#FFF9DB] text-[#8A7425] border-[#E6C84A]/30';

  return (
    <article className="glass-card group relative overflow-hidden p-5 sm:p-6">
      {/* Decorative accent */}
      <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-[#FFF3B0]/40 transition-all duration-500 group-hover:scale-150" />

      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#A68A1D] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
              <Building2 size={23} />
            </div>

            <div className="min-w-0">
              <h3 className="break-words text-base font-bold leading-6 text-[#292719] transition-colors duration-300 group-hover:text-[#A68A1D]">
                <HighlightText text={company.name} query={searchQuery} />
              </h3>

              <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8B8267]">
                <Hash size={12} />
                <HighlightText
                  text={company.company_number}
                  query={searchQuery}
                />
              </p>
            </div>
          </div>

          <span
            className={`shrink-0 rounded-full border px-3 py-1.5 text-[10px] font-bold ${statusClass}`}
          >
            {company.status}
          </span>
        </div>

        {/* Previous Name */}
        {company.old_name && (
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#E6C84A]/20 bg-[#FFFDF5]/80 p-3">
            <History size={15} className="mt-0.5 shrink-0 text-[#B39727]" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#A19569]">
                Previous Name
              </p>
              <p className="mt-1 text-xs font-semibold text-[#665A32]">
                <HighlightText
                  text={company.old_name}
                  query={searchQuery}
                />
              </p>
            </div>
          </div>
        )}

        {/* Company Details */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#E6C84A]/15 bg-white/60 p-3">
            <div className="mb-2 flex items-center gap-2 text-[#A68A1D]">
              <MapPin size={15} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A19569]">
                State
              </span>
            </div>
            <p className="text-xs font-semibold text-[#292719]">
              {company.state}
            </p>
          </div>

          <div className="rounded-xl border border-[#E6C84A]/15 bg-white/60 p-3">
            <div className="mb-2 flex items-center gap-2 text-[#A68A1D]">
              <CalendarDays size={15} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A19569]">
                Incorporated
              </span>
            </div>
            <p className="text-xs font-semibold text-[#292719]">
              {formatDate(company.incorporated)}
            </p>
          </div>
        </div>

        {/* Capital */}
        <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E6C84A]/25 bg-[#FFF9DB]/70 p-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#96834A]">
              Paid-up Capital
            </p>
            <p className="mt-1 text-base font-extrabold text-[#292719]">
              {formatCurrency(company.paid_up_capital_inr)}
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-[#B39727]">
            <IndianRupee size={19} />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-[#E6C84A]/20 pt-4">
          <span className="text-[10px] font-medium text-[#A19569]">
            Company Record
          </span>

          <span className="flex items-center gap-1 text-xs font-bold text-[#A68A1D] transition-all duration-300 group-hover:gap-2">
            Verified Details
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </article>
  );
}

export default CompanyCard;

One more connection is required
The CompanyList component renders CompanyCard, so it must pass the search query down.

Send me your complete:

src/components/CompanyList.tsx

We'll connect it in the next step.

ok nxt
Next, ra! 🚀

Step 3F — Connect Search Highlighting
Open:

src/components/CompanyList.tsx

Paste the entire existing code here.

We'll pass the search query from App.tsx through CompanyList.tsx into CompanyCard.tsx, so matching text gets highlighted automatically.

We'll preserve your existing grid layout, responsive design, and result count.

import { Building2, Search, Sparkles } from 'lucide-react';
import type { Company } from '../types/company';
import CompanyCard from './CompanyCard';

interface CompanyListProps {
  companies: Company[];
  totalCompanies: number;
  isSearching: boolean;
}

function CompanyList({
  companies,
  totalCompanies,
  isSearching,
}: CompanyListProps) {
  return (
    <section className="w-full">

      {/* Results Heading */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF3B0] text-[#A68A1D]">
              <Building2 size={17} />
            </div>
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#A68A1D]">
              Company Directory
            </span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-[#292719] sm:text-3xl">
            Explore Companies
          </h2>

          <p className="mt-2 text-sm text-[#8B8267]">
            Discover company information and registration details.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-3 shadow-sm sm:self-auto">
          <Sparkles size={16} className="text-[#B39727]" />
          <span className="text-xs font-semibold text-[#77715D]">
            Showing{' '}
            <span className="font-extrabold text-[#292719]">
              {companies.length.toLocaleString('en-IN')}
            </span>
            {' '}of{' '}
            <span className="font-extrabold text-[#292719]">
              {totalCompanies.toLocaleString('en-IN')}
            </span>
          </span>
        </div>
      </div>

      {/* Loading Indicator */}
      {isSearching && (
        <div className="mb-5 flex items-center gap-2 text-xs font-medium text-[#A68A1D]">
          <Search size={14} className="animate-pulse" />
          Updating search results...
        </div>
      )}

      {/* Company Grid */}
      {companies.length > 0 && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {companies.map((company) => (
            <CompanyCard
              key={company.company_number}
              company={company}
            />
          ))}
        </div>
      )}

    </section>
  );
}

export default CompanyList;
Good ra! Now we'll connect the search query to every company card.

Step 3F — Replace src/components/CompanyList.tsx

import { Building2, Search, Sparkles } from 'lucide-react';
import type { Company } from '../types/company';
import CompanyCard from './CompanyCard';

interface CompanyListProps {
  companies: Company[];
  totalCompanies: number;
  isSearching: boolean;
  searchQuery: string;
}

function CompanyList({
  companies,
  totalCompanies,
  isSearching,
  searchQuery,
}: CompanyListProps) {
  return (
    <section className="w-full">
      {/* Results Heading */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF3B0] text-[#A68A1D]">
              <Building2 size={17} />
            </div>

            <span className="text-xs font-bold uppercase tracking-[2px] text-[#A68A1D]">
              Company Directory
            </span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-[#292719] sm:text-3xl">
            Explore Companies
          </h2>

          <p className="mt-2 text-sm text-[#8B8267]">
            Discover company information and registration details.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-3 shadow-sm sm:self-auto">
          <Sparkles size={16} className="text-[#B39727]" />

          <span className="text-xs font-semibold text-[#77715D]">
            Showing{' '}
            <span className="font-extrabold text-[#292719]">
              {companies.length.toLocaleString('en-IN')}
            </span>
            {' '}of{' '}
            <span className="font-extrabold text-[#292719]">
              {totalCompanies.toLocaleString('en-IN')}
            </span>
          </span>
        </div>
      </div>

      {/* Loading Indicator */}
      {isSearching && (
        <div className="mb-5 flex items-center gap-2 text-xs font-medium text-[#A68A1D]">
          <Search size={14} className="animate-pulse" />
          Updating search results...
        </div>
      )}

      {/* Company Grid */}
      {companies.length > 0 && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {companies.map((company) => (
            <CompanyCard
              key={company.company_number}
              company={company}
              searchQuery={searchQuery}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default CompanyList;

Step 3G — Small change in src/App.tsx
Find your existing CompanyList component:

<CompanyList
  companies={results}
  totalCompanies={companies.length}
  isSearching={false}
/>

Replace it with:

<CompanyList
  companies={results}
  totalCompanies={companies.length}
  isSearching={false}
  searchQuery={query}
/>

Test
Run:

npx tsc --noEmit

Then search for a company name, an old name, or a CIN.

Important: This highlighting marks exact text matches. Fuse.js can find typo-tolerant matches, but those approximate matches won't necessarily be highlighted yet.

Once done, we'll start Step 4 — Company Details View, where clicking a company card will open a detailed profile with a copy-CIN button.

import { useEffect, useState } from 'react';
import {
  AlertCircle,
  RefreshCw,
  ArrowDownUp,
  Database,
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import CompanyList from './components/CompanyList';
import SearchSuggestions from './components/SearchSuggestions';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import Footer from './components/Footer';

import { fetchCompanies } from './services/companyService';
import { useCompanySearch } from './hooks/useCompanySearch';
import type { Company } from './types/company';

function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadCompanies = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await fetchCompanies();

        if (isMounted) {
          setCompanies(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load company records.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCompanies();

    return () => {
      isMounted = false;
    };
  }, []);

  const {
    query,
    setQuery,
    filters,
    updateFilter,
    updateIncorporationYear,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    years,
    resultCount,
    clearFilters,
  } = useCompanySearch(companies);

  const handleClear = () => {
    clearFilters();
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#FFFDF5] text-[#292719]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Company Analytics Dashboard */}
        {!loading && !error && (
          <AnalyticsDashboard companies={companies} />
        )}

        {/* Search Section */}
        <section
          id="search"
          className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[#FFF3B0]/30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            {/* Section Heading */}
            <div className="mb-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C84A]/30 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#A68A1D]">
                <Database size={14} />
                Company Database
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#292719] sm:text-4xl">
                Find the Right Company
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77715D] sm:text-base">
                Search through company records using names,
                previous names, or Corporate Identification Numbers.
                Refine your results with smart filters.
              </p>
            </div>

            {/* Loading */}
            {loading && <LoadingState />}

            {/* Error */}
            {!loading && error && (
              <div className="glass-panel mx-auto max-w-2xl rounded-2xl p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0D9] text-[#A66B20]">
                  <AlertCircle size={28} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#292719]">
                  Unable to Load Companies
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#77715D]">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E6C84A] px-6 py-3 text-sm font-bold text-[#292719] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C]"
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>
              </div>
            )}

            {/* Main Search Interface */}
            {!loading && !error && (
              <div className="space-y-7">
                <SearchBar
                  query={query}
                  onQueryChange={setQuery}
                  resultCount={resultCount}
                />

                {!query && (
                  <SearchSuggestions onSelect={setQuery} />
                )}

                {/* Advanced Filters */}
                <FilterPanel
                  states={states}
                  statuses={statuses}
                  years={years}
                  selectedStates={filters.states}
                  selectedStatuses={filters.statuses}
                  selectedYear={filters.incorporationYear}
                  onStateChange={(value) =>
                    updateFilter('states', value)
                  }
                  onStatusChange={(value) =>
                    updateFilter('statuses', value)
                  }
                  onYearChange={updateIncorporationYear}
                />

                {/* Sorting */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-sm font-bold text-[#292719]">
                      Company Records
                    </h3>
                    <p className="mt-1 text-xs text-[#8B8267]">
                      Browse and compare company information.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-2.5">
                    <ArrowDownUp size={16} className="text-[#A68A1D]" />

                    <label
                      htmlFor="sort-companies"
                      className="text-xs font-semibold text-[#8B8267]"
                    >
                      Sort by
                    </label>

                    <select
                      id="sort-companies"
                      value={sortBy}
                      onChange={(event) =>
                        setSortBy(event.target.value as typeof sortBy)
                      }
                      className="max-w-[190px] bg-transparent text-xs font-bold text-[#665A32] outline-none"
                    >
                      <option value="name-asc">Name: A to Z</option>
                      <option value="name-desc">Name: Z to A</option>
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="capital-high">Capital: High to Low</option>
                      <option value="capital-low">Capital: Low to High</option>
                    </select>
                  </div>
                </div>

                {/* Results or Empty State */}
                {results.length > 0 ? (
                  <CompanyList
                    companies={results}
                    totalCompanies={companies.length}
                    isSearching={false}
                  />
                ) : (
                  <EmptyState
                    query={query}
                    onClear={handleClear}
                  />
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
 give me fulll replacemnt code
Sure ra! Replace your entire src/App.tsx with this updated code. I've preserved all your existing features and connected the search highlighting.


import { useEffect, useState } from 'react';
import {
  AlertCircle,
  RefreshCw,
  ArrowDownUp,
  Database,
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import CompanyList from './components/CompanyList';
import SearchSuggestions from './components/SearchSuggestions';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import Footer from './components/Footer';

import { fetchCompanies } from './services/companyService';
import { useCompanySearch } from './hooks/useCompanySearch';
import type { Company } from './types/company';

function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadCompanies = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await fetchCompanies();

        if (isMounted) {
          setCompanies(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load company records.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCompanies();

    return () => {
      isMounted = false;
    };
  }, []);

  const {
    query,
    setQuery,
    filters,
    updateFilter,
    updateIncorporationYear,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    years,
    resultCount,
    clearFilters,
  } = useCompanySearch(companies);

  const handleClear = () => {
    clearFilters();
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#FFFDF5] text-[#292719]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Company Analytics Dashboard */}
        {!loading && !error && (
          <AnalyticsDashboard companies={companies} />
        )}

        {/* Search Section */}
        <section
          id="search"
          className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[#FFF3B0]/30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            {/* Section Heading */}
            <div className="mb-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C84A]/30 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#A68A1D]">
                <Database size={14} />
                Company Database
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#292719] sm:text-4xl">
                Find the Right Company
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77715D] sm:text-base">
                Search through company records using names,
                previous names, or Corporate Identification Numbers.
                Refine your results with smart filters.
              </p>
            </div>

            {/* Loading */}
            {loading && <LoadingState />}

            {/* Error */}
            {!loading && error && (
              <div className="glass-panel mx-auto max-w-2xl rounded-2xl p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0D9] text-[#A66B20]">
                  <AlertCircle size={28} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#292719]">
                  Unable to Load Companies
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#77715D]">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E6C84A] px-6 py-3 text-sm font-bold text-[#292719] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C]"
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>
              </div>
            )}

            {/* Main Search Interface */}
            {!loading && !error && (
              <div className="space-y-7">
                <SearchBar
                  query={query}
                  onQueryChange={setQuery}
                  resultCount={resultCount}
                />

                {!query && (
                  <SearchSuggestions onSelect={setQuery} />
                )}

                {/* Advanced Filters */}
                <FilterPanel
                  states={states}
                  statuses={statuses}
                  years={years}
                  selectedStates={filters.states}
                  selectedStatuses={filters.statuses}
                  selectedYear={filters.incorporationYear}
                  onStateChange={(value) =>
                    updateFilter('states', value)
                  }
                  onStatusChange={(value) =>
                    updateFilter('statuses', value)
                  }
                  onYearChange={updateIncorporationYear}
                />

                {/* Sorting */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-sm font-bold text-[#292719]">
                      Company Records
                    </h3>
                    <p className="mt-1 text-xs text-[#8B8267]">
                      Browse and compare company information.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-2.5">
                    <ArrowDownUp size={16} className="text-[#A68A1D]" />

                    <label
                      htmlFor="sort-companies"
                      className="text-xs font-semibold text-[#8B8267]"
                    >
                      Sort by
                    </label>

                    <select
                      id="sort-companies"
                      value={sortBy}
                      onChange={(event) =>
                        setSortBy(event.target.value as typeof sortBy)
                      }
                      className="max-w-[190px] bg-transparent text-xs font-bold text-[#665A32] outline-none"
                    >
                      <option value="name-asc">Name: A to Z</option>
                      <option value="name-desc">Name: Z to A</option>
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="capital-high">Capital: High to Low</option>
                      <option value="capital-low">Capital: Low to High</option>
                    </select>
                  </div>
                </div>

                {/* Results or Empty State */}
                {results.length > 0 ? (
                  <CompanyList
                    companies={results}
                    totalCompanies={companies.length}
                    isSearching={false}
                    searchQuery={query}
                  />
                ) : (
                  <EmptyState
                    query={query}
                    onClear={handleClear}
                  />
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;

Now run these commands
npx tsc --noEmit

npm run build

If both succeed, test searching by company name, old name, and CIN, along with the advanced filters.

Send me the terminal output, ra. Then we'll move to the Company Details View with a detailed profile and Copy CIN functionality.

ok nxt
Okay ra! 😎 Before adding the next feature, let's make sure the search, filters, and highlighting changes are working correctly.

Step 1 — Run the TypeScript check
In your VS Code terminal, run:

npx tsc --noEmit

Then run:

npm run build

Send me the output.

If both pass, we'll move to the next feature: Company Details View — click a company to see its full profile, with a Copy CIN button.

yes it wroking nxt
Super ra! 🔥 Search, filters, and highlighting are working. Now let's build the Company Details View.

Step 1 — Create CompanyDetailsModal.tsx
This modal will display:

Company name and previous name

CIN with a Copy CIN button

Registration state and incorporation date

Company status

Paid-up capital

Close button and Escape-key support

Create this file:

src/components/CompanyDetailsModal.tsx

Paste this complete code:


import { useEffect, useState } from 'react';
import {
  Building2,
  CalendarDays,
  Copy,
  IndianRupee,
  MapPin,
  X,
  Check,
  Hash,
} from 'lucide-react';
import type { Company } from '../types/company';

interface CompanyDetailsModalProps {
  company: Company;
  onClose: () => void;
}

function CompanyDetailsModal({
  company,
  onClose,
}: CompanyDetailsModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  const copyCompanyNumber = async () => {
    try {
      await navigator.clipboard.writeText(company.company_number);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  const formatCapital = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);

  const formatDate = (date: string) => {
    if (!date) return 'Not available';

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const statusStyles: Record<string, string> = {
    Active: 'bg-green-100 text-green-700',
    Amalgamated: 'bg-blue-100 text-blue-700',
    'Strike Off': 'bg-red-100 text-red-700',
    'Under Liquidation': 'bg-orange-100 text-orange-700',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#292719]/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="company-modal-title"
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/70 bg-[#FFFDF5] shadow-2xl"
      >
        <div className="relative overflow-hidden border-b border-[#E6C84A]/20 bg-gradient-to-br from-[#FFF3B0] via-[#FFF9DB] to-white p-7 sm:p-9">
          <button
            onClick={onClose}
            aria-label="Close company details"
            className="absolute right-5 top-5 rounded-xl border border-white/80 bg-white/70 p-2 text-[#77715D] transition hover:bg-white hover:text-[#292719]"
          >
            <X size={19} />
          </button>

          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/80 bg-white/70 text-[#A68A1D] shadow-sm">
            <Building2 size={27} />
          </div>

          <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-[#A68A1D]">
            Company Profile
          </p>

          <h2
            id="company-modal-title"
            className="max-w-xl pr-8 text-2xl font-extrabold leading-tight text-[#292719] sm:text-3xl"
          >
            {company.name}
          </h2>

          <span
            className={`mt-4 inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${
              statusStyles[company.status] ??
              'bg-gray-100 text-gray-700'
            }`}
          >
            {company.status}
          </span>
        </div>

        <div className="space-y-6 p-6 sm:p-9">
          <section>
            <div className="mb-3 flex items-center gap-2">
              <Hash size={17} className="text-[#A68A1D]" />
              <h3 className="text-sm font-bold text-[#292719]">
                Corporate Identification Number
              </h3>
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E6C84A]/25 bg-white/80 p-4 sm:flex-row sm:items-center">
              <span className="break-all text-sm font-bold tracking-wide text-[#292719]">
                {company.company_number}
              </span>

              <button
                onClick={copyCompanyNumber}
                className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FFF3B0] px-4 py-2.5 text-xs font-bold text-[#806A16] transition hover:-translate-y-0.5 hover:bg-[#F0D76C]"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Copied!' : 'Copy CIN'}
              </button>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E6C84A]/20 bg-white/70 p-5">
              <div className="mb-3 flex items-center gap-2 text-[#A68A1D]">
                <MapPin size={17} />
                <span className="text-xs font-bold uppercase tracking-wide">
                  Registered State
                </span>
              </div>
              <p className="font-bold text-[#292719]">
                {company.state || 'Not available'}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E6C84A]/20 bg-white/70 p-5">
              <div className="mb-3 flex items-center gap-2 text-[#A68A1D]">
                <CalendarDays size={17} />
                <span className="text-xs font-bold uppercase tracking-wide">
                  Incorporation Date
                </span>
              </div>
              <p className="font-bold text-[#292719]">
                {formatDate(company.incorporated)}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E6C84A]/20 bg-white/70 p-5 sm:col-span-2">
              <div className="mb-3 flex items-center gap-2 text-[#A68A1D]">
                <IndianRupee size={17} />
                <span className="text-xs font-bold uppercase tracking-wide">
                  Paid-up Capital
                </span>
              </div>
              <p className="text-2xl font-extrabold text-[#292719]">
                {formatCapital(company.paid_up_capital_inr)}
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-[#E6C84A]/20 bg-white/70 p-5">
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#A68A1D]">
              Previous Company Name
            </p>
            <p className="font-semibold text-[#292719]">
              {company.old_name || 'No previous name available'}
            </p>
          </section>

          <button
            onClick={onClose}
            className="w-full rounded-xl bg-[#292719] px-5 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#49452F]"
          >
            Close Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default CompanyDetailsModal;

Your task now: Create this file and paste the code. Don't modify App.tsx yet.

Reply DONE once you've created it. We'll connect the modal to the company cards in the next step