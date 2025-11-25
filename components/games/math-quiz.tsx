
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUser } from '@/hooks/use-user';
import { database } from '@/db/database';
import _ from 'lodash';
import { useLocalization } from '@/hooks/use-localization';
import { useTheme } from '@/hooks/use-theme';
import { GameEndModal } from '../GameEndModal';

const TOTAL_QUESTIONS = 10;

type Question = {
    text: string;
    answer: number;
    options: number[];
};

const generateQuestion = (): Question => {
    const num1 = _.random(1, 20);
    const num2 = _.random(1, 10);
    const operator = _.sample(['+', '-', '*'])!;

    let text = '';
    let answer = 0;

    switch (operator) {
        case '+':
            text = `${num1} + ${num2}`;
            answer = num1 + num2;
            break;
        case '-':
            // Ensure result is not negative
            const max = Math.max(num1, num2);
            const min = Math.min(num1, num2);
            text = `${max} - ${min}`;
            answer = max - min;
            break;
        case '*':
            text = `${num1} * ${num2}`;
            answer = num1 * num2;
            break;
    }

    const options = _.shuffle([
        answer,
        answer + _.random(1, 5),
        Math.max(0, answer - _.random(1, 5)),
        answer + _.random(6, 10),
    ]).slice(0, 4);

    return { text, answer, options };
};

export default function MathQuizScreen() {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { user } = useUser();
    const { t } = useLocalization();

    const [question, setQuestion] = useState<Question>(generateQuestion());
    const [score, setScore] = useState(0);
    const [questionNumber, setQuestionNumber] = useState(1);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [gameOver, setGameOver] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    const resetGame = () => {
        setQuestion(generateQuestion());
        setScore(0);
        setQuestionNumber(1);
        setSelectedAnswer(null);
        setIsCorrect(null);
        setGameOver(false);
    };

    const handleAnswerPress = (option: number) => {
        if (selectedAnswer !== null) return;

        setSelectedAnswer(option);
        const correct = option === question.answer;
        setIsCorrect(correct);

        if (correct) {
            setScore(prev => prev + 10);
        }

        setTimeout(() => {
            if (questionNumber < TOTAL_QUESTIONS) {
                setQuestionNumber(prev => prev + 1);
                setQuestion(generateQuestion());
                setSelectedAnswer(null);
                setIsCorrect(null);
            } else {
                setGameOver(true);
                setModalVisible(true)
                if (user?.username) {
                    database.addScore({
                        username: user?.username,
                        game: 'math_quiz',
                        score: score + (correct ? 10 : 0),
                        date: new Date().toISOString(),
                    });
                }
            }
        }, 1000);
    };

    const getButtonColor = (option: number) => {
        if (selectedAnswer === null) return theme.colors.surface;
        if (option === question.answer) return theme.colors.primary;
        if (option === selectedAnswer && !isCorrect) return theme.colors.notification;
        return theme.colors.surface;
    }

    if (gameOver) {
        return (
            <GameEndModal visible={modalVisible} onDismiss={() => setModalVisible(false)} onPlayAgain={resetGame} result={"UGA BUGA"} message={'test'} />
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.quizContainer}>
                <View style={styles.card}>
                    <View style={styles.header}>
                        <Text style={styles.headerText}>{t('question_progress', { questionNumber: questionNumber, TOTAL_QUESTIONS: TOTAL_QUESTIONS })}</Text>
                        <Text style={styles.headerText}>{t('current_score', { score: score })}</Text>
                    </View>
                    <View style={styles.questionCard}>
                        <Text style={styles.questionText}>{question.text}</Text>
                    </View>
                    <View style={styles.optionsContainer}>
                        {question.options.map((option, index) => (
                            <TouchableOpacity
                                key={index}
                                onPress={() => handleAnswerPress(option)}
                                style={[styles.optionButton, { backgroundColor: getButtonColor(option) }]}
                                disabled={selectedAnswer !== null}
                            >
                                <Text style={styles.optionLabel}>{option}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </View>
        </View>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    card: {
        width: '100%',
        backgroundColor: theme.colors.card,
        padding: 20,
        borderRadius: 8,
        elevation: 8
    },
    header: {
        width: '100%',
        padding: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 30
    },
    headerText: {
        color: theme.colors.text,
        fontSize: 18,
    },
    quizContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    questionCard: {
        width: '100%',
        marginBottom: 32,
        padding: 24,
        backgroundColor: theme.colors.surface,
        borderRadius: 8,
        elevation: 3,
    },
    questionText: {
        textAlign: 'center',
        fontSize: 24,
        color: theme.colors.text,
    },
    optionsContainer: {
        width: '100%',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
    },
    optionButton: {
        width: '45%',
        marginVertical: 8,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    optionLabel: {
        fontSize: 20,
        color: theme.colors.text,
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
