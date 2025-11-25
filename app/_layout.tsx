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

export const unstable_settings = {
    initialRouteName: '(tabs)',
};

function RootLayoutNav({ theme, isDark }: { theme: any, isDark: boolean }) {

    const { locale } = useLocalization();
    const [dbInstance, setDbInstance] = useState<SQLite.SQLiteDatabase | null>(null);
    const segment = useSegments();
    console.log(segment)
    // const isGameScreen = segment.includes('game' as never)
    const isGameScreen = false;


    useEffect(() => {
        console.log("Initializing database...");
        database.initDB()
            .then(() => {
                console.log("Database initialized successfully.");
                const db = database.getDB();
                setDbInstance(db);
            })
            .catch((err) => {
                console.error("Database intialization failed", err);
            });
    }, []);


    useDrizzleStudio(dbInstance);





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
