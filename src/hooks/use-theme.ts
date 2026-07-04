/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors } from '@/constants/theme';
import { useAnimeTheme } from '@/contexts/anime-theme-context';

export function useTheme() {
  const {animeThemeKey} = useAnimeTheme()

  return Colors["dbz"];
}
