
import {
  Building2,
  Activity,
  TrendingUp,
  Wallet,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';

import type { Company } from '../types/company';

interface AnalyticsDashboardProps {
  companies: Company[];
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

const AnalyticsDashboard = ({
  companies,
}: AnalyticsDashboardProps) => {
  const totalCompanies = companies.length;

  const activeCompanies = companies.filter(
    (company) => company.status === 'Active'
  ).length;

  const inactiveCompanies = totalCompanies - activeCompanies;

  const totalCapital = companies.reduce(
    (total, company) => total + (Number(company.paid_up_capital_inr) || 0),
    0
  );

  const averageCapital =
    totalCompanies > 0 ? totalCapital / totalCompanies : 0;

  const statusCounts = [
    { name: 'Active', count: companies.filter(c => c.status === 'Active').length },
    { name: 'Amalgamated', count: companies.filter(c => c.status === 'Amalgamated').length },
    { name: 'Strike Off', count: companies.filter(c => c.status === 'Strike Off').length },
    { name: 'Under Liquidation', count: companies.filter(c => c.status === 'Under Liquidation').length },
  ];

  const stateCounts = Object.entries(
    companies.reduce<Record<string, number>>((counts, company) => {
      const state = company.state || 'Unknown';
      counts[state] = (counts[state] || 0) + 1;
      return counts;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const stats = [
    {
      title: 'Total Companies',
      value: totalCompanies.toLocaleString('en-IN'),
      description: 'Companies in database',
      icon: Building2,
    },
    {
      title: 'Active Companies',
      value: activeCompanies.toLocaleString('en-IN'),
      description: 'Currently active records',
      icon: Activity,
    },
    {
      title: 'Other Statuses',
      value: inactiveCompanies.toLocaleString('en-IN'),
      description: 'Non-active company records',
      icon: TrendingUp,
    },
    {
      title: 'Total Paid-up Capital',
      value: formatCurrency(totalCapital),
      description: `Average: ${formatCurrency(averageCapital)}`,
      icon: Wallet,
    },
  ];

  return (
    <section id="analytics" className="w-full py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-yellow-200 bg-yellow-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-yellow-800">
              <Activity size={15} />
              Business Intelligence
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
              Company Analytics
            </h2>

            <p className="mt-2 text-sm text-stone-500">
              An overview of company registrations, status and capital.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-yellow-200 bg-white/70 px-4 py-3 text-sm text-stone-600 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Live dataset overview
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="group rounded-2xl border border-yellow-200/70 bg-white/75 p-6 shadow-[0_8px_30px_rgba(130,110,35,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(130,110,35,0.13)]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="rounded-xl bg-yellow-100 p-3 text-yellow-800 transition-colors group-hover:bg-yellow-200">
                    <Icon size={22} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-stone-400"
                  />
                </div>

                <p className="text-sm font-medium text-stone-500">
                  {stat.title}
                </p>

                <h3 className="mt-2 break-words text-2xl font-bold text-stone-900">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-stone-500">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Analytics Panels */}
        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">

          {/* Company Status */}
          <div className="rounded-2xl border border-yellow-200/70 bg-white/75 p-6 shadow-sm backdrop-blur-xl">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-stone-900">
                Company Status Distribution
              </h3>
              <p className="mt-1 text-sm text-stone-500">
                Breakdown of companies by registration status.
              </p>
            </div>

            <div className="space-y-6">
              {statusCounts.map((item) => {
                const percentage =
                  totalCompanies > 0
                    ? (item.count / totalCompanies) * 100
                    : 0;

                return (
                  <div key={item.name}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-stone-700">
                        {item.name}
                      </span>

                      <span className="text-sm font-bold text-stone-900">
                        {item.count.toLocaleString('en-IN')}
                        <span className="ml-2 text-xs font-normal text-stone-500">
                          ({percentage.toFixed(1)}%)
                        </span>
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-yellow-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 transition-all duration-700"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* State Distribution */}
          <div className="rounded-2xl border border-yellow-200/70 bg-white/75 p-6 shadow-sm backdrop-blur-xl">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-stone-900">
                Top States
              </h3>
              <p className="mt-1 text-sm text-stone-500">
                States with the highest number of company records.
              </p>
            </div>

            <div className="space-y-5">
              {stateCounts.map(([state, count], index) => {
                const percentage =
                  totalCompanies > 0
                    ? (count / totalCompanies) * 100
                    : 0;

                return (
                  <div key={state}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-100 text-xs font-bold text-yellow-900">
                          {index + 1}
                        </span>

                        <div className="flex items-center gap-2">
                          <MapPin size={14} className="text-stone-400" />
                          <span className="text-sm font-medium text-stone-700">
                            {state}
                          </span>
                        </div>
                      </div>

                      <span className="text-sm font-bold text-stone-900">
                        {count}
                      </span>
                    </div>

                    <div className="ml-11 h-2 overflow-hidden rounded-full bg-yellow-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-yellow-300 to-yellow-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}

              {stateCounts.length === 0 && (
                <p className="py-8 text-center text-sm text-stone-500">
                  No state information available.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Summary */}
        <div className="mt-7 rounded-2xl border border-yellow-200 bg-gradient-to-r from-yellow-50 via-white to-yellow-100/70 p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-bold text-stone-900">
                Your Company Database at a Glance
              </h3>
              <p className="mt-1 text-sm text-stone-600">
                Analytics calculated from {totalCompanies.toLocaleString('en-IN')} company records.
              </p>
            </div>

            <div className="rounded-xl border border-yellow-200 bg-white/80 px-4 py-3 text-sm font-semibold text-stone-700">
              {totalCompanies > 0
                ? `${((activeCompanies / totalCompanies) * 100).toFixed(1)}% Active`
                : 'No records'}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AnalyticsDashboard;
