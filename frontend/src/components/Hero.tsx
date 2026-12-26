import { ButtonLink } from './ui/Button';
import { formatPrice, getPrice } from '../lib/pricing';

const MOMENTS = [
  { src: '/images/moment-drawing.webp', alt: 'A child holding marker pens beside a TV guard with drawings on it', caption: 'Drawing on the screen' },
  { src: '/images/moment-toys.webp', alt: 'A ball, foam darts and a remote hitting a TV guard', caption: 'Flying toys and remotes' },
  { src: '/images/moment-pets.webp', alt: 'A dog scratching a TV guard with its paw', caption: 'Curious paws' },
];

export function Hero() {
  return (
    <section className="page-width pb-16 pt-8 md:pb-24 md:pt-10">
      <h1 className="text-[clamp(2rem,0.3rem+8.9vw,7.25rem)] font-extrabold leading-[0.95]">
        <span className="block">Let them play.</span>
        <span className="block">The TV is covered.</span>
      </h1>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-12 gap-y-6 md:mt-6">
        <p className="max-w-[46ch] text-xl leading-relaxed text-ink-soft">
          A clear acrylic guard that hangs in front of your LCD or LED TV and takes the hit
          instead. For 32″ to 75″ screens.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <ButtonLink href="#calculator" className="min-h-14 px-8 text-xl">
            Find my price
          </ButtonLink>
          <p className="font-medium">From {formatPrice(getPrice({ size: 32, thickness: 3 }))}</p>
        </div>
      </div>

      <ul className="mt-9 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-[1.25fr_1fr_1fr] md:gap-5">
        {MOMENTS.map((moment, index) => (
          <li key={moment.src} className={index === 0 ? 'col-span-2 md:col-span-1' : undefined}>
            <img
              src={moment.src}
              alt={moment.alt}
              width={480}
              height={480}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              className={`h-56 w-full rounded-[1.75rem] object-cover md:h-80 ${index === 0 ? 'h-72 object-[50%_35%]' : ''}`}
            />
            <p className="mt-2.5 px-1 font-display text-lg font-semibold leading-tight md:text-xl">
              {moment.caption}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
