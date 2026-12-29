
import {
  ArrowRight,
  Search,
  ShieldCheck,
  Building2,
  Sparkles,
  FileSearch,
} from 'lucide-react';

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#FFFDF5] via-[#FFF9DB] to-[#FFF3B0] px-5 pb-20 pt-36 sm:px-8 sm:pb-28 sm:pt-44"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-[#F5E7A1]/50 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/80 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

        {/* Left Content */}
        <div className="text-center lg:text-left">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E6C84A]/40 bg-white/70 px-4 py-2 shadow-sm backdrop-blur-xl">
            <Sparkles size={15} className="text-[#C6A62B]" />
            <span className="text-xs font-bold tracking-wider text-[#8A7425]">
              SMART COMPANY INTELLIGENCE
            </span>
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-[#292719] sm:text-5xl lg:text-6xl">
            Find Companies.
            <br />
            Discover
            <span className="relative ml-2 inline-block text-[#C6A62B]">
              Confidence.
              <span className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-[#E6C84A]/30" />
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-[#77715D] sm:text-lg lg:mx-0">
            Explore company records with intelligent search.
            Find businesses using company names, previous names,
            or Corporate Identification Numbers.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">

            <a
              href="#search"
              className="yellow-glow inline-flex items-center justify-center gap-3 rounded-xl bg-[#E6C84A] px-7 py-4 text-sm font-bold text-[#292719] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C]"
            >
              <Search size={18} />
              Explore Companies
              <ArrowRight size={17} />
            </a>

            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E6C84A]/50 bg-white/70 px-7 py-4 text-sm font-bold text-[#665A32] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Learn More
              <ArrowRight size={16} />
            </a>

          </div>

          {/* Trust Indicators */}
          <div className="mt-10 flex flex-wrap justify-center gap-6 lg:justify-start">
            <div className="flex items-center gap-2 text-xs font-medium text-[#77715D]">
              <ShieldCheck size={17} className="text-[#B39727]" />
              Intelligent Search
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-[#77715D]">
              <Building2 size={17} className="text-[#B39727]" />
              Company Records
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative mx-auto w-full max-w-lg">

          {/* Main Glass Card */}
          <div className="glass-panel relative rounded-[30px] p-6 sm:p-8">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A19569]">
                  Company Intelligence
                </p>
                <h2 className="mt-2 text-xl font-bold text-[#292719]">
                  Explore Records
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF3B0] text-[#A68A1D]">
                <FileSearch size={25} />
              </div>
            </div>

            {/* Search Preview */}
            <div className="mt-8 rounded-2xl border border-[#E6C84A]/30 bg-white/80 p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <Search size={20} className="text-[#B39727]" />
                <span className="text-sm text-[#A19569]">
                  Search company name or CIN...
                </span>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="mt-5 grid grid-cols-2 gap-4">

              <div className="rounded-2xl border border-[#E6C84A]/20 bg-white/65 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#A68A1D]">
                  <Building2 size={20} />
                </div>
                <p className="text-sm font-bold text-[#292719]">
                  Company Search
                </p>
                <p className="mt-1 text-xs text-[#8B8267]">
                  Find company records
                </p>
              </div>

              <div className="rounded-2xl border border-[#E6C84A]/20 bg-white/65 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#A68A1D]">
                  <ShieldCheck size={20} />
                </div>
                <p className="text-sm font-bold text-[#292719]">
                  Smart Filters
                </p>
                <p className="mt-1 text-xs text-[#8B8267]">
                  Refine your results
                </p>
              </div>

            </div>

            {/* Bottom Status */}
            <div className="mt-5 flex items-center justify-between rounded-xl bg-[#FFF9DB] px-4 py-3">
              <span className="text-xs font-semibold text-[#82702D]">
                Search experience
              </span>
              <span className="flex items-center gap-2 text-xs font-bold text-[#9B811D]">
                <span className="h-2 w-2 rounded-full bg-[#D6B632]" />
                Ready to explore
              </span>
            </div>
          </div>

          {/* Floating Decoration */}
          <div className="absolute -right-4 -top-5 hidden rounded-2xl border border-white/80 bg-white/80 p-4 shadow-xl backdrop-blur-xl sm:block">
            <Sparkles size={23} className="text-[#C6A62B]" />
          </div>

          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/80 bg-white/80 p-4 shadow-xl backdrop-blur-xl sm:block">
            <ShieldCheck size={24} className="text-[#B39727]" />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
