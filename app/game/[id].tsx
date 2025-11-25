import { View } from 'react-native'
import { useLocalSearchParams } from 'expo-router'

import Sudoku from '@/components/games/sudoku'
import TicTacToeScreen from '@/components/games/tic-tac-toe'
import MathQuizScreen from '@/components/games/math-quiz'
import MemoryGameScreen from '@/components/games/memory'
import ScreenHeader from '@/components/ScreenHeader'
import { useLocalization } from '@/hooks/use-localization'

export default function GameScreen() {
    const { id, name } = useLocalSearchParams<{ id: string, name: string }>();
    const { t } = useLocalization();

    const renderGame = () => {
        switch (id) {
            case 'sudoku': return <Sudoku />
            case 'tic-tac-toe': return <TicTacToeScreen />
            case 'math-quiz': return <MathQuizScreen />
            case 'memory': return <MemoryGameScreen />
        }
    }


    return (
        <View style={{ flex: 1 }}>
            <ScreenHeader title={t(name)} />
            <View style={{ flex: 1, justifyContent: 'center' }}>
                {renderGame()}
            </View>
        </View>
    )
}
