import { useState } from "react";
import { nanoid } from "nanoid";
import type { Move } from "./GameContext";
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

export default function GameProvider({ children }: GameProviderProps) {
  const [moves, setMoves] = useState<Move[]>(INITIAL_MOVES);

  const movesCount = moves.length;

  return (
    <GameContext.Provider value={{ moves, setMoves, movesCount }}>
      {children}
    </GameContext.Provider>
  );
}
