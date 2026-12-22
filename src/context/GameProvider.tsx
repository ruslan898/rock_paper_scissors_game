import { useState } from "react";
import { nanoid } from "nanoid";
import type { Move, GameInfo, GameStatus, RevealData } from "./GameContext";
import { GameContext } from "./GameContext";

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

const INITIAL_GAME_INFO: GameInfo = {
  gameId: null,
  playerMoveIndex: null,
  computerMoveIndex: null,
  commitment: null,
  isRoundFinished: false,
};

const INITIAL_GAME_STATUS: GameStatus = {
  loading: false,
  error: null,
};

export default function GameProvider({ children }: GameProviderProps) {
  const [moves, setMoves] = useState<Move[]>(INITIAL_MOVES);

  const [gameInfo, setGameInfo] = useState(INITIAL_GAME_INFO);

  const [gameStatus, setGameStatus] = useState(INITIAL_GAME_STATUS);

  const [revealData, setRevealData] = useState<RevealData | null>(null);

  function resetGame() {
    setGameInfo(INITIAL_GAME_INFO);
  }

  return (
    <GameContext.Provider
      value={{
        moves,
        setMoves,
        gameInfo,
        setGameInfo,
        gameStatus,
        setGameStatus,
        resetGame,
        revealData,
        setRevealData,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}
