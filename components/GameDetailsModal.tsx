import React from 'react';
import { View, StyleSheet, Linking, Modal, Text, TouchableOpacity, Pressable } from 'react-native';
import { useTheme } from '@/hooks/use-theme'
import { useLocalization } from '@/hooks/use-localization';


export interface GameDetails {
    titleKey: string;
    rulesKey: string;
    scoringKey: string;
}



interface GameDetailsModalProps {
    visible: boolean;
    onDismiss: () => void;
    details: GameDetails | null;
}


export function GameDetailsModal({ visible, onDismiss, details }: GameDetailsModalProps) {
    const { theme } = useTheme();
    const { t } = useLocalization();
    const styles = createStyles(theme);


    if (!details) return null;


    return (
        <Modal animationType='fade' visible={visible} transparent={true} onRequestClose={onDismiss}>
            <Pressable style={styles.modalOverlay} onPress={onDismiss}>
                <Pressable style={styles.container} onPress={(event) => event.stopPropagation()}>
                    <Text style={styles.title}>{t(details.titleKey)}</Text>

                    <Text style={styles.subtitle}>{t('rules')}</Text>
                    <Text style={styles.text}>{t(details.rulesKey)}</Text>
                    <View style={styles.divider}></View>


                    <Text style={styles.subtitle}>{t('scoring')}</Text>
                    <Text style={styles.text}>{t(details.scoringKey)}</Text>
                    <View style={styles.divider}></View>


                    <TouchableOpacity style={styles.closeButton} onPress={onDismiss}>
                        <Text style={styles.buttonText}>{t('close')}</Text>
                    </TouchableOpacity>
                </Pressable>
            </Pressable>

        </Modal >
    )


}
const createStyles = (theme: any) => StyleSheet.create({

    modalOverlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    container: {
        padding: 20,
        margin: 20,
        borderRadius: 8,
        backgroundColor: theme.colors.surface,
        width: "85%"
    },
    title: {
        marginBottom: 20,
        textAlign: 'center',
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    subtitle: {
        marginBottom: 8,
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    text: {
        marginBottom: 16,
        lineHeight: 20,
        color: theme.colors.text,
    },
    divider: {
        marginVertical: 12,
        height: 1,
        backgroundColor: theme.colors.border,
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.primary,
        padding: 12,
        borderRadius: 8,
    },
    buttonText: {
        color: theme.colors.background,
        fontSize: 16,
        marginLeft: 8,
    },
    closeButton: {
        marginTop: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.primary,
        padding: 12,
        borderRadius: 8,
    }
})
