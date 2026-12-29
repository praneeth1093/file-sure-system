
import Papa from 'papaparse';
import type { Company } from '../types/company';

export function parseCompaniesCSV(csvText: string): Company[] {
  const result = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim(),
  });

  if (result.errors.length > 0) {
    console.warn('CSV parsing warnings:', result.errors);
  }

  return result.data
    .filter((row) => row.company_number && row.name)
    .map((row) => ({
      company_number: row.company_number.trim(),
      name: row.name.trim(),
      old_name: row.old_name?.trim() || '',
      state: row.state?.trim() || 'Unknown',
      incorporated: row.incorporated?.trim() || '',
      status: row.status?.trim() || 'Unknown',
      paid_up_capital_inr: Number(row.paid_up_capital_inr) || 0,
    }));
}
