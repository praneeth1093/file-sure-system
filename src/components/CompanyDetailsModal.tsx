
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
