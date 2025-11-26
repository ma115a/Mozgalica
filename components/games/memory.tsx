
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, Pressable, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useUser } from '@/hooks/use-user';
import { database } from '@/db/database';
import { AppLogo } from '@/components/AppLogo';
import { useLocalization } from '@/hooks/use-localization';
import { useTheme } from '@/hooks/use-theme';
import { GameEndModal } from '../GameEndModal';
import { useRouter } from 'expo-router'; // Import useRouter

const ICONS = [
    'apple', 'rocket', 'anchor', 'camera', 'car', 'compass', 'crown', 'diamond'
];

type CardType = {
    id: number;
    symbol: string;
};

const generateShuffledDeck = (): CardType[] => {
    const duplicatedIcons = [...ICONS, ...ICONS];
    const shuffled = duplicatedIcons.sort(() => 0.5 - Math.random());
    return shuffled.map((symbol, index) => ({ id: index, symbol }));
};

export default function MemoryGameScreen() {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { user } = useUser();
    const { t } = useLocalization();
    const router = useRouter(); // Initialize useRouter

    const [cards, setCards] = useState<CardType[]>(generateShuffledDeck());
    const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
    const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
    const [moves, setMoves] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [gameResult, setGameResult] = useState<'WIN' | 'LOSS' | 'TIE'>('WIN');

    const resetGame = () => {
        setCards(generateShuffledDeck());
        setFlippedIndices([]);
        setMatchedPairs([]);
        setMoves(0);
        setGameOver(false);
        setModalVisible(false);
        setGameResult('WIN');
    };

    const handleCardPress = (index: number) => {
        if (flippedIndices.length === 2 || flippedIndices.includes(index) || matchedPairs.includes(cards[index].symbol)) {
            return;
        }

        const newFlippedIndices = [...flippedIndices, index];
        setFlippedIndices(newFlippedIndices);

        if (newFlippedIndices.length === 1) {
            setMoves(prev => prev + 1);
        }
    };

    useEffect(() => {
        if (flippedIndices.length === 2) {
            const [firstIndex, secondIndex] = flippedIndices;
            const firstCard = cards[firstIndex];
            const secondCard = cards[secondIndex];

            if (firstCard.symbol === secondCard.symbol) {
                setMatchedPairs(prev => [...prev, firstCard.symbol]);
                setFlippedIndices([]);
            } else {
                const timeout = setTimeout(() => {
                    setFlippedIndices([]);
                }, 1000);
                return () => clearTimeout(timeout);
            }
        }
    }, [flippedIndices, cards]);

    useEffect(() => {
        if (matchedPairs.length === ICONS.length) {
            setGameOver(true);
            setModalVisible(true);
            setGameResult('WIN'); // Set gameResult here
            const score = Math.max(0, 100 - moves);
            if (user?.username) {
                database.addScore({
                    username: user?.username,
                    game: 'memory_game',
                    score,
                    date: new Date().toISOString(),
                });
            }
        }
    }, [matchedPairs]);

    const renderCard = ({ item, index }: { item: CardType, index: number }) => {
        const isFlipped = flippedIndices.includes(index) || matchedPairs.includes(item.symbol);

        return (
            <Pressable onPress={() => handleCardPress(index)} style={styles.cardContainer}>
                <View style={[styles.cardElement, { backgroundColor: isFlipped ? theme.colors.surface : theme.colors.primary }]}>
                    <View style={styles.cardContent}>
                        {isFlipped ? (
                            <MaterialCommunityIcons name={item.symbol as any} size={40} color={theme.colors.onSurface} />
                        ) : (
                            <AppLogo size={40} />
                        )}
                    </View>
                </View>
            </Pressable>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.header}>
                    <Text style={styles.headerText}>{t('moves', { moves: moves })}</Text>
                </View>
                <View style={styles.listContainer}>
                    <FlatList
                        data={cards}
                        renderItem={renderCard}
                        keyExtractor={(item) => item.id.toString()}
                        numColumns={4}
                        contentContainerStyle={styles.list}
                    />
                </View>
            </View>
            <GameEndModal
                visible={modalVisible}
                onDismiss={() => setModalVisible(false)}
                onPlayAgain={resetGame}
                onGoToGames={() => router.push('/games')}
                result={gameResult}
                message={t('moves', { moves: moves })}
            />
        </View>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        // backgroundColor: 'red',
        alignItems: 'center',
        justifyContent: 'center'
    },
    card: {
        backgroundColor: theme.colors.card,
        paddingTop: 10,
        paddingBottom: 30,
        paddingHorizontal: 20,
        borderRadius: 8,
        elevation: 8
    },
    header: {
        padding: 16,
        alignItems: 'center',
    },
    headerText: {
        color: theme.colors.text,
        fontSize: 24,
    },
    list: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: 'green'
    },
    listContainer: {
        height: 'auto',
        width: '100%',

    },
    cardContainer: {
        width: 80,
        height: 80,
        margin: 4,
    },
    cardElement: {
        flex: 1,
        borderRadius: 8,
    },
    cardContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    gameOverContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    gameOverTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    finalScore: {
        fontSize: 24,
        marginVertical: 16,
        color: theme.colors.text,
    },
    playAgainButton: {
        backgroundColor: theme.colors.primary,
        padding: 16,
        borderRadius: 8,
    },
    playAgainButtonText: {
        color: theme.colors.background,
        fontSize: 18,
    },
});
