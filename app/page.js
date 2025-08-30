"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RotateCcw, X, Circle } from "lucide-react";

export default function Home() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [gameHistory, setGameHistory] = useState([]);

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const isBoardFull = (squares) => {
    return squares.every((square) => square !== null);
  };

  const handleClick = (i) => {
    if (calculateWinner(board) || board[i]) {
      return;
    }

    const newBoard = board.slice();
    newBoard[i] = xIsNext ? "X" : "O";
    setBoard(newBoard);
    setXIsNext(!xIsNext);
    setGameHistory([...gameHistory, newBoard]);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
    setGameHistory([]);
  };

  const winner = calculateWinner(board);
  const isDraw = isBoardFull(board) && !winner;
  const status = winner 
    ? `Winner: ${winner}` 
    : isDraw 
    ? "Game is a draw!" 
    : `Next player: ${xIsNext ? "X" : "O"}`;

  const renderSquare = (i) => {
    return (
      <Button
        variant="outline"
        size="lg"
        className="h-20 w-20 text-2xl font-bold border-2 hover:bg-muted/50"
        onClick={() => handleClick(i)}
        disabled={winner || board[i]}
      >
        {board[i] === "X" ? (
          <X className="h-8 w-8 text-red-500" />
        ) : board[i] === "O" ? (
          <Circle className="h-8 w-8 text-blue-500" />
        ) : null}
      </Button>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Tic Tac Toe
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Status */}
          <div className="text-center">
            <p className={`text-lg font-semibold ${
              winner ? "text-green-600" : 
              isDraw ? "text-orange-600" : 
              "text-gray-700 dark:text-gray-300"
            }`}>
              {status}
            </p>
          </div>

          {/* Game Board */}
          <div className="grid grid-cols-3 gap-2 mx-auto w-fit">
            {Array(9).fill(null).map((_, i) => (
              <div key={i}>
                {renderSquare(i)}
              </div>
            ))}
          </div>

          {/* Reset Button */}
          <div className="text-center">
            <Button 
              onClick={resetGame}
              variant="outline"
              className="gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              New Game
            </Button>
          </div>

          {/* Game Info */}
          <div className="text-center text-sm text-gray-600 dark:text-gray-400">
            <p>Click on any square to make your move!</p>
            <p className="mt-1">X goes first, then O, alternating turns.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
