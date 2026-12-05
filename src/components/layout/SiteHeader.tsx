import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, normalizeRoutePath, ORGANIZATION } from '../../data/siteData';

export default function SiteHeader() {
  const { pathname } = useLocation();
  const normalizedPath = normalizeRoutePath(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px] gap-4">
          {/* Brand Logo & Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 group"
            aria-label={`${ORGANIZATION.name} – Home`}
          >
            <img
              src={ORGANIZATION.logoPath}
              alt={`${ORGANIZATION.name} logo`}
              width={32}
              height={32}
              className="w-8 h-8 rounded object-contain shrink-0"
            />
            <span className="font-display font-bold text-base sm:text-[17px] tracking-tight text-[#111827] whitespace-nowrap">
              {ORGANIZATION.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = normalizedPath === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3.5 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-[#0866D9] bg-[#F8FAFC] font-semibold'
                      : 'text-[#1F2937] hover:text-[#0866D9] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact/"
              className="hidden md:inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] text-sm font-semibold whitespace-nowrap transition-colors"
            >
              Get in Touch
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#E5E7EB] text-[#1F2937] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-[#E5E7EB] bg-[#FFFFFF]"
        >
          <nav aria-label="Mobile Navigation" className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = normalizedPath === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`block px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#0866D9] bg-[#F8FAFC] font-semibold'
                      : 'text-[#1F2937] hover:text-[#0866D9] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-3 border-t border-[#E5E7EB]">
              <Link
                to="/contact/"
                className="flex items-center justify-center w-full px-4 py-2.5 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] text-sm font-semibold transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
