import React, { useState } from 'react';
import { Calculator, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../lib/seo';

export default function EmiCalculatorPage() {
  const { business } = useApp();
  const [loanAmount, setLoanAmount] = useState(10000000); // 1 Cr illustrative default
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  usePageSeo({
    title: 'EMI & Payment Estimator',
    description: 'Estimate indicative monthly EMI, total interest, and total repayment.',
    canonicalPath: '/emi-calculator',
  });

  const monthlyRate = interestRate / 12 / 100;
  const months = tenureYears * 12;
  const emi =
    monthlyRate === 0
      ? loanAmount / months
      : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);
  const totalRepayment = emi * months;
  const totalInterest = totalRepayment - loanAmount;

  const fmt = (val) =>
    `${business.currencySymbol}${new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 0,
    }).format(Math.round(val))}`;

  return (
    <div className="pt-28 pb-24 bg-[#F8F6F0] min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="border-b border-[#171717]/12 pb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
            Indicative Planning Tool
          </span>
          <h1 className="mt-2 font-serif-display text-4xl sm:text-5xl font-medium">
            Home Loan EMI Estimator
          </h1>
          <p className="mt-2 text-sm text-[#171717]/70 max-w-2xl">
            Calculate an indicative monthly instalment estimate. Results are mathematical
            approximations only and do not constitute a bank offer or loan approval.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 border border-[#171717]/15 bg-white p-7 space-y-6">
            <div>
              <div className="flex justify-between text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                <label htmlFor="emi-loan">Loan Amount</label>
                <span>{fmt(loanAmount)}</span>
              </div>
              <input
                id="emi-loan"
                type="range"
                min={1000000}
                max={100000000}
                step={500000}
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full accent-[#171717]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                <label htmlFor="emi-rate">Annual Interest Rate (%)</label>
                <span>{interestRate}%</span>
              </div>
              <input
                id="emi-rate"
                type="range"
                min={6}
                max={14}
                step={0.1}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full accent-[#171717]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                <label htmlFor="emi-tenure">Loan Tenure (Years)</label>
                <span>{tenureYears} Years</span>
              </div>
              <input
                id="emi-tenure"
                type="range"
                min={5}
                max={30}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full accent-[#171717]"
              />
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#171717] text-[#F8F6F0] p-8 space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A572]">
              <Calculator className="h-4 w-4" />
              Indicative Estimate
            </div>

            <div>
              <p className="text-xs text-[#F8F6F0]/60 uppercase tracking-[0.16em]">
                Estimated Monthly EMI
              </p>
              <p className="font-serif-display text-4xl text-[#C5A572] mt-1">
                {fmt(emi)}
              </p>
            </div>

            <div className="divide-y divide-[#F8F6F0]/12 border-t border-[#F8F6F0]/12 text-xs">
              <div className="py-3 flex justify-between">
                <span className="text-[#F8F6F0]/65">Principal Loan Amount</span>
                <span className="font-semibold">{fmt(loanAmount)}</span>
              </div>
              <div className="py-3 flex justify-between">
                <span className="text-[#F8F6F0]/65">Estimated Total Interest</span>
                <span className="font-semibold">{fmt(totalInterest)}</span>
              </div>
              <div className="py-3 flex justify-between">
                <span className="text-[#F8F6F0]/65">Estimated Total Repayment</span>
                <span className="font-semibold">{fmt(totalRepayment)}</span>
              </div>
            </div>

            <div className="flex items-start gap-2 border border-[#F8F6F0]/15 p-3.5 text-[11px] text-[#F8F6F0]/65 leading-relaxed">
              <Info className="h-4 w-4 text-[#C5A572] shrink-0 mt-0.5" />
              <span>
                Estimate only. Actual EMI, processing fees, stamp duty, registration, and
                taxes depend on lender underwriting and jurisdiction rules.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
