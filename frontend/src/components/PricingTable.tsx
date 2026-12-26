import {
  formatPrice,
  getPrice,
  getRecommendedThickness,
  THICKNESS_NAMES,
  THICKNESSES,
  TV_SIZES,
  type GuardSelection,
} from '../lib/pricing';

interface PricingTableProps {
  onSelect: (selection: GuardSelection) => void;
}

export function PricingTable({ onSelect }: PricingTableProps) {
  return (
    <section id="pricing" className="page-width py-16 md:py-28">
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <h2 className="section-title">Every price, up front</h2>
          <p className="mt-5 max-w-[38ch] text-xl leading-relaxed text-ink-soft">
            The filled price is the thickness we recommend for that size. Tap any price to pick
            it, then send your enquiry on WhatsApp.
          </p>
        </div>

        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="align-bottom">
              <th scope="col" className="pb-4 pr-2 font-display text-lg font-semibold">
                TV size
              </th>
              {THICKNESSES.map((thickness) => (
                <th key={thickness} scope="col" className="px-1 pb-4 font-display text-lg font-semibold leading-tight sm:px-3">
                  {thickness} mm
                  <span className="block font-body text-base font-normal text-ink-soft">
                    {THICKNESS_NAMES[thickness]}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TV_SIZES.map((size) => (
              <tr key={size} className="border-t border-line">
                <th scope="row" className="py-3 pr-2 font-display text-3xl font-semibold">
                  {size}″
                </th>
                {THICKNESSES.map((thickness) => {
                  const isRecommended = getRecommendedThickness(size) === thickness;
                  const price = formatPrice(getPrice({ size, thickness }));
                  return (
                    <td key={thickness} className="px-1 py-3 sm:px-3">
                      <a
                        href="#calculator"
                        onClick={() => onSelect({ size, thickness })}
                        aria-label={`${size} inch, ${thickness} mm, ${price}${isRecommended ? ', recommended' : ''}. Pick this guard`}
                        className={`flex h-12 max-w-44 items-center justify-center rounded-full font-display text-xl font-semibold tabular-nums transition-colors sm:text-2xl ${
                          isRecommended
                            ? 'bg-brand text-on-brand hover:bg-ink hover:text-page'
                            : 'hover:bg-wall'
                        }`}
                      >
                        {price}
                      </a>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
