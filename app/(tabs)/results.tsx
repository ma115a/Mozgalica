import React, { useState, useCallback } from 'react';
import { StyleSheet, View, FlatList, Pressable, Text, TextInput, Modal, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { database, Score } from '@/db/database';
import { useLocalization } from '@/hooks/use-localization';
import { useTheme } from '@/hooks/use-theme';

const GAMES = ['memory_game', 'tic_tac_toe', 'math_quiz', 'sudoku'];

const getGameIcon = (game: string) => {
    switch (game) {
        case 'memory_game':
            return 'cards-outline';
        case 'tic_tac_toe':
            return 'close-octagon-outline';
        case 'math_quiz':
            return 'calculator-variant-outline';
        case 'sudoku':
            return 'grid';
        default:
            return 'help-circle-outline';
    }
};

const formatDateWithTime = (isoString: string) => {
    const date = new Date(isoString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-indexed
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${day}-${month}-${year} ${hours}:${minutes}`;
};

export default function ResultsScreen() {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { t } = useLocalization();
    const [scores, setScores] = useState<Score[]>([]);
    const [searchUser, setSearchUser] = useState('');
    const [searchGame, setSearchGame] = useState('');
    const [modalVisible, setModalVisible] = useState(false);

    const loadScores = useCallback(() => {
        database.getScores(searchGame, searchUser)
            .then(setScores)
            .catch(err => console.error('Failed to load scores', err));
    }, [searchGame, searchUser]);

    useFocusEffect(
        useCallback(() => {
            loadScores();
        }, [loadScores])
    );

    const renderItem = ({ item }: { item: Score }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <MaterialCommunityIcons name={getGameIcon(item.game) as any} size={24} color={theme.colors.primary} />
                <Text style={styles.gameName}>{t(item.game as any)}</Text>
            </View>
            <View style={styles.cardBody}>
                <Text style={styles.username}>{item.username}</Text>
                <Text style={styles.score}>{`${t('score')}: ${item.score}`}</Text>
            </View>
            <Text style={styles.date}>{formatDateWithTime(item.date)}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>
                        <TouchableOpacity onPress={() => setSearchGame('')} style={styles.radioItemContainer}>
                            <Text style={styles.radioText}>{t('all_games')}</Text>
                            <View style={[styles.radio, searchGame === '' && styles.radioActive]} />
                        </TouchableOpacity>
                        {GAMES.map(game => (
                            <TouchableOpacity key={game} onPress={() => setSearchGame(game)} style={styles.radioItemContainer}>
                                <Text style={styles.radioText}>{t(game as any)}</Text>
                                <View style={[styles.radio, searchGame === game && styles.radioActive]} />
                            </TouchableOpacity>
                        ))}
                        <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.closeButton}>
                            <Text style={styles.closeButtonText}>{t('close')}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            <View style={styles.searchContainer}>
                {/* User Search Input */}
                <View style={styles.inputContainer}>
                    <TextInput
                        placeholder={t('search_by_user')}
                        value={searchUser}
                        onChangeText={setSearchUser}
                        style={styles.inputField}
                        placeholderTextColor={theme.colors.outline}
                    />
                </View>

                {/* Game Filter "Input" */}
                <Pressable onPress={() => setModalVisible(true)} style={styles.inputContainer}>
                    <Text
                        style={[styles.inputField, { color: searchGame ? theme.colors.text : theme.colors.outline }]}
                        numberOfLines={1}
                    >
                        {searchGame ? t(searchGame as any) : t('search_by_game')}
                    </Text>
                </Pressable>
            </View>
            <FlatList
                data={scores}
                keyExtractor={(item) => item.id!.toString()}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={<Text style={styles.emptyText}>{t('no_scores')}</Text>}
            />
        </SafeAreaView>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    searchContainer: {
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    inputContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: theme.colors.border,
        height: 50, // Set a fixed height for consistency
    },
    inputField: {
        flex: 1,
        paddingHorizontal: 12,
        fontSize: 16,
        color: theme.colors.text,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContainer: {
        padding: 20,
        margin: 20,
        borderRadius: 8,
        backgroundColor: theme.colors.surface,
        width: '80%',
    },
    radioItemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
    },
    radioText: {
        color: theme.colors.text,
        fontSize: 16,
    },
    radio: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: theme.colors.primary,
    },
    radioActive: {
        backgroundColor: theme.colors.primary,
    },
    closeButton: {
        marginTop: 16,
        backgroundColor: theme.colors.primary,
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    closeButtonText: {
        color: theme.colors.background,
        fontSize: 16,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
        fontStyle: 'italic',
        color: theme.colors.text,
    },
    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 16,
    },
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    gameName: {
        marginLeft: 8,
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    cardBody: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    username: {
        fontSize: 16,
        color: theme.colors.text,
    },
    score: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.primary,
    },
    date: {
        fontSize: 12,
        color: theme.colors.outline,
        textAlign: 'right',
    },
});
