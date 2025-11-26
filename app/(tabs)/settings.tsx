
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useTheme } from "@/hooks/use-theme";
import { useUser } from "@/hooks/use-user";
import { useLocalization } from "@/hooks/use-localization";
import { useState } from "react";
import { SettingsOptionModal } from "@/components/SettingsOptionModal";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const SettingRow = ({ label, value, onPress }: { label: string, value: string, onPress: () => void }) => {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    return (
        <TouchableOpacity style={styles.settingRow} onPress={onPress}>
            <Text style={styles.settingText}>{label}</Text>
            <View style={styles.valueContainer}>
                <Text style={styles.settingValue}>{value}</Text>
                <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.onSurfaceVariant} />
            </View>
        </TouchableOpacity>
    );
};

export default function Settings() {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { user, logout, setTicTacToeSymbol, setTicTacToeDifficulty, setSudokuDifficulty } = useUser();
    const { t, locale, setLocale } = useLocalization();

    const [modalVisible, setModalVisible] = useState(false);
    const [modalConfig, setModalConfig] = useState<{ title: string; options: { label: string; value: any; }[]; onSelect: (value: any) => void; } | null>(null);

    const openModal = (config: typeof modalConfig) => {
        setModalConfig(config);
        setModalVisible(true);
    };

    const languageOptions = [
        { label: 'English', value: 'en' },
        { label: 'Srpski', value: 'sr' },
    ];

    const ticTacToeSymbolOptions = [
        { label: 'X', value: 'X' },
        { label: 'O', value: 'O' },
    ];

    const ticTacToeDifficultyOptions = [
        { label: t('tic_tac_toe_difficulty_easy'), value: 'easy' },
        { label: t('tic_tac_toe_difficulty_medium'), value: 'medium' },
        { label: t('tic_tac_toe_difficulty_hard'), value: 'hard' },
    ];

    const sudokuDifficultyOptions = [
        { label: t('sudoku_difficulty_easy'), value: 'easy' },
        { label: t('sudoku_difficulty_medium'), value: 'medium' },
        { label: t('sudoku_difficulty_hard'), value: 'hard' },
        { label: t('sudoku_difficulty_expert'), value: 'expert' },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.section}>
                <Text style={styles.subheader}>{t('settings')}</Text>
                <SettingRow
                    label={t('language')}
                    value={languageOptions.find(o => o.value === locale)?.label || ''}
                    onPress={() => openModal({ title: t('select_language'), options: languageOptions, onSelect: setLocale })}
                />
            </View>

            <View style={styles.divider} />

            {user && (
                <>
                    <View style={styles.section}>
                        <Text style={styles.subheader}>{t('tic_tac_toe')}</Text>
                        <SettingRow
                            label={t('tic_tac_toe_symbol')}
                            value={user.tic_tac_toe_symbol}
                            onPress={() => openModal({ title: t('tic_tac_toe_symbol'), options: ticTacToeSymbolOptions, onSelect: setTicTacToeSymbol })}
                        />
                        <SettingRow
                            label={t('tic_tac_toe_difficulty')}
                            value={ticTacToeDifficultyOptions.find(o => o.value === user.tic_tac_toe_difficulty)?.label || ''}
                            onPress={() => openModal({ title: t('tic_tac_toe_difficulty'), options: ticTacToeDifficultyOptions, onSelect: setTicTacToeDifficulty })}
                        />
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.section}>
                        <Text style={styles.subheader}>{t('sudoku')}</Text>
                        <SettingRow
                            label={t('sudoku_difficulty')}
                            value={sudokuDifficultyOptions.find(o => o.value === user.sudoku_difficulty)?.label || ''}
                            onPress={() => openModal({ title: t('sudoku_difficulty'), options: sudokuDifficultyOptions, onSelect: setSudokuDifficulty })}
                        />
                    </View>
                </>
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

            {modalConfig && (
                <SettingsOptionModal
                    visible={modalVisible}
                    title={modalConfig.title}
                    options={modalConfig.options}
                    onSelect={modalConfig.onSelect}
                    onDismiss={() => setModalVisible(false)}
                />
            )}
        </View>
    )
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    section: {
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    subheader: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.primary,
        marginBottom: 8,
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    settingText: {
        fontSize: 16,
        color: theme.colors.text,
    },
    valueContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    settingValue: {
        fontSize: 16,
        color: theme.colors.onSurfaceVariant,
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.border,
        marginTop: 16,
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
