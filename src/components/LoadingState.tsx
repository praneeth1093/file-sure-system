
import { Building2, LoaderCircle, Sparkles } from 'lucide-react';

function LoadingState() {
  return (
    <div className="glass-panel mx-auto flex max-w-3xl flex-col items-center rounded-[28px] px-6 py-16 text-center sm:px-12">

      {/* Animated Icon */}
      <div className="relative mb-7">
        <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-[#FFF3B0] text-[#A68A1D] shadow-lg shadow-yellow-200/40">
          <Building2 size={42} strokeWidth={1.6} />
        </div>

        <div className="absolute -bottom-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#FFFDF5] bg-[#E6C84A] text-white">
          <LoaderCircle size={21} className="animate-spin" />
        </div>
      </div>

      {/* Loading Message */}
      <div className="flex items-center gap-2">
        <Sparkles size={16} className="text-[#B39727]" />
        <span className="text-xs font-bold uppercase tracking-[2px] text-[#A68A1D]">
          Please wait
        </span>
      </div>

      <h2 className="mt-4 text-2xl font-extrabold text-[#292719] sm:text-3xl">
        Loading Company Records
      </h2>

      <p className="mt-3 max-w-md text-sm leading-7 text-[#77715D]">
        We're preparing the company database for you.
        This will only take a moment.
      </p>

      {/* Animated Progress Bar */}
      <div className="mt-8 h-2 w-full max-w-xs overflow-hidden rounded-full bg-[#FFF3B0]">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-[#D6B632]" />
      </div>

      <p className="mt-4 text-xs font-medium text-[#A19569]">
        Fetching and processing records...
      </p>

    </div>
  );
}

export default LoadingState;
