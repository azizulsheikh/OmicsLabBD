import React from 'react';

export const PartnersSection: React.FC = () => {
  const partners = [
    { name: 'Google Cloud', label: 'Google Cloud' },
    { name: 'Microsoft Azure', label: 'Microsoft Azure' },
    { name: 'Amazon Web Services', label: 'AWS Partner Network' },
    { name: 'Meta Open Source', label: 'Meta AI' },
    { name: 'Stripe Payments', label: 'Stripe' },
    { name: 'IBM Quantum', label: 'IBM Research' }
  ];

  return (
    <section className="py-12 bg-white border-b border-blue-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-xs uppercase font-bold text-slate-400 tracking-wider">
            Who We've Worked With
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-1">
            Trusted by teams & alumni from leading engineering organizations
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-items-center">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center justify-center p-3 w-full max-w-[160px] h-14 rounded-lg bg-slate-50 border border-slate-200/60 text-slate-600 hover:text-slate-900 hover:border-blue-300 hover:bg-blue-50/40 transition-all duration-150"
            >
              <span className="text-xs font-bold tracking-tight text-center">
                {partner.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
