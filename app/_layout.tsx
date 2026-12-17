import { Stack, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Provider as PaperProvider } from 'react-native-paper'
import 'react-native-reanimated';
import { ThemeProvider, useTheme } from '@/hooks/use-theme'
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Localizationprovider, useLocalization } from '@/hooks/use-localization';
import { database } from '@/db/database';
import { useEffect, useState } from 'react';
import { useDrizzleStudio } from "expo-drizzle-studio-plugin"
import * as SQLite from 'expo-sqlite'
import { UserProvider } from '@/hooks/use-user';
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
    initialRouteName: '(tabs)',
};

function RootLayoutNav({ theme, isDark }: { theme: any, isDark: boolean }) {

    const { locale } = useLocalization();
    const [dbInstance, setDbInstance] = useState<SQLite.SQLiteDatabase | null>(null);
    const [isReady, setIsReady] = useState(false);
    const segment = useSegments();
    
    // const isGameScreen = segment.includes('game' as never)
    const isGameScreen = false;


    useEffect(() => {
        async function prepare() {
            try {
                console.log("Initializing database with timeout...");
                // Add a 5-second timeout to DB init to avoid hanging forever on slow Yocto systems
                const dbPromise = database.initDB();
                const timeoutPromise = new Promise((_, reject) => 
                    setTimeout(() => reject(new Error("DB Init Timeout")), 5000)
                );

                await Promise.race([dbPromise, timeoutPromise]);
                
                console.log("Database initialized successfully.");
                const db = database.getDB();
                setDbInstance(db);
            } catch (e) {
                console.warn("Initialization or DB error:", e);
                // We still set ready even on error so the UI can attempt to show something
            } finally {
                setIsReady(true);
            }
        }

        prepare();
    }, []);

    useEffect(() => {
        if (isReady) {
            SplashScreen.hideAsync();
        }
    }, [isReady]);

    useDrizzleStudio(dbInstance);

    if (!isReady) {
        return null;
    }





    return (
        <SafeAreaView edges={isGameScreen ? ['right', 'bottom', 'left'] : ['top', 'right', 'bottom', 'left']} style={{ flex: 1, backgroundColor: theme.colors.background }} key={locale}>
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
            </Stack>
            <StatusBar style={isDark ? 'light' : 'dark'} />
        </SafeAreaView>
    )
}

function RootLayoutContent() {
    const { theme, isDark } = useTheme()

    return (
        <PaperProvider theme={theme}>
            <RootLayoutNav theme={theme} isDark={isDark} />
        </PaperProvider>
    )
}

export default function RootLayout() {
    return (
        <Localizationprovider>
            <UserProvider>
                <ThemeProvider>
                    <RootLayoutContent />
                </ThemeProvider>
            </UserProvider>
        </Localizationprovider>
    );
}
