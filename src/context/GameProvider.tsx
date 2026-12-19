import { useState } from "react";
import { nanoid } from "nanoid";
import type { Move } from "./GameContext";
import { GameContext } from "./GameContext";
import { chooseRandomNumber } from "../util";

const INITIAL_MOVES = [
  {
    name: "Rock",
    id: nanoid(),
  },
  {
    name: "Paper",
    id: nanoid(),
  },
  {
    name: "Scissors",
    id: nanoid(),
  },
];

type GameProviderProps = {
  children: React.ReactNode;
};

export type GameInfo = {
  playerChoice: string | null;
  computerChoice: string;
  isRoundFinished: boolean;
};

export default function GameProvider({ children }: GameProviderProps) {
  const [moves, setMoves] = useState<Move[]>(INITIAL_MOVES);

  const INITIAL_GAME_INFO: GameInfo = {
    playerChoice: null,
    computerChoice: moves[chooseRandomNumber(0, moves.length - 1)].name,
    isRoundFinished: false,
  };

  const [gameInfo, setGameInfo] = useState(INITIAL_GAME_INFO);

  const movesCount = moves.length;

  function finishRound(id: string) {
    const chosenMove = moves.find((move) => move.id === id)?.name;
    if (!chosenMove) return;
    setGameInfo((prevVal) => ({
      ...prevVal,
      playerChoice: chosenMove,
      isRoundFinished: true,
    }));
  }

  function resetGame() {
    setGameInfo(INITIAL_GAME_INFO);
  }

  return (
    <GameContext.Provider
      value={{
        moves,
        setMoves,
        movesCount,
        gameInfo,
        finishRound,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}
