
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Pressable, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useUser } from '@/hooks/use-user';
import { database } from '@/db/database';
import { useLocalization } from '@/hooks/use-localization';
import { findBestMove } from '@/lib/minimax';
import { useTheme } from '@/hooks/use-theme';
import { GameEndModal } from '../GameEndModal';
import { useRouter } from 'expo-router';

type Player = 'X' | 'O';
type Board = (Player | null)[];

const WINNING_COMBINATIONS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6], // diagonals
];

const checkWinner = (board: Board): Player | 'TIE' | null => {
    for (const combination of WINNING_COMBINATIONS) {
        const [a, b, c] = combination;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    if (board.every(cell => cell !== null)) {
        return 'TIE';
    }
    return null;
};

// This function checks for immediate wins or blocks, making for a 'medium' difficulty AI.
const findIntermediateMove = (board: Board, computerSymbol: Player, playerSymbol: Player): number => {
    const emptyIndices = board.map((val, idx) => val === null ? idx : null).filter(val => val !== null) as number[];

    // 1. Check if the computer can win in the next move
    for (const index of emptyIndices) {
        const tempBoard = [...board];
        tempBoard[index] = computerSymbol;
        if (checkWinner(tempBoard) === computerSymbol) {
            return index;
        }
    }

    // 2. Check if the player can win in the next move, and block them
    for (const index of emptyIndices) {
        const tempBoard = [...board];
        tempBoard[index] = playerSymbol;
        if (checkWinner(tempBoard) === playerSymbol) {
            return index;
        }
    }

    // 3. Otherwise, return -1 to indicate no strategic move was found
    return -1;
};

export default function TicTacToeScreen() {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { user } = useUser();
    const { t } = useLocalization();
    const router = useRouter();

    const playerSymbol = user?.tic_tac_toe_symbol || 'X';
    const computerSymbol = playerSymbol === 'X' ? 'O' : 'X';
    const difficulty = user?.tic_tac_toe_difficulty || 'easy';

    const [board, setBoard] = useState<Board>(Array(9).fill(null));
    const [isPlayerTurn, setIsPlayerTurn] = useState(true);
    const [winner, setWinner] = useState<Player | 'TIE' | null>(null);
    const [gameOver, setGameOver] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    const resetGame = () => {
        setBoard(Array(9).fill(null));
        setIsPlayerTurn(true);
        setWinner(null);
        setGameOver(false);
        setModalVisible(false);
    };

    const handlePress = (index: number) => {
        if (board[index] || gameOver || !isPlayerTurn) {
            return;
        }
        const newBoard = [...board];
        newBoard[index] = playerSymbol;
        setBoard(newBoard);
        setIsPlayerTurn(false);
    };

    const saveScore = async (result: 'WIN' | 'TIE' | 'LOSS') => {
        console.log('save score called')
        if (!user) return;
        console.log(user)
        console.log('user exists')
        console.log(result)
        let score = 0;
        if (result === 'WIN') score = 10;
        if (result === 'TIE') score = 5;

        await database.addScore({
            username: user.username,
            game: 'tic_tac_toe',
            score,
            date: new Date().toISOString(),
        });
    };

    useEffect(() => {
        if (gameOver) return; // Prevent effect from running if game is already over

        const winnerResult = checkWinner(board);

        if (winnerResult === 'X' || winnerResult === 'O') {
            // Handle win or loss
            setWinner(winnerResult);
            setGameOver(true);
            saveScore(winnerResult === playerSymbol ? 'WIN' : 'LOSS');
            setModalVisible(true);
        } else if (winnerResult === 'TIE') {
            // Handle tie
            setWinner('TIE');
            setGameOver(true);
            saveScore('TIE');
            setModalVisible(true);
        } else if (!isPlayerTurn) {
            // Game is not over, handle AI turn
            const timeout = setTimeout(() => {
                const emptyIndices = board.map((val, idx) => val === null ? idx : null).filter(val => val !== null) as number[];
                let move = -1;

                if (difficulty === 'hard') {
                    move = findBestMove([...board], playerSymbol, computerSymbol);
                } else if (difficulty === 'medium') {
                    move = findIntermediateMove([...board], computerSymbol, playerSymbol);
                    if (move === -1) {
                        // If no strategic move, make a random one
                        move = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
                    }
                } else { // 'easy'
                    move = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
                }


                if (move !== -1) {
                    const newBoard = [...board];
                    newBoard[move] = computerSymbol;
                    setBoard(newBoard);
                    setIsPlayerTurn(true);
                }

            }, 500);
            return () => clearTimeout(timeout);
        }
    }, [board, isPlayerTurn, gameOver]);

    const renderCell = (index: number) => {
        const value = board[index];
        return (
            <Pressable style={styles.cell} onPress={() => handlePress(index)}>
                {value && (
                    <MaterialCommunityIcons
                        name={value === 'X' ? 'close' : 'circle-outline'}
                        size={64}
                        color={value === playerSymbol ? theme.colors.primary : theme.colors.notification}
                    />
                )}
            </Pressable>
        );
    };

    const getStatusMessage = () => {
        if (winner) {
            if (winner === 'TIE') return t('tie');
            return winner === playerSymbol ? t('you_won') : t('you_lost');
        }
        return isPlayerTurn ? t('your_turn') : t('computer_turn');
    }

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.statusText}>{getStatusMessage()}</Text>
                <View style={styles.boardContainer}>
                    <View style={styles.board}>
                        {Array.from({ length: 9 }).map((_, i) => (
                            <View key={i} style={styles.cellContainer}>
                                {renderCell(i)}
                            </View>
                        ))}
                    </View>
                </View>
            </View>
            {winner && (
                <GameEndModal
                    visible={modalVisible}
                    onDismiss={() => setModalVisible(false)}
                    onPlayAgain={resetGame}
                    onGoToGames={() => router.push('/games')}
                    result={winner === playerSymbol ? 'WIN' : winner === 'TIE' ? 'TIE' : 'LOSS'}
                    message={'uga buga'}
                />
            )}
        </View>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    statusText: {
        marginBottom: 24,
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    boardContainer: {
        // height: 350,
        // width: 350,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
        borderRadius: 8,
        backgroundColor: theme.colors.card
    },
    board: {
        width: 300,
        height: 300,
        flexDirection: 'row',
        flexWrap: 'wrap',
        borderWidth: 3,
        borderColor: theme.colors.border,
    },
    cellContainer: {
        width: '33.333%',
        height: '33.333%',
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    cell: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
