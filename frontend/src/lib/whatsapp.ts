import { COUNTRY_CODE, WHATSAPP_NUMBER } from './contact.ts';
import { getPrice, type GuardSelection } from './pricing.ts';

const GREETING = `Hello SafeView Acrylics,
*_"Don't Let One Throw Cost You a New TV"_*`;

export function buildEnquiryMessage(selection: GuardSelection, location: string): string {
  return `${GREETING}

I am interested in purchasing a TV Protection Guard.

TV Size: ${selection.size}"
Thickness: ${selection.thickness} mm
Price: ₹${getPrice(selection)}
Location: ${location.trim() || 'Not Provided'}

Please contact me.

Thank You.`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COUNTRY_CODE}${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const GENERAL_ENQUIRY_URL = buildWhatsAppUrl(
  `${GREETING}\n\nI would like to know more about the TV Screen Protection Guard.`,
);
