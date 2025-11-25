
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useTheme } from "@/hooks/use-theme";
import { useUser } from "@/hooks/use-user";
import { useLocalization } from "@/hooks/use-localization";





export default function Settings() {


    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { user, logout, setTicTacToeSymbol, setTicTacToeDifficulty } = useUser();

    const { t, locale, setLocale } = useLocalization();
    return (

        <View style={styles.container}>


            <View style={styles.section}>
                <Text style={styles.subheader}>{t('settings')}</Text>
                <View style={styles.setting}>
                    <Text style={styles.settingText}>{t('language')}</Text>
                    <View style={styles.segmentedButtons}>
                        <TouchableOpacity
                            style={[styles.button, locale === 'en' && styles.activeButton]}
                            onPress={() => setLocale('en')}
                        >
                            <Text style={[styles.buttonText, locale === 'en' && styles.activeButtonText]}>English</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.button, locale === 'sr' && styles.activeButton]}
                            onPress={() => setLocale('sr')}
                        >
                            <Text style={[styles.buttonText, locale === 'sr' && styles.activeButtonText]}>Srpski</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>


            <View style={styles.divider} />

            {user && (
                <View style={styles.section}>
                    <Text style={styles.subheader}>{t('tic_tac_toe')}</Text>
                    <View style={styles.setting}>
                        <Text style={styles.settingText}>{t('tic_tac_toe_symbol')}</Text>
                        <View style={styles.segmentedButtons}>
                            <TouchableOpacity
                                style={[styles.button, user.tic_tac_toe_symbol === 'X' && styles.activeButton]}
                                onPress={() => setTicTacToeSymbol('X')}
                            >
                                <Text style={[styles.buttonText, user.tic_tac_toe_symbol === 'X' && styles.activeButtonText]}>X</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.button, user.tic_tac_toe_symbol === 'O' && styles.activeButton]}
                                onPress={() => setTicTacToeSymbol('O')}
                            >
                                <Text style={[styles.buttonText, user.tic_tac_toe_symbol === 'O' && styles.activeButtonText]}>O</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.setting}>
                        <Text style={styles.settingText}>{t('tic_tac_toe_difficulty')}</Text>
                        <View style={styles.segmentedButtons}>
                            <TouchableOpacity
                                style={[styles.button, user.tic_tac_toe_difficulty === 'easy' && styles.activeButton]}
                                onPress={() => setTicTacToeDifficulty('easy')}
                            >
                                <Text style={[styles.buttonText, user.tic_tac_toe_difficulty === 'easy' && styles.activeButtonText]}>{t('tic_tac_toe_difficulty_easy')}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.button, user.tic_tac_toe_difficulty === 'medium' && styles.activeButton]}
                                onPress={() => setTicTacToeDifficulty('medium')}
                            >
                                <Text style={[styles.buttonText, user.tic_tac_toe_difficulty === 'medium' && styles.activeButtonText]}>{t('tic_tac_toe_difficulty_medium')}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.button, user.tic_tac_toe_difficulty === 'hard' && styles.activeButton]}
                                onPress={() => setTicTacToeDifficulty('hard')}
                            >
                                <Text style={[styles.buttonText, user.tic_tac_toe_difficulty === 'hard' && styles.activeButtonText]}>{t('tic_tac_toe_difficulty_hard')}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            )}
            <View style={styles.divider} />
            {user && (

                <View style={styles.logoutContainer}>
                    <Text style={styles.usernameText}>
                        {t('username')}: {user.username}
                    </Text>
                    <TouchableOpacity style={styles.logoutButton} onPress={logout}>
                        <Text style={styles.logoutButtonText}>{t('logout')}</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    )
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        // backgroundColor: 'red'
    },
    section: {
        padding: 16,
    },
    subheader: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.primary,
        marginBottom: 16,
    },
    setting: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    settingText: {
        fontSize: 16,
        color: theme.colors.text,
    },
    segmentedButtons: {
        flexDirection: 'row',
    },
    button: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        backgroundColor: theme.colors.surface,
        marginHorizontal: 4,
    },
    activeButton: {
        backgroundColor: theme.colors.primary,
    },
    buttonText: {
        color: theme.colors.text,
    },
    activeButtonText: {
        color: theme.colors.background,
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.border,
    },
    logoutContainer: {
        marginTop: 32,
        alignItems: 'center',
    },
    usernameText: {
        marginBottom: 16,
        fontSize: 16,
        color: theme.colors.text,
    },
    logoutButton: {
        width: '80%',
        backgroundColor: theme.colors.primary,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    logoutButtonText: {
        color: theme.colors.background,
        fontSize: 16,
        fontWeight: 'bold',
    },
});
