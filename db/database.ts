import * as SQLite from 'expo-sqlite'



export interface Score {
    id?: number;
    username: string;
    game: string;
    score: number;
    date: string;
}


export interface User {
    id?: number;
    username: string;
    tic_tac_toe_symbol: 'X' | 'O';
    tic_tac_toe_difficulty: 'easy' | 'medium' | 'hard';
    sudoku_difficulty: 'easy' | 'medium' | 'hard' | 'expert';
}


// const db = await SQLite.openDatabaseAsync('mozgalica.db');
let db: SQLite.SQLiteDatabase | null = null;




const initDB = async () => {
    // const db = await dbb;
    db = await SQLite.openDatabaseAsync('mozgalica.db');
    await db.execAsync(`
    CREATE TABLE IF NOT EXISTS scores (
        id INTEGER PRIMARY KEY NOT NULL,
        username TEXT NOT NULL,
        game TEXT NOT NULL,
        score INTEGER NOT NULL,
        date TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY NOT NULL,
      username TEXT UNIQUE NOT NULL,
      tic_tac_toe_symbol TEXT NOT NULL DEFAULT 'X',
        tic_tac_toe_difficulty TEXT NOT NULL DEFAULT 'medium',
        sudoku_difficulty TEXT NOT NULL DEFAULT 'easy'
    );

`);
};


const getDB = () => {
    if (!db) {
        throw new Error("Database not initialized");
    }
    return db;
}


const createOrGetUser = async (username: string): Promise<User> => {
    let user = await db?.getFirstAsync<User>('SELECT * FROM users WHERE username = ?;', username);
    if (user) return user;

    const newUser = await db?.runAsync('INSERT INTO users(username) VALUES (?);', username);
    const id = newUser?.lastInsertRowId;
    user = { id, username, tic_tac_toe_symbol: 'X', tic_tac_toe_difficulty: 'medium', sudoku_difficulty: 'easy' };
    return user;
}


const updateUserTicTacToeSymbol = async (username: string, symbol: 'X' | 'O') => {
    await db?.runAsync('UPDATE users SET tic_tac_toe_symbol = ? WHERE username = ?', symbol, username);
}

const updateUserTicTacToeDifficulty = async (username: string, difficulty: 'easy' | 'medium' | 'hard') => {
    await db?.runAsync('UPDATE users SET tic_tac_toe_difficulty = ? WHERE username = ?', difficulty, username);
}

const updateUserSudokuDifficulty = async (username: string, difficulty: 'easy' | 'medium' | 'hard' | 'expert') => {
    await db?.runAsync('UPDATE users SET sudoku_difficulty = ? WHERE username = ?', difficulty, username);
}

const addScore = async (score: Score) => {
    const result = await db?.runAsync(
        'INSERT INTO scores (username, game, score, date) VALUES (?, ?, ?, ?);',
        score.username,
        score.game,
        score.score,
        score.date
    );
    return result;
};



const getScores = async (game?: string, username?: string): Promise<Score[]> => {
    let query = 'SELECT * FROM scores';
    const params: string[] = [];

    if (game || username) {
        query += ' WHERE ';
        const conditions: string[] = [];
        if (game) {
            conditions.push('game LIKE ?');
            params.push(`%${game}%`);
        }
        if (username) {
            conditions.push('username LIKE ?');
            params.push(`%${username}%`);
        }
        query += conditions.join(' AND ');
    }

    query += ' ORDER BY date DESC;';

    const result = await db?.getAllAsync<Score>(query, ...params);
    return result || [];
};







export const database = {
    initDB,
    getDB,
    createOrGetUser,
    updateUserTicTacToeDifficulty,
    updateUserSudokuDifficulty,
    updateUserTicTacToeSymbol,
    addScore,
    getScores
};



