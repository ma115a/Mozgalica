import { useLocalization } from "@/hooks/use-localization";
import { Modal, TextInput, TouchableOpacity, StyleSheet, View, Text, Animated, KeyboardAvoidingView, Pressable } from "react-native";
import { useTheme } from "@/hooks/use-theme";
import { useRef, useState } from "react";
import { useUser } from "@/hooks/use-user";









interface LoginModalProps {
    visible: boolean;
    onDismiss: () => void;
}


export function LoginModal({ visible, onDismiss }: LoginModalProps) {

    const { theme } = useTheme();
    const { t } = useLocalization();
    const styles = createStyles(theme);
    const { login } = useUser();

    const [name, setName] = useState('');




    const handleSubmit = async () => {
        if (name.trim()) {
            await login(name.trim());
            console.log('logging in')
            onDismiss();
        }
    }










    return (
        <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onDismiss}>
            <Pressable style={styles.modalOverlay} onPress={onDismiss}>
                <KeyboardAvoidingView style={styles.container}>

                    <Text style={styles.title}>{t('enter_username')}</Text>
                    <TextInput placeholder={t('username')} style={styles.input} placeholderTextColor={theme.colors.outline} value={name} onChangeText={setName} autoCapitalize="none"></TextInput>
                    <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                        <Text style={styles.buttonText}>{t('start_game')}</Text>
                    </TouchableOpacity>
                </KeyboardAvoidingView>

            </Pressable>

            {/* <Animated.View style={[{ transform: [{ translateY: modalY }] }, styles.modalOverlay]}> */}

            {/* </Animated.View> */}
        </Modal>

    )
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
        backgroundColor: theme.colors.surface,
        width: '80%',
    },
    title: {
        marginBottom: 20,
        textAlign: 'center',
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    input: {
        marginBottom: 20,
        backgroundColor: theme.colors.background,
        color: theme.colors.text,
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    button: {
        backgroundColor: theme.colors.primary,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonDisabled: {
        backgroundColor: theme.colors.surfaceVariant,
    },
    buttonText: {
        color: theme.colors.background,
        fontSize: 16,
        fontWeight: 'bold',
    },
})
