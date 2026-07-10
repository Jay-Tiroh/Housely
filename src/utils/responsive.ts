import { Dimensions, PixelRatio, Platform } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Calibrate this to your Figma frame size (check your Untitled UI frame dimensions)
const BASE_WIDTH = 414;
const BASE_HEIGHT = 929;

/** Scale a horizontal dimension (widths, horizontal padding/margin) */
export const wp = (size: number): number => {
  return (SCREEN_WIDTH / BASE_WIDTH) * size;
};

/** Scale a vertical dimension (heights, vertical padding/margin) */
export const hp = (size: number): number => {
  return (SCREEN_HEIGHT / BASE_HEIGHT) * size;
};

/**
 * Moderate scale — scales less aggressively than wp/hp.
 * Useful for font sizes and things that shouldn't balloon on tablets.
 * factor 0.5 = 50% of the scaling effect applied. Tune per use case.
 */
export const moderateScale = (size: number, factor = 0.5): number => {
  return size + (wp(size) - size) * factor;
};

/** Font scaling that respects both screen size AND user's OS font-size setting */
export const fontScale = (size: number): number => {
  const scaled = moderateScale(size);
  return scaled * PixelRatio.getFontScale();
};

/** Round to nearest pixel to avoid blurry borders/lines on some Android densities */
export const pixelRound = (size: number): number => {
  return PixelRatio.roundToNearestPixel(size);
};

/** Simple breakpoint check for tablet-vs-phone layout branching */
export const isTablet = (): boolean => {
  const aspectRatio = SCREEN_HEIGHT / SCREEN_WIDTH;
  return SCREEN_WIDTH >= 768 || (SCREEN_WIDTH >= 600 && aspectRatio < 1.6);
};

/** Platform-aware shadow/elevation helper (common responsive pain point) */
export const shadow = (elevation: number) =>
  Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: elevation / 2 },
      shadowOpacity: 0.1 + elevation * 0.02,
      shadowRadius: elevation,
    },
    android: {
      elevation,
    },
  });

export const dimensions = {
  screenWidth: SCREEN_WIDTH,
  screenHeight: SCREEN_HEIGHT,
  baseWidth: BASE_WIDTH,
  baseHeight: BASE_HEIGHT,
};
