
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
