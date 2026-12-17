
import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { AppLogo } from './AppLogo';

export function SplashScreen() {
    const { theme } = useTheme();
    const styles = createStyles(theme);

    return (
        <View style={styles.container}>
            <AppLogo size={128} />
            <ActivityIndicator size="large" color={theme.colors.primary} style={styles.spinner} />
        </View>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.colors.background,
    },
    spinner: {
        marginTop: 24,
    },
});
