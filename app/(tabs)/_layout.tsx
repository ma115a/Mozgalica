import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from 'react-native-paper';
import { useLocalization } from '@/hooks/use-localization';

export default function TabLayout() {



    const { t } = useLocalization();
    const theme = useTheme()
    return (
        <Tabs screenOptions={{
            tabBarStyle: {
                backgroundColor: theme.colors.background
            },
            headerShown: false,
            tabBarActiveTintColor: theme.colors.primary,
            tabBarInactiveTintColor: theme.colors.onSurface
        }}>
            <Tabs.Screen name="index" options={{
                title: t('games'),
                tabBarIcon: ({ color, size }) => (
                    <MaterialCommunityIcons name='gamepad-variant' size={size} color={color} />
                )
            }} />
            <Tabs.Screen name="results" options={{
                title: t('results'),
                tabBarIcon: ({ color, size }) => (
                    <MaterialCommunityIcons name='poll' size={size} color={color} />
                )
            }} />
            <Tabs.Screen name="settings" options={{
                title: t('settings'),
                tabBarIcon: ({ color, size }) => (
                    <MaterialCommunityIcons name='cog' size={size} color={color} />
                )
            }} />
        </Tabs>
    );
}
