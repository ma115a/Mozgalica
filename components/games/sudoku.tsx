

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { getSudoku } from 'sudoku-gen';
import { useTheme } from '@/hooks/use-theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { GameEndModal } from '@/components/GameEndModal';
import { database } from '@/db/database'; // Import database
import { useUser } from '@/hooks/use-user'; // Import useUser

type SudokuPuzzle = {
    puzzle: string;
    solution: string;
    difficulty: 'easy' | 'medium' | 'hard' | 'expert';
};

type Cell = {
    value: number | null;
    isGiven: boolean;
};


type GridNumber = number;
const Numbers: GridNumber[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const Sudoku = () => {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const router = useRouter();
    const { user } = useUser();

    const [board, setBoard] = useState<Cell[][]>([]);
    const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [gameResult, setGameResult] = useState<'WIN' | 'LOSS' | 'TIE'>('WIN'); // Sudoku usually only has WIN or user gives up
    const [isSolved, setIsSolved] = useState(false);

    useEffect(() => {
        generatePuzzle();
    }, []);

    const saveScore = async (result: 'WIN' | 'LOSS' | 'TIE') => {
        if (!user) return; // Ensure user is logged in
        let score = 0;
        if (result === 'WIN') score = 100;

        await database.addScore({
            username: user.username,
            game: 'sudoku',
            score,
            date: new Date().toISOString(),
        });
    };

    const generatePuzzle = () => {
        const difficulty = user?.sudoku_difficulty || 'easy';
        const newPuzzle: SudokuPuzzle = getSudoku(difficulty);
        const newBoard: Cell[][] = [];
        for (let i = 0; i < 9; i++) {
            newBoard.push([]);
            for (let j = 0; j < 9; j++) {
                const value = newPuzzle.puzzle[i * 9 + j];
                newBoard[i].push({
                    value: value === '-' ? null : Number(value),
                    isGiven: value !== '-',
                });
            }
        }
        setBoard(newBoard);
    };

    const handleCellPress = (row: number, col: number) => {
        if (!board[row][col].isGiven) {
            setSelectedCell({ row, col });
        }
    };

    const handleNumberPress = (num: number) => {
        if (selectedCell && !isSolved) {
            const newBoard = JSON.parse(JSON.stringify(board));
            newBoard[selectedCell.row][selectedCell.col].value = num;
            setBoard(newBoard);
            // Check if board is solved after every valid move
            if (checkIfBoardSolved(newBoard)) {
                setIsSolved(true);
                setGameResult('WIN');
                saveScore('WIN'); // Call saveScore here
                setModalVisible(true);
            }
        }
    };

    const checkIfBoardSolved = (currentBoard: Cell[][]): boolean => {
        // First, check if all cells are filled
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (currentBoard[r][c].value === null) {
                    return false; // Board not complete
                }
            }
        }

        // Check rows, columns, and 3x3 blocks
        for (let i = 0; i < 9; i++) {
            const row = new Set<number>();
            const col = new Set<number>();
            const block = new Set<number>();

            for (let j = 0; j < 9; j++) {
                const rowVal = currentBoard[i][j].value;
                const colVal = currentBoard[j][i].value;

                // Check row
                if (rowVal && row.has(rowVal)) return false;
                if (rowVal) row.add(rowVal);

                // Check column
                if (colVal && col.has(colVal)) return false;
                if (colVal) col.add(colVal);

                // Check 3x3 block
                const blockRow = Math.floor(i / 3) * 3 + Math.floor(j / 3);
                const blockCol = (i % 3) * 3 + (j % 3);
                const blockVal = currentBoard[blockRow][blockCol].value;

                if (blockVal && block.has(blockVal)) return false;
                if (blockVal) block.add(blockVal);
            }
        }
        return true;
    };

    const resetGame = () => {
        generatePuzzle();
        setSelectedCell(null);
        setModalVisible(false);
        setIsSolved(false);
        setGameResult('WIN'); // Reset to default
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.boardContainer}>
                    <View style={styles.board}>
                        {board.map((row, rowIndex) => (
                            <View key={rowIndex} style={styles.row}>
                                {row.map((cell, colIndex) => (
                                    <TouchableOpacity
                                        key={colIndex}
                                        style={[
                                            styles.cell,
                                            selectedCell?.row === rowIndex && selectedCell?.col === colIndex && styles.selectedCell,
                                            (rowIndex + 1) % 3 === 0 && rowIndex !== 8 && styles.boldBorderBottom,
                                            (colIndex + 1) % 3 === 0 && colIndex !== 8 && styles.boldBorderRight,
                                        ]}
                                        onPress={() => handleCellPress(rowIndex, colIndex)}
                                    >
                                        <Text style={[styles.cellText, cell.isGiven && styles.givenCellText]}>
                                            {cell.value}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        ))}
                    </View>
                </View>
                <View style={styles.numberPadContainer}>
                    <View style={styles.numberPad}>
                        {Numbers.map((item) => (
                            <TouchableOpacity key={item} onPress={() => handleNumberPress(item)} style={styles.numberButton}>
                                <Text style={styles.numberButtonText} >{item}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </View>
            {modalVisible && (
                <GameEndModal
                    visible={modalVisible}
                    onDismiss={() => setModalVisible(false)}
                    onPlayAgain={resetGame}
                    onGoToGames={() => router.push('/games')}
                    result={gameResult}
                    message={''} // Not used for Sudoku, but required by interface
                />
            )}
        </SafeAreaView>
    );
};

const createStyles = (theme: any) => {
    const numberPadWidth = Dimensions.get('window').width * 0.8;
    const gap = 10;
    const buttonWidth = (numberPadWidth - 2 * gap) / 3 - 1;

    return StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: theme.colors.background,
        },
        content: {
            justifyContent: 'center',
            alignItems: 'center',
            padding: 16,
        },
        boardContainer: {
            padding: 20,
            justifyContent: 'center',
            alignItems: 'center',
            elevation: 8,
            borderRadius: 8,
            backgroundColor: theme.colors.card,
        },
        board: {
            width: Dimensions.get('window').width * 0.8,
            aspectRatio: 1,
            borderWidth: 2,
            borderColor: theme.colors.onBackground,
        },
        row: {
            flexDirection: 'row',
        },
        cell: {
            width: (Dimensions.get('window').width * 0.8) / 9,
            height: (Dimensions.get('window').width * 0.8) / 9,
            borderWidth: 1,
            borderColor: theme.colors.border,
            justifyContent: 'center',
            alignItems: 'center',
        },
        selectedCell: {
            backgroundColor: theme.colors.primaryContainer,
        },
        boldBorderBottom: {
            borderBottomWidth: 2,
            borderBottomColor: theme.colors.onBackground,
        },
        boldBorderRight: {
            borderRightWidth: 2,
            borderRightColor: theme.colors.onBackground,
        },
        cellText: {
            fontSize: 24,
            color: theme.colors.onBackground,
        },
        givenCellText: {
            color: theme.colors.primary,
            fontWeight: 'bold',
        },
        numberPadContainer: {
            marginTop: 10,
            padding: 20,
            elevation: 8,
            borderRadius: 8,
            backgroundColor: theme.colors.card,
        },
        numberPad: {
            width: numberPadWidth,
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'flex-start',
            gap: gap,
        },
        numberButton: {
            width: buttonWidth,
            height: 50,
            borderRadius: 8,
            backgroundColor: theme.colors.surface,
            justifyContent: 'center',
            alignItems: 'center',
            elevation: 3,
        },
        numberButtonText: {
            fontSize: 24,
            color: theme.colors.onSurface,
        },
    });
}

export default Sudoku;
