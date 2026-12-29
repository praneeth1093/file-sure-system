
import type { Company } from '../types/company';
import { parseCompaniesCSV } from '../utils/csvParser';

const COMPANIES_CSV_PATH = '/data/companies.csv';

export async function fetchCompanies(): Promise<Company[]> {
  try {
    const response = await fetch(COMPANIES_CSV_PATH);

    if (!response.ok) {
      throw new Error(
        `Failed to load company data: ${response.status} ${response.statusText}`
      );
    }

    const csvText = await response.text();
    const companies = parseCompaniesCSV(csvText);

    if (companies.length === 0) {
      throw new Error('No company records were found in the CSV file.');
    }

    return companies;
  } catch (error) {
    console.error('Company data loading error:', error);

    throw new Error(
      error instanceof Error
        ? error.message
        : 'An unexpected error occurred while loading company data.'
    );
  }
}
