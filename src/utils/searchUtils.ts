

import Fuse, { type IFuseOptions } from 'fuse.js';
import type { Company } from '../types/company';

const fuseOptions: IFuseOptions<Company> = {
  keys: [
    { name: 'company_number', weight: 0.5 },
    { name: 'name', weight: 0.35 },
    { name: 'old_name', weight: 0.15 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
  minMatchCharLength: 2,
  shouldSort: true,
  includeScore: true,
};

export function createCompanySearch(companies: Company[]) {
  return new Fuse(companies, fuseOptions);
}

export function searchCompanies(
  fuse: Fuse<Company>,
  query: string
): Company[] {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return [];
  }

  return fuse.search(trimmedQuery).map(({ item }) => item);
}
