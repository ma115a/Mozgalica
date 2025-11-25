import { Stack, useLocalSearchParams } from 'expo-router'
import { useTheme } from '@/hooks/use-theme';



export default function GameLayout() {
    const { id } = useLocalSearchParams<{ id: string }>();

    const getTitle = () => {
        if (!id) return '';
        return id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    }
    const { theme } = useTheme();
    return <Stack screenOptions={{
        headerShown: false,
        headerStyle: {
            backgroundColor: theme.colors.background,

        },
        headerTintColor: theme.colors.onSurface,
        headerTitleStyle: {
            fontWeight: 'bold'
        }

    }}></Stack>
}
