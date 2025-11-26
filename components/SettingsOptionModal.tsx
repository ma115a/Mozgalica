
import React from 'react';
import { View, Modal, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

interface Option {
    label: string;
    value: any;
}

interface SettingsOptionModalProps {
    visible: boolean;
    title: string;
    options: Option[];
    onSelect: (value: any) => void;
    onDismiss: () => void;
}

export function SettingsOptionModal({ visible, title, options, onSelect, onDismiss }: SettingsOptionModalProps) {
    const { theme } = useTheme();
    const styles = createStyles(theme);

    const handleSelect = (value: any) => {
        onSelect(value);
        onDismiss();
    };

    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={visible}
            onRequestClose={onDismiss}
        >
            <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={onDismiss}>
                <View style={styles.container}>
                    <Text style={styles.title}>{title}</Text>
                    <FlatList
                        data={options}
                        keyExtractor={(item) => item.value.toString()}
                        renderItem={({ item }) => (
                            <TouchableOpacity style={styles.optionButton} onPress={() => handleSelect(item.value)}>
                                <Text style={styles.optionText}>{item.label}</Text>
                            </TouchableOpacity>
                        )}
                        ItemSeparatorComponent={() => <View style={styles.divider} />}
                    />
                    <TouchableOpacity style={styles.cancelButton} onPress={onDismiss}>
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        </Modal>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    container: {
        width: '85%',
        maxHeight: '70%',
        backgroundColor: theme.colors.surface,
        borderRadius: 15,
        padding: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: 20,
        textAlign: 'center',
    },
    optionButton: {
        paddingVertical: 15,
        alignItems: 'center',
    },
    optionText: {
        fontSize: 18,
        color: theme.colors.primary,
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.border,
    },
    cancelButton: {
        marginTop: 20,
        padding: 15,
        borderRadius: 8,
        backgroundColor: theme.colors.background,
        alignItems: 'center',
    },
    cancelButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
});
