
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
  onClick: (company: Company) => void;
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
  onClick,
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
    <article
      role="button"
      tabIndex={0}
      aria-label={`View details for ${company.name}`}
      onClick={() => onClick(company)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onClick(company);
        }
      }}
      className="glass-card group relative cursor-pointer overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#E6C84A] sm:p-6"
    >
      <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-[#FFF3B0]/40 transition-all duration-500 group-hover:scale-150" />

      <div className="relative">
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

        <div className="mt-4 flex items-center justify-between border-t border-[#E6C84A]/20 pt-4">
          <span className="text-[10px] font-medium text-[#A19569]">
            Company Record
          </span>

          <span className="flex items-center gap-1 text-xs font-bold text-[#A68A1D] transition-all duration-300 group-hover:gap-2">
            View Full Details
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </article>
  );
}

export default CompanyCard;
