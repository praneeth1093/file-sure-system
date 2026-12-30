
export type CompanyStatus =
  | 'Active'
  | 'Amalgamated'
  | 'Strike Off'
  | 'Under Liquidation';

export interface Company {
  company_number: string;
  name: string;
  old_name: string;
  state: string;
  incorporated: string;
  status: CompanyStatus | string;
  paid_up_capital_inr: number;
}

export interface CompanyFilters {
  states: string[];
  statuses: string[];
  incorporationYear: string;
}

export type SortOption =
  | 'name-asc'
  | 'name-desc'
  | 'newest'
  | 'oldest'
  | 'capital-high'
  | 'capital-low';
