import { useGameContext } from "../context/GameContext";
import MoveCard from "./MoveCard";
import { postData } from "../util";

export default function MoveSection() {
  const {
    moves,
    setGameInfo,
    setGameStatus,
    gameInfo: { isRoundFinished, gameId, commitment },
    setRevealData,
  } = useGameContext();

  async function finishGame(id: string) {
    const moveIndex = moves.findIndex((move) => move.id === id);
    if (moveIndex < 0 || !gameId) return;

    setGameInfo((prevVal) => ({
      ...prevVal,
      playerMoveIndex: moveIndex,
      isRoundFinished: true,
    }));

    setGameStatus({ error: null, loading: true });

    try {
      const res = await postData(
        {
          gameId,
          playerMoveIndex: moveIndex,
        },
        "/api/game/reveal",
      );

      const resPayload = {
        gameId: res.gameId,
        moves: res.moves,
        computerMoveIndex: res.computerMoveIndex,
      };

      setRevealData({
        secretKey: res.secretKey,
        payload: resPayload,
        commitment: res.commitment,
      });

      setGameInfo((prev) => ({
        ...prev,
        computerMoveIndex: res.computerMoveIndex,
      }));
    } catch (error) {
      setGameStatus((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : "Failed to start game",
      }));
    } finally {
      setGameStatus((prev) => ({ ...prev, loading: false }));
    }
  }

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
          {moves.length} Moves
        </div>
      </div>
      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(142px,1fr))] gap-5">
        {moves.map((move, index) => (
          <MoveCard
            key={move.id}
            name={move.name}
            index={index + 1}
            id={move.id}
            onClick={finishGame}
            isDisabled={isRoundFinished || !commitment}
          />
        ))}
      </div>
    </section>
  );
}
