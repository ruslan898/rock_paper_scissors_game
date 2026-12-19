import {
  createContext,
  useContext,
} from "react";

type GameContextValue = {
  moves: Move[];
  setMoves: React.Dispatch<React.SetStateAction<Move[]>>;
  movesCount: number;
};

export type Move = {
  name: string;
  id: string;
};

export const GameContext = createContext<GameContextValue | null>(null);

export const useGameContext = () => {
  const context = useContext(GameContext);

  if (!context) {
    throw new Error("useGameContext must be used within GameProvider");
  }

  return context;
};
