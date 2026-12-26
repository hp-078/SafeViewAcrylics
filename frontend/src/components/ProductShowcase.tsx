const OPTIONS = [
  { thickness: '3 mm', barHeight: 'h-6', text: 'Right for TVs up to 43″. Light, slim and protects well against scratches.' },
  { thickness: '4 mm', barHeight: 'h-8', text: 'Our pick for 50″ and larger, and for busy homes with kids or pets.' },
];

export function ProductShowcase() {
  return (
    <section id="product" className="page-width py-16 md:py-28">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2 lg:items-center">
        <div className="grid grid-cols-2 items-start gap-3 md:gap-5">
          <img
            src="/images/angle3.webp"
            alt="Back of a TV with the guard's black strap running from top to bottom"
            loading="lazy"
            width={512}
            height={768}
            className="aspect-[3/4] w-full rounded-[1.75rem] object-cover"
          />
          <img
            src="/images/angle2.webp"
            alt="Top corner of a TV showing the clear acrylic sheet and its strap"
            loading="lazy"
            width={512}
            height={768}
            className="mt-10 aspect-[3/4] w-full rounded-[1.75rem] object-cover md:mt-16"
          />
        </div>

        <div>
          <h2 className="section-title">Straps on in 2 minutes. No drilling.</h2>
          <p className="mt-5 max-w-[52ch] text-xl leading-relaxed text-ink-soft">
            The guard rests on the top edge of your TV and the straps hold it in place. You don't
            need any tools, and the remote still works through it.
          </p>

          <dl className="mt-10 space-y-7">
            {OPTIONS.map((option) => (
              <div key={option.thickness} className="grid grid-cols-[6.5rem_1fr] items-center gap-5">
                <dt>
                  <span
                    className={`block w-full rounded-md border-2 border-brand bg-acrylic ${option.barHeight}`}
                    aria-hidden="true"
                  />
                  <span className="mt-1.5 block font-display text-2xl font-semibold leading-none">
                    {option.thickness}
                  </span>
                </dt>
                <dd className="max-w-[40ch] leading-relaxed">{option.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
