import { Mail, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { ButtonLink } from './ui/Button';
import { WhatsAppIcon } from './ui/WhatsAppIcon';
import { COUNTRY_CODE, EMAIL, PHONE_NUMBER, WHATSAPP_NUMBER } from '../lib/contact';
import { GENERAL_ENQUIRY_URL } from '../lib/whatsapp';

const CONTACT_LINK = 'inline-flex min-h-11 items-center gap-3 font-medium underline-offset-4 hover:underline';

export function Footer() {
  return (
    <footer id="contact" className="bg-wall">
      <div className="page-width py-16 md:py-20">
        <div className="grid gap-x-16 gap-y-10 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <h2 className="section-title">Not sure which one? Ask us.</h2>
            <ButtonLink
              href={GENERAL_ENQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              className="mt-7 min-h-14 px-7 text-xl"
            >
              <WhatsAppIcon />
              WhatsApp {WHATSAPP_NUMBER}
            </ButtonLink>
            <ul className="mt-5">
              <li>
                <a href={`tel:+${COUNTRY_CODE}${PHONE_NUMBER}`} className={CONTACT_LINK}>
                  <Phone size={20} aria-hidden="true" />
                  {PHONE_NUMBER}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className={CONTACT_LINK}>
                  <Mail size={20} aria-hidden="true" />
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>

          <img
            src="/images/card.webp"
            alt="SafeView Acrylics business card"
            loading="lazy"
            width={1600}
            height={941}
            className="h-auto w-full max-w-md rounded-xl"
          />
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <Logo />
          <p className="text-base">© {new Date().getFullYear()} SafeView Acrylics</p>
        </div>
      </div>
    </footer>
  );
}
