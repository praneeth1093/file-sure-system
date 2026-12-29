
import {
  ShieldCheck,
  ArrowUp,
  Search,
  Building2,
  Info,
  Sparkles,
} from 'lucide-react';

function Footer() {
  return (
    <footer
      id="about"
      className="relative mt-20 overflow-hidden border-t border-[#E6C84A]/25 bg-gradient-to-br from-[#FFF9DB] via-[#FFFDF5] to-[#FFF3B0] px-5 pb-8 pt-16 sm:px-8"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-white/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#F5E7A1]/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Footer Main Content */}
        <div className="grid gap-12 border-b border-[#E6C84A]/25 pb-12 md:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6C84A] text-[#292719] shadow-md shadow-yellow-200">
                <ShieldCheck size={26} />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-[#292719]">
                  File<span className="text-[#C6A62B]">Sure</span>
                </h2>
                <p className="text-[9px] font-bold tracking-[2px] text-[#999071]">
                  COMPANY INTELLIGENCE
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#77715D]">
              Discover company information through intelligent
              search. Explore company names, previous names,
              registration numbers, and business records.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#E6C84A]/30 bg-white/70 px-4 py-2">
              <Sparkles size={14} className="text-[#B39727]" />
              <span className="text-xs font-semibold text-[#8A7425]">
                Smarter Company Discovery
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-[#292719]">
              Quick Navigation
            </h3>

            <div className="flex flex-col gap-4">
              <a
                href="#home"
                className="flex items-center gap-3 text-sm font-medium text-[#77715D] transition-colors hover:text-[#A68A1D]"
              >
                <Building2 size={16} />
                Home
              </a>

              <a
                href="#search"
                className="flex items-center gap-3 text-sm font-medium text-[#77715D] transition-colors hover:text-[#A68A1D]"
              >
                <Search size={16} />
                Company Search
              </a>

              <a
                href="#about"
                className="flex items-center gap-3 text-sm font-medium text-[#77715D] transition-colors hover:text-[#A68A1D]"
              >
                <Info size={16} />
                About FileSure
              </a>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-[#292719]">
              Platform Features
            </h3>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-[#665A32]">
                  Intelligent Search
                </p>
                <p className="mt-1 text-xs leading-6 text-[#8B8267]">
                  Search company names, previous names, and CINs.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#665A32]">
                  Smart Filtering
                </p>
                <p className="mt-1 text-xs leading-6 text-[#8B8267]">
                  Refine records by state and company status.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#665A32]">
                  Company Information
                </p>
                <p className="mt-1 text-xs leading-6 text-[#8B8267]">
                  Explore registration details and paid-up capital.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-5 pt-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-[#8B8267]">
            © {new Date().getFullYear()} FileSure. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E6C84A]/40 bg-white/70 px-4 py-2.5 text-xs font-bold text-[#8A7425] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFF3B0] hover:shadow-md"
          >
            Back to Top
            <ArrowUp size={15} />
          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
