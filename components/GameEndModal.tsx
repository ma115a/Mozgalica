
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Modal, Text, TouchableOpacity } from 'react-native';
import { useLocalization } from '@/hooks/use-localization';
import { useTheme } from '@/hooks/use-theme';

interface GameEndModalProps {
    visible: boolean;
    onDismiss: () => void;
    onPlayAgain: () => void;
    onGoToGames: () => void;
    message: string;
    result: string;
}

export function GameEndModal({ visible, onDismiss, onPlayAgain, onGoToGames, result }: GameEndModalProps) {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { t } = useLocalization();
    const animatedValue = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (visible) {
            Animated.timing(animatedValue, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }).start();
        } else {
            animatedValue.setValue(0); // Reset opacity when not visible
        }
    }, [visible, animatedValue]);

    const getMessage = () => {
        if (result === 'WIN') return t('you_won');
        if (result === 'TIE') return t('tie');
        return t('you_lost');
    };

    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={visible}
            onRequestClose={onDismiss}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.container}>
                    <Animated.View style={[styles.animatedContent, { opacity: animatedValue }]}>
                        <Text style={styles.title}>
                            {getMessage()}
                        </Text>
                        <TouchableOpacity style={styles.button} onPress={onPlayAgain}>
                            <Text style={styles.buttonText}>{t('play_again')}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={onGoToGames}>
                            <Text style={[styles.buttonText, styles.secondaryButtonText]}>{t('games_screen')}</Text>
                        </TouchableOpacity>
                    </Animated.View>
                </View>
            </View>
        </Modal>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    container: {
        padding: 20,
        margin: 20,
        borderRadius: 10,
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        width: '80%',
    },
    animatedContent: {
        alignItems: 'center',
        width: '100%',
    },
    title: {
        marginBottom: 20,
        textAlign: 'center',
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    button: {
        backgroundColor: theme.colors.primary,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        width: '100%',
    },
    buttonText: {
        color: theme.colors.background,
        fontSize: 16,
        fontWeight: 'bold',
    },
    secondaryButton: {
        marginTop: 10,
        backgroundColor: theme.colors.surfaceVariant,
    },
    secondaryButtonText: {
        color: theme.colors.primary,
    },
});
