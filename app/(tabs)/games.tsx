import { AppLogo } from "@/components/AppLogo";
import { StyleSheet, View, Text, FlatList, TouchableOpacity } from "react-native";
import { useTheme } from "react-native-paper";
import { GameDetails, GameDetailsModal } from "@/components/GameDetailsModal";
import { useLocalization } from "@/hooks/use-localization";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { LoginModal } from "@/components/LoginModal";
import { useUser } from "@/hooks/use-user";
import { Link } from 'expo-router'




type Game = {
    id: string,
    titleKey: string;
    icon: string;
    details: GameDetails;
}

const GAMES: Game[] = [
    {
        id: 'memory',
        titleKey: 'memory_game',
        icon: 'brain',
        details: {
            titleKey: 'memory_game',
            rulesKey: 'memory_game_rules',
            scoringKey: 'memory_game_scoring'
        }
    },
    {
        id: 'tic-tac-toe',
        titleKey: 'tic_tac_toe',
        icon: 'close-octagon-outline',
        details: {
            titleKey: 'tic_tac_toe',
            rulesKey: 'tic_tac_toe_rules',
            scoringKey: 'tic_tac_toe_scoring'
        }
    },
    {
        id: 'math-quiz',
        titleKey: 'math_quiz',
        icon: 'calculator-variant',
        details: {
            titleKey: 'math_quiz',
            rulesKey: 'math_quiz_rules',
            scoringKey: 'math_quiz_scoring'
        }
    },
    {
        id: 'sudoku',
        titleKey: 'sudoku',
        icon: 'grid',
        details: {
            titleKey: 'sudoku',
            rulesKey: 'sudoku_rules',
            scoringKey: 'sudoku_scoring'
        }
    }
]



export default function Games() {


    const { t } = useLocalization();
    const theme = useTheme();
    const styles = createStyles(theme);
    const { user } = useUser();



    const [userModalVisible, setUserModalVisible] = useState(false);
    const [detailsModalVisible, setDetailsModalVisible] = useState(false);
    const [selectedDetails, setSelectedDetails] = useState<GameDetails | null>(null);

    const handleDetailsPress = (details: GameDetails) => {
        setSelectedDetails(details);
        setDetailsModalVisible(true);
    }


    const renderGameCard = ({ item }: { item: Game }) => (
        <View style={styles.card}>
            <TouchableOpacity style={styles.cardContent}>
                <MaterialCommunityIcons name={item.icon as any} size={48} color={theme.colors.primary} />
                <Text style={styles.cardTitle}>{t(item.titleKey)}</Text>
            </TouchableOpacity>
            <View style={styles.cardAction}>
                <Link href={{ pathname: `../game/[id]`, params: { id: item.id, name: item.titleKey } }} asChild>
                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.buttonText}>{t('play')}</Text>
                    </TouchableOpacity>
                </Link>
                <TouchableOpacity onPress={() => handleDetailsPress(item.details)}>
                    <MaterialCommunityIcons name='information-outline' color={theme.colors.primary} size={24} />
                </TouchableOpacity>
            </View>
        </View>

    );


    return (

        <View style={styles.container}>
            <View style={styles.header}>
                <AppLogo size={64} />
                <Text style={styles.title}>Mozgalica</Text>


                {user ? (

                    <Text style={styles.usernameDisplay}>({user.username})</Text>
                ) : (

                    <TouchableOpacity style={styles.loginButton} onPress={() => setUserModalVisible(true)}>
                        <Text style={styles.loginButtonText}>{t('login')}</Text>
                    </TouchableOpacity>

                )}
            </View>
            <FlatList data={GAMES} renderItem={renderGameCard} keyExtractor={(item) => item.id} numColumns={2} contentContainerStyle={styles.list}>
            </FlatList>

            {userModalVisible && (
                <LoginModal visible={userModalVisible} onDismiss={() => setUserModalVisible(false)}></LoginModal>
            )}

            <GameDetailsModal visible={detailsModalVisible} onDismiss={() => setDetailsModalVisible(false)} details={selectedDetails} />
        </View>
    )
}



const createStyles = (theme: any) => StyleSheet.create({

    container: {

        flex: 1,
        backgroundColor: theme.colors.background
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 24
    },
    title: {
        marginLeft: 12,
        fontWeight: 'bold',
        flex: 1,
        fontSize: 24,
        color: theme.colors.text
    },
    card: {
        flex: 1,
        margin: 8,
        backgroundColor: theme.colors.card,
        borderRadius: 8,
        elevation: 25
    },
    cardTitle: {
        marginTop: 12,
        textAlign: "center",
        fontSize: 16,
        color: theme.colors.text
    },
    cardContent: {
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 24,
        paddingBottom: 12
    },
    cardAction: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 8,
        paddingBottom: 16,
        paddingHorizontal: 20
    },
    button: {
        backgroundColor: theme.colors.primary,
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8

    },
    buttonText: {
        color: theme.colors.background
    },
    list: {
        paddingHorizontal: 8
    },

    loginButton: {
        marginLeft: 'auto',
        backgroundColor: theme.colors.primary,
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
    },
    loginButtonText: {
        color: theme.colors.background,
    },
    usernameDisplay: {
        marginLeft: 8,
        fontStyle: 'italic',
        color: theme.colors.text,
    },
})
