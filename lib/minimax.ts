type Player = 'X' | 'O';
type Board = (Player | null)[];

const WINNING_COMBINATIONS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6], // diagonals
];

export const checkWinner = (board: Board): Player | 'TIE' | null => {
    for (const combination of WINNING_COMBINATIONS) {
        const [a, b, c] = combination;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    if (board.every(cell => cell !== null)) {
        return 'TIE';
    }
    return null;
};

export function minimax(board: Board, isMaximizing: boolean, playerSymbol: Player, computerSymbol: Player): number {
    const winner = checkWinner(board);
    if (winner) {
        if (winner === computerSymbol) return 1;
        if (winner === playerSymbol) return -1;
        return 0;
    }

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === null) {
                board[i] = computerSymbol;
                const score = minimax(board, false, playerSymbol, computerSymbol);
                board[i] = null;
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === null) {
                board[i] = playerSymbol;
                const score = minimax(board, true, playerSymbol, computerSymbol);
                board[i] = null;
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

export function findBestMove(board: Board, playerSymbol: Player, computerSymbol: Player): number {
    let bestScore = -Infinity;
    let move = -1;
    for (let i = 0; i < 9; i++) {
        if (board[i] === null) {
            board[i] = computerSymbol;
            const score = minimax(board, false, playerSymbol, computerSymbol);
            board[i] = null;
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }
    return move;
}
