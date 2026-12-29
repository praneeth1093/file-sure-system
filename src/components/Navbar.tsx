
import { useState } from 'react';
import {
  Menu,
  X,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Company Search', href: '#search' },
    { label: 'About', href: '#about' },
  ];

  return (
    <header className="fixed top-0 z-50 w-full px-4 pt-4 sm:px-8">
      <nav className="glass-panel mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-5 py-3 sm:px-7">

        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2.5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6C84A] text-[#292719] shadow-md shadow-yellow-200">
            <ShieldCheck size={23} strokeWidth={2.2} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-[#292719]">
              File<span className="text-[#C6A62B]">Sure</span>
            </h1>
            <p className="text-[9px] font-semibold tracking-[2px] text-[#999071]">
              COMPANY INTELLIGENCE
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative text-sm font-semibold text-[#77715D] transition-colors duration-300 hover:text-[#B39727]"
            >
              {link.label}

              <span className="absolute -bottom-2 left-0 h-[2px] w-0 rounded-full bg-[#E6C84A] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#search"
          className="hidden items-center gap-2 rounded-xl bg-[#E6C84A] px-5 py-3 text-sm font-bold text-[#292719] shadow-md shadow-yellow-200/60 transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C] hover:shadow-lg md:inline-flex"
        >
          Get Started
          <ArrowUpRight size={16} />
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6C84A]/30 bg-white/70 text-[#292719] transition hover:bg-[#FFF3B0] md:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="glass-panel mx-auto mt-2 max-w-7xl rounded-2xl p-5 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-[#77715D] transition hover:bg-[#FFF3B0] hover:text-[#292719]"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#search"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#E6C84A] px-4 py-3 text-sm font-bold text-[#292719] transition hover:bg-[#F0D76C]"
            >
              Get Started
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
