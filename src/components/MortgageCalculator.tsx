import React, { useState } from 'react';
import { Calculator, DollarSign, Sparkles, Percent, Shield, ArrowRight, MessageCircle } from 'lucide-react';
import { AGENT_RISHI } from '../data/agent';

interface MortgageCalculatorProps {
  onOpenAiReceptionist: () => void;
}

export const MortgageCalculator: React.FC<MortgageCalculatorProps> = ({
  onOpenAiReceptionist,
}) => {
  const [homePrice, setHomePrice] = useState<number>(12500000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(25);
  const [interestRate, setInterestRate] = useState<number>(6.25);
  const [loanTermYears, setLoanTermYears] = useState<number>(30);

  // Calculations
  const downPaymentAmount = (homePrice * downPaymentPercent) / 100;
  const loanAmount = homePrice - downPaymentAmount;

  const monthlyInterestRate = interestRate / 100 / 12;
  const numberOfPayments = loanTermYears * 12;

  const monthlyPrincipalInterest =
    monthlyInterestRate === 0
      ? loanAmount / numberOfPayments
      : (loanAmount *
          (monthlyInterestRate *
            Math.pow(1 + monthlyInterestRate, numberOfPayments))) /
        (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);

  // California standard estimated property tax ~1.15% annually
  const monthlyPropertyTax = (homePrice * 0.0115) / 12;
  // Estimated luxury homeowner hazard & earthquake insurance ~0.35%
  const monthlyInsurance = (homePrice * 0.0035) / 12;
  // Estimated private enclave maintenance / security
  const monthlyMaintenance = 1200;

  const totalMonthlyPayment =
    monthlyPrincipalInterest +
    monthlyPropertyTax +
    monthlyInsurance +
    monthlyMaintenance;

  return (
    <section className="py-16 bg-[#FAF8F5] border-b border-[#EADFCF]" id="calculator-section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2EAE0] border border-[#DFCDB6] text-[#7C5D23] text-xs font-bold uppercase tracking-widest mb-3">
            <Calculator className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Financial Advisory &amp; Planning</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1E1914] font-bold">
            Luxury Mortgage &amp; Cash Flow Simulator
          </h2>
          <p className="text-xs sm:text-sm text-[#7A6A58] mt-2">
            Calculate estimated monthly capital requirements for estates in Santa Monica and Barbara.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="bg-[#FFFDF9] border-2 border-[#DFCDB6] rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Input Controls */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Home Price */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold mb-2">
                  <span className="text-[#4A3B2B]">Target Property Price</span>
                  <span className="font-serif text-lg text-[#8E6B2D]">${homePrice.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={2500000}
                  max={50000000}
                  step={500000}
                  value={homePrice}
                  onChange={(e) => setHomePrice(Number(e.target.value))}
                  className="w-full accent-[#C5A059] bg-[#EFE7DC] h-2 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#8C7D6B] mt-1 font-semibold">
                  <span>$2.5M</span>
                  <span>$25M</span>
                  <span>$50M</span>
                </div>
              </div>

              {/* Down Payment */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold mb-2">
                  <span className="text-[#4A3B2B]">Down Payment ({downPaymentPercent}%)</span>
                  <span className="font-serif text-base text-[#8E6B2D]">
                    ${Math.round(downPaymentAmount).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  {[20, 25, 30, 40, 50].map((pct) => (
                    <button
                      key={pct}
                      onClick={() => setDownPaymentPercent(pct)}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                        downPaymentPercent === pct
                          ? 'bg-[#C5A059] text-white border-[#C5A059]'
                          : 'bg-[#F9F5EE] text-[#554637] border-[#E8DFD3] hover:bg-[#F2EAE0]'
                      }`}
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Interest Rate & Term Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                    <span className="text-[#4A3B2B]">Interest Rate</span>
                    <span className="text-[#8E6B2D]">{interestRate}%</span>
                  </div>
                  <input
                    type="range"
                    min={4.5}
                    max={9.0}
                    step={0.125}
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full accent-[#C5A059] bg-[#EFE7DC] h-2 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4A3B2B] mb-1.5">Loan Term</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setLoanTermYears(30)}
                      className={`flex-1 py-2 text-xs font-bold rounded-lg border ${
                        loanTermYears === 30
                          ? 'bg-[#C5A059] text-white border-[#C5A059]'
                          : 'bg-[#F9F5EE] text-[#554637] border-[#E8DFD3]'
                      }`}
                    >
                      30 Years
                    </button>
                    <button
                      onClick={() => setLoanTermYears(15)}
                      className={`flex-1 py-2 text-xs font-bold rounded-lg border ${
                        loanTermYears === 15
                          ? 'bg-[#C5A059] text-white border-[#C5A059]'
                          : 'bg-[#F9F5EE] text-[#554637] border-[#E8DFD3]'
                      }`}
                    >
                      15 Years
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Results Breakdown Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#FAF5EE] to-[#F5ECE0] border border-[#DFCDB6] rounded-2xl p-6 sm:p-7 shadow-xs">
              <span className="text-[11px] uppercase tracking-wider font-bold text-[#8C7D6B] block">
                Estimated Monthly Outlay
              </span>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-[#2A231C] my-2">
                ${Math.round(totalMonthlyPayment).toLocaleString()}{' '}
                <span className="text-xs font-sans text-[#7A6A58] font-normal">/ month</span>
              </div>

              <div className="space-y-3 py-4 border-y border-[#E2D5C3] text-xs text-[#554637]">
                <div className="flex justify-between items-center">
                  <span>Principal &amp; Interest ({loanTermYears}yr)</span>
                  <strong className="text-[#2A231C]">${Math.round(monthlyPrincipalInterest).toLocaleString()}</strong>
                </div>
                <div className="flex justify-between items-center">
                  <span>California Property Tax (Est. 1.15%)</span>
                  <strong className="text-[#2A231C]">${Math.round(monthlyPropertyTax).toLocaleString()}</strong>
                </div>
                <div className="flex justify-between items-center">
                  <span>Coastal Hazard &amp; Earthquake Ins.</span>
                  <strong className="text-[#2A231C]">${Math.round(monthlyInsurance).toLocaleString()}</strong>
                </div>
                <div className="flex justify-between items-center">
                  <span>Private Security / Enclave Dues</span>
                  <strong className="text-[#2A231C]">${monthlyMaintenance.toLocaleString()}</strong>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <button
                  onClick={onOpenAiReceptionist}
                  className="w-full py-2.5 rounded-xl bg-[#8E6B2D] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#715421] transition-all flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#EFE7DC]" />
                  <span>Ask AI for Homes in This Budget</span>
                </button>
                <a
                  href={`https://wa.me/13108492741?text=Hello%20Rishi,%20I%20am%20looking%20for%20estates%20around%20$${(homePrice/1000000).toFixed(1)}M%20in%20Santa%20Monica%20or%20Barbara.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl bg-[#FFFDF9] border border-[#DFCDB6] text-[#25D366] text-xs font-bold uppercase tracking-wider hover:bg-[#F2EAE0] transition-all flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Discuss Private Financing on WhatsApp</span>
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
