export const TV_SIZES = [32, 43, 50, 55, 65, 75] as const;
export const THICKNESSES = [3, 4] as const;

export type TvSize = (typeof TV_SIZES)[number];
export type Thickness = (typeof THICKNESSES)[number];

export interface GuardSelection {
  size: TvSize;
  thickness: Thickness;
}

/** Prices in rupees. The calculator and the price table both read from here. */
const PRICES: Record<Thickness, Record<TvSize, number>> = {
  3: { 32: 1200, 43: 2100, 50: 3000, 55: 3500, 65: 5200, 75: 7500 },
  4: { 32: 1400, 43: 2400, 50: 3500, 55: 4000, 65: 6000, 75: 8000 },
};

export const THICKNESS_NAMES: Record<Thickness, string> = {
  3: 'Standard',
  4: 'Heavy duty',
};

/** Largest TV for which the 3 mm guard is the recommended one. */
const LARGEST_SIZE_FOR_3_MM: TvSize = 43;

const CM_PER_INCH = 2.54;
const SCREEN_RATIO = { width: 16, height: 9 };

export function getPrice({ size, thickness }: GuardSelection): number {
  return PRICES[thickness][size];
}

export function getRecommendedThickness(size: TvSize): Thickness {
  return size <= LARGEST_SIZE_FOR_3_MM ? 3 : 4;
}

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString('en-IN')}`;
}

/** Width and height of a 16:9 screen, in whole centimetres. */
export function getScreenSizeCm(size: TvSize): { width: number; height: number } {
  const diagonal = Math.hypot(SCREEN_RATIO.width, SCREEN_RATIO.height);
  const cmPerUnit = (size * CM_PER_INCH) / diagonal;
  return {
    width: Math.round(SCREEN_RATIO.width * cmPerUnit),
    height: Math.round(SCREEN_RATIO.height * cmPerUnit),
  };
}
