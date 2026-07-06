import { Colors } from '@/constants/theme';
import { animeThemeService } from '@/services/anime-theme.service';
import { AnimeTheme } from '@/types/anime-theme';
import { useLiveQuery } from 'drizzle-orm/expo-sqlite';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type ThemeKey = keyof typeof Colors;

type AnimeThemeContextValue = {
  animeThemeKey: string,
  changeAnimeTheme: (id: number) => void 
};

const DEFAULT_THEME: ThemeKey = 'dbz';

const AnimeThemeContext = createContext<AnimeThemeContextValue | undefined>(undefined);

export function AnimeThemeProvider({ children }: { children: ReactNode }) {
  const [animeThemeKey, setAnimeThemeKey] = useState(DEFAULT_THEME)
  const {data}: {data: AnimeTheme[]} = useLiveQuery(animeThemeService.getActiveTheme())

  useEffect(() => {
    if(data && data[0]) {
      setAnimeThemeKey(data[0].code)
    }
    console.log(data)
  }, [data])

  const changeAnimeTheme = async (id: number) => {
  }

  const value = {
    animeThemeKey,
    changeAnimeTheme
  }

  return <AnimeThemeContext.Provider value={value}>{children}</AnimeThemeContext.Provider>;
}

export function useAnimeTheme() {
  const context = useContext(AnimeThemeContext);
  if (context === undefined) {
    throw new Error('useAnimeTheme deve essere usato dentro un <AnimeThemeProvider>');
  }
  return context;
}
