const RISKS = [
  { src: '/images/moment-cleaning.webp', alt: 'Hands spraying and wiping a TV guard with a cloth', title: 'Cleaning day', text: 'Liquid stays on the guard, away from the screen.' },
  { src: '/images/moment-moving.webp', alt: 'A hammer resting against a TV guard next to a moving box', title: 'Moving house', text: 'Bumps and knocks land on acrylic first.' },
  { src: '/images/moment-wear.webp', alt: 'A magnifying glass comparing a scratched surface with a clear one', title: 'Everyday wear', text: 'Years of small scratches never reach the TV.' },
];

export function WhyProtect() {
  return (
    <section id="why-protect" className="bg-night text-cream">
      <div className="page-width py-16 md:py-24">
        <h2 className="section-title max-w-[16ch]">It handles the grown-up accidents too</h2>
        <ul className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-6">
          {RISKS.map((risk) => (
            <li key={risk.src} className="grid grid-cols-[7.5rem_1fr] items-center gap-5 md:block">
              <img
                src={risk.src}
                alt={risk.alt}
                loading="lazy"
                width={500}
                height={500}
                className="aspect-square w-full rounded-[1.5rem] object-cover md:aspect-[4/3]"
              />
              <div className="md:mt-5">
                <h3 className="text-2xl md:text-3xl">{risk.title}</h3>
                <p className="mt-1.5 max-w-[32ch] leading-relaxed text-cream/85">{risk.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
