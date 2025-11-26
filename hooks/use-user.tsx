import { database, User } from "@/db/database";
import { createContext, ReactNode, useContext, useState } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';




interface UserContextType {
    user: User | null;
    login: (name: string) => Promise<void>;
    logout: () => Promise<void>;
    setTicTacToeSymbol: (symbol: 'X' | 'O') => Promise<void>;
    setTicTacToeDifficulty: (difficulty: 'easy' | 'medium' | 'hard') => Promise<void>;
    setSudokuDifficulty: (difficulty: 'easy' | 'medium' | 'hard' | 'expert') => Promise<void>;
}


const UserContext = createContext<UserContextType | undefined>(undefined);



export function useUser() {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');

    }
    return context;
}


export function UserProvider({ children }: { children: ReactNode }) {


    const [user, setUser] = useState<User | null>(null);


    const login = async (username: string) => {
        const dbUser = await database.createOrGetUser(username);
        setUser(dbUser);
        await AsyncStorage.setItem('username', username);
    }


    const logout = async () => {
        setUser(null);
        await AsyncStorage.removeItem('username');
    }


    const setTicTacToeSymbol = async (symbol: 'X' | 'O') => {
        if (user) {
            await database.updateUserTicTacToeSymbol(user.username, symbol);
            setUser({ ...user, tic_tac_toe_symbol: symbol })
        }
    }

    const setTicTacToeDifficulty = async (difficultyy: 'easy' | 'medium' | 'hard') => {
        if (user) {
            await database.updateUserTicTacToeDifficulty(user.username, difficultyy);
            setUser({ ...user, tic_tac_toe_difficulty: difficultyy })
        }
    }

    const setSudokuDifficulty = async (difficulty: 'easy' | 'medium' | 'hard' | 'expert') => {
        if (user) {
            await database.updateUserSudokuDifficulty(user.username, difficulty);
            setUser({ ...user, sudoku_difficulty: difficulty });
        }
    }

    return (
        <UserContext.Provider value={{ user, login, logout, setTicTacToeSymbol, setTicTacToeDifficulty, setSudokuDifficulty }}>
            {children}
        </UserContext.Provider>
    )
}
