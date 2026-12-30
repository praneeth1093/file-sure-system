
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
import CompanyDetailsModal from './components/CompanyDetailsModal';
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
  const [selectedCompany, setSelectedCompany] =
    useState<Company | null>(null);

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

  const handleCompanyClick = (company: Company) => {
    setSelectedCompany(company);
  };

  const handleCloseModal = () => {
    setSelectedCompany(null);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#FFFDF5] text-[#292719]">
      <Navbar />

      <main>
        {/* Hero Search Connected to Main Search */}
        <Hero onSearch={setQuery} />

        {!loading && !error && (
          <AnalyticsDashboard companies={companies} />
        )}

        <section
          id="search"
          className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[#FFF3B0]/30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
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

            {loading && <LoadingState />}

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

                {results.length > 0 ? (
                  <CompanyList
                    companies={results}
                    totalCompanies={companies.length}
                    isSearching={false}
                    searchQuery={query}
                    onCompanyClick={handleCompanyClick}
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

      {selectedCompany && (
        <CompanyDetailsModal
          company={selectedCompany}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;
