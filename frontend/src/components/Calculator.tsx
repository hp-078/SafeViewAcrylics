import { useState } from 'react';
import { TvToScale } from './TvToScale';
import { ButtonLink } from './ui/Button';
import { WhatsAppIcon } from './ui/WhatsAppIcon';
import {
  formatPrice,
  getPrice,
  getRecommendedThickness,
  getScreenSizeCm,
  THICKNESS_NAMES,
  THICKNESSES,
  TV_SIZES,
  type GuardSelection,
} from '../lib/pricing';
import { buildEnquiryMessage, buildWhatsAppUrl } from '../lib/whatsapp';

interface CalculatorProps {
  selection: GuardSelection;
  onSelect: (selection: GuardSelection) => void;
}

const MAX_LOCATION_LENGTH = 120;
const LARGEST_SIZE = Math.max(...TV_SIZES);

const OPTION =
  'flex cursor-pointer rounded-2xl border-2 border-control-line bg-surface transition-colors hover:border-brand has-checked:border-brand has-checked:bg-brand has-checked:text-on-brand has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-brand';

const LEGEND = 'mb-3 font-display text-xl font-semibold leading-tight';

export function Calculator({ selection, onSelect }: CalculatorProps) {
  const [location, setLocation] = useState('');
  const { size, thickness } = selection;
  const recommended = getRecommendedThickness(size);
  const screen = getScreenSizeCm(size);
  const enquiryUrl = buildWhatsAppUrl(buildEnquiryMessage(selection, location));

  return (
    <section id="calculator" className="bg-wall">
      <div className="page-width grid gap-x-14 gap-y-8 py-14 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <h2 className="section-title">How big is your TV?</h2>
          <div className="mt-5 lg:mt-7">
            <TvToScale size={size} />
          </div>
          <p className="mt-4 text-center font-medium" aria-live="polite" aria-atomic="true">
            A {size}″ screen is about {screen.width} × {screen.height} cm.
            {size !== LARGEST_SIZE && ` The dashed outline is ${LARGEST_SIZE}″.`}
          </p>
        </div>

        <div className="rounded-[2rem] bg-page p-5 sm:p-7">
          <fieldset>
            <legend className={LEGEND}>TV size</legend>
            <div className="grid grid-cols-3 gap-2.5">
              {TV_SIZES.map((option) => (
                <label key={option} className={`${OPTION} h-13 items-center justify-center font-display text-2xl font-semibold`}>
                  <input
                    type="radio"
                    name="tv-size"
                    className="sr-only"
                    value={option}
                    checked={size === option}
                    onChange={() => onSelect({ size: option, thickness: getRecommendedThickness(option) })}
                  />
                  {option}″
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className={LEGEND}>Guard thickness</legend>
            <div className="grid grid-cols-2 gap-2.5">
              {THICKNESSES.map((option) => (
                <label key={option} className={`${OPTION} flex-col px-4 py-3`}>
                  <input
                    type="radio"
                    name="thickness"
                    className="sr-only"
                    value={option}
                    checked={thickness === option}
                    onChange={() => onSelect({ size, thickness: option })}
                  />
                  <span className="font-display text-2xl font-semibold leading-tight">{option} mm</span>
                  <span className="text-base leading-snug">
                    {THICKNESS_NAMES[option]}
                    {option === recommended && <span className="block">Best for {size}″</span>}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-6">
            <label htmlFor="delivery-location" className={`${LEGEND} block`}>
              Your city or area <span className="font-body text-base font-normal text-ink-soft">(optional)</span>
            </label>
            <input
              id="delivery-location"
              type="text"
              autoComplete="address-level2"
              maxLength={MAX_LOCATION_LENGTH}
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="h-13 w-full rounded-2xl border-2 border-control-line bg-surface px-4"
            />
          </div>

          <div className="mt-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
            <p aria-live="polite" aria-atomic="true">
              <span className="block leading-tight text-ink-soft">Estimated price</span>
              <span className="block font-display text-6xl font-bold leading-none tabular-nums">
                {formatPrice(getPrice(selection))}
              </span>
            </p>
            <ButtonLink
              href={enquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              className="min-h-14 flex-auto whitespace-nowrap px-4"
            >
              <WhatsAppIcon />
              Enquire on WhatsApp
            </ButtonLink>
          </div>
          <p className="mt-4 text-base text-ink-soft">
            No payment now. We confirm availability and delivery on WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}
