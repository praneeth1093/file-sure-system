
import { Building2, Search, Sparkles } from 'lucide-react';
import type { Company } from '../types/company';
import CompanyCard from './CompanyCard';

interface CompanyListProps {
  companies: Company[];
  totalCompanies: number;
  isSearching: boolean;
  searchQuery: string;
  onCompanyClick: (company: Company) => void;
}

function CompanyList({
  companies,
  totalCompanies,
  isSearching,
  searchQuery,
  onCompanyClick,
}: CompanyListProps) {
  return (
    <section className="w-full">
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

      {isSearching && (
        <div className="mb-5 flex items-center gap-2 text-xs font-medium text-[#A68A1D]">
          <Search size={14} className="animate-pulse" />
          Updating search results...
        </div>
      )}

      {companies.length > 0 && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {companies.map((company) => (
            <CompanyCard
              key={company.company_number}
              company={company}
              searchQuery={searchQuery}
              onClick={onCompanyClick}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default CompanyList;
