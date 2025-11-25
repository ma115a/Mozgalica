import { View, Text, Pressable, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';

type ScreenHeaderProps = {
    title: string;
}

export default function ScreenHeader({ title }: ScreenHeaderProps) {
    const router = useRouter();
    const { theme } = useTheme();

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Pressable onPress={() => router.back()} style={styles.backButton}>
                <MaterialCommunityIcons name="chevron-left" size={32} color={theme.colors.onSurface} />
            </Pressable>
            <Text style={[styles.title, { color: theme.colors.onSurface }]}>{title}</Text>
            <View style={styles.placeholder} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        height: 60,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
    },
    backButton: {
        flex: 1,
        alignItems: 'flex-start',
    },
    title: {
        flex: 2,
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    placeholder: {
        flex: 1,
    }
})
