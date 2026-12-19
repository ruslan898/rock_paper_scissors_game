import { useGameContext } from "../context/GameContext";
import MoveCard from "./MoveCard";

export default function MoveSection() {
  const {
    moves,
    movesCount,
    finishRound,
    gameInfo: { isRoundFinished },
  } = useGameContext();

  return (
    <section>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-secondary mb-1 text-xs uppercase">
            Current ruleset
          </h2>
          <p className="text-[22px]">Select a move</p>
        </div>
        <div className="border-line text-secondary rounded-full border px-2.5 py-1.75 text-sm uppercase">
          {movesCount} Moves
        </div>
      </div>
      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(142px,1fr))] gap-5">
        {moves.map((move, index) => (
          <MoveCard
            name={move.name}
            index={index + 1}
            id={move.id}
            onClick={finishRound}
            isDisabled={isRoundFinished}
          />
        ))}
      </div>
    </section>
  );
}
