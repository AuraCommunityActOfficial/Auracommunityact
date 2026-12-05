import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="bg-[#F8FAFC] py-20 sm:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-mono-code text-sm font-semibold text-[#0866D9] mb-3">
          ERROR 404
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#111827] tracking-tight mb-4">
          Page not found
        </h1>
        <p className="text-base text-[#64748B] leading-relaxed max-w-xl mx-auto mb-10">
          The page you are looking for may have been moved, renamed, or does not exist on Aura Community ACT.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-12">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/contact/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-[#E5E7EB] bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[#1F2937] text-sm font-semibold transition-colors"
          >
            <span>Contact Support</span>
            <ArrowRight className="w-4 h-4 text-[#0866D9]" aria-hidden="true" />
          </Link>
        </div>

        <nav aria-label="Helpful Pages" className="pt-8 border-t border-[#E5E7EB] flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-[#64748B]">
          <Link to="/about/" className="hover:text-[#0866D9] transition-colors">
            About Us
          </Link>
          <Link to="/projects/" className="hover:text-[#0866D9] transition-colors">
            Our Projects
          </Link>
          <Link to="/services/" className="hover:text-[#0866D9] transition-colors">
            Services
          </Link>
          <Link to="/privacy-policy/" className="hover:text-[#0866D9] transition-colors">
            Privacy Policy
          </Link>
          <Link to="/terms-of-use/" className="hover:text-[#0866D9] transition-colors">
            Terms of Use
          </Link>
        </nav>
      </div>
    </section>
  );
}
