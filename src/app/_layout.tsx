import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator';
import { useDrizzleStudio } from 'expo-drizzle-studio-plugin';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';
import { db, expoSyncDb } from '../../db/client';
import migrations from "../../drizzle/migrations";
import useSeeder from '../../hooks/useSeeder';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const { success, error } = useMigrations(db, migrations);
  const { success: seeded, error: seederError } = useSeeder(db)
  useDrizzleStudio(expoSyncDb);
  
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <AppTabs />
    </ThemeProvider>
  );
}
