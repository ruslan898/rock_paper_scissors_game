import { createContext, useContext } from "react";

type GameContextValue = {
  moves: Move[];
  setMoves: React.Dispatch<React.SetStateAction<Move[]>>;
  gameInfo: GameInfo;
  setGameInfo: React.Dispatch<React.SetStateAction<GameInfo>>;
  gameStatus: GameStatus;
  setGameStatus: React.Dispatch<React.SetStateAction<GameStatus>>;
  resetGame: () => void;
  revealData: RevealData | null;
  setRevealData: React.Dispatch<React.SetStateAction<RevealData | null>>;
};

export type Move = {
  name: string;
  id: string;
};

export type GameInfo = {
  gameId: string | null;
  playerMoveIndex: number | null;
  computerMoveIndex: number | null;
  commitment: string | null;
  isRoundFinished: boolean;
};

export type GameStatus = {
  loading: boolean;
  error: string | null;
};

export type RevealData = {
  secretKey: string;
  payload: {
    gameId: string;
    moves: string[];
    computerMoveIndex: number;
  };
  commitment: string;
};

export const GameContext = createContext<GameContextValue | null>(null);

export const useGameContext = () => {
  const context = useContext(GameContext);

  if (!context) {
    throw new Error("useGameContext must be used within GameProvider");
  }

  return context;
};
