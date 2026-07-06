import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator';
import { useDrizzleStudio } from 'expo-drizzle-studio-plugin';
import { DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import migrations from "../../drizzle/migrations";
import useSeeder from '@/hooks/use-seeder';
import { AnimeThemeProvider } from '@/contexts/anime-theme-context';
import { db, expoSyncDb } from '@/db/client/client';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const { success, error } = useMigrations(db, migrations);
  const { success: seeded, error: seederError } = useSeeder(db, success)
  useDrizzleStudio(expoSyncDb);
  
  return (
    <AnimeThemeProvider>
      <ThemeProvider value={DefaultTheme}>
        <AnimatedSplashOverlay />
        <AppTabs />
      </ThemeProvider>
    </AnimeThemeProvider>
  );
}
