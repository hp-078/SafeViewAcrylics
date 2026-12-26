import { useState } from 'react';
import { Calculator } from '../components/Calculator';
import { FAQ } from '../components/FAQ';
import { Hero } from '../components/Hero';
import { PricingTable } from '../components/PricingTable';
import { ProductShowcase } from '../components/ProductShowcase';
import { WhyProtect } from '../components/WhyProtect';
import type { GuardSelection } from '../lib/pricing';

const DEFAULT_SELECTION: GuardSelection = { size: 55, thickness: 4 };

export function Home() {
  // Shared so that tapping a price in the table fills in the calculator
  const [selection, setSelection] = useState(DEFAULT_SELECTION);

  return (
    <main>
      <Hero />
      <Calculator selection={selection} onSelect={setSelection} />
      <ProductShowcase />
      <WhyProtect />
      <PricingTable onSelect={setSelection} />
      <FAQ />
    </main>
  );
}
