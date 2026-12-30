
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
