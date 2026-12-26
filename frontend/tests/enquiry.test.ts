import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  formatPrice,
  getPrice,
  getRecommendedThickness,
  getScreenSizeCm,
  TV_SIZES,
} from '../src/lib/pricing.ts';
import { buildEnquiryMessage, buildWhatsAppUrl, GENERAL_ENQUIRY_URL } from '../src/lib/whatsapp.ts';

test('charges the listed price for every size and thickness', () => {
  const threeMm = TV_SIZES.map((size) => getPrice({ size, thickness: 3 }));
  const fourMm = TV_SIZES.map((size) => getPrice({ size, thickness: 4 }));

  assert.deepEqual(threeMm, [1200, 2100, 3000, 3500, 5200, 7500]);
  assert.deepEqual(fourMm, [1400, 2400, 3500, 4000, 6000, 8000]);
});

test('recommends 3 mm up to 43 inches and 4 mm above', () => {
  assert.deepEqual(TV_SIZES.map(getRecommendedThickness), [3, 3, 4, 4, 4, 4]);
});

test('formats prices in rupees with a thousands separator', () => {
  assert.equal(formatPrice(4000), '₹4,000');
});

test('gives the real dimensions of a 55 inch 16:9 screen', () => {
  assert.deepEqual(getScreenSizeCm(55), { width: 122, height: 68 });
});

test('puts the chosen size, thickness, price and location in the enquiry', () => {
  const message = buildEnquiryMessage({ size: 55, thickness: 4 }, '  Surat ');

  assert.match(message, /TV Size: 55"\nThickness: 4 mm\nPrice: ₹4000\nLocation: Surat\n/);
});

test('says the location was not provided when it is blank', () => {
  assert.match(buildEnquiryMessage({ size: 32, thickness: 3 }, '   '), /Location: Not Provided/);
});

test('keeps special characters in the message when building the WhatsApp link', () => {
  const message = 'Flat 4 & 5, "Sai" #2\nSurat';
  const url = new URL(buildWhatsAppUrl(message));

  assert.equal(url.origin + url.pathname, 'https://wa.me/918866604889');
  assert.equal(url.searchParams.get('text'), message);
});

test('opens the general enquiry on the WhatsApp number', () => {
  assert.ok(GENERAL_ENQUIRY_URL.startsWith('https://wa.me/918866604889?text=Hello'));
});
