import {loadFont as loadCairo} from '@remotion/google-fonts/Cairo';
import {loadFont as loadTajawal} from '@remotion/google-fonts/Tajawal';

export const cairoFont = loadCairo('normal', {
  weights: ['500', '700', '800', '900'],
  subsets: ['arabic', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

export const tajawalFont = loadTajawal('normal', {
  weights: ['400', '500', '700'],
  subsets: ['arabic', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

export const HEADING_FONT = cairoFont.fontFamily;
export const BODY_FONT = tajawalFont.fontFamily;
