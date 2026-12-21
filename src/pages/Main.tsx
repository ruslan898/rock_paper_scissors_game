import StatusPanel from "../components/StatusPanel";
import PlayersPanel from "../components/PlayersPanel";
import ProofCard from "../components/ProofCard";
import MoveSection from "../components/MoveSection";

import { useGameContext } from "../context/GameContext";
import { useEffect } from "react";
import { postData } from "../util";

export default function Main() {
  const {
    moves,
    setGameStatus,
    setGameInfo,
    gameInfo: { commitment },
  } = useGameContext();

  useEffect(() => {
    let ignore = false;

    async function startGame() {
      setGameStatus({ error: null, loading: true });

      try {
        const res = await postData({ moves: moves.map((move) => move.name) });
        if (ignore) return;

        setGameInfo((prev) => ({ ...prev, ...res }));
      } catch (error) {
        if (ignore) return;

        setGameStatus((prev) => ({
          ...prev,
          error:
            error instanceof Error ? error.message : "Failed to start game",
        }));
      } finally {
        if (!ignore) {
          setGameStatus((prev) => ({ ...prev, loading: false }));
        }
      }
    }

    if (!commitment) {
      startGame();
    }

    return () => {
      ignore = true;
    };
  }, [moves, setGameInfo, setGameStatus, commitment]);

  return (
    <>
      <div className="container space-y-6">
        <h1 className="mt-7 text-center text-[40px] md:text-[53px] lg:text-[64px]">
          Make your move.
        </h1>

        <StatusPanel />
        <PlayersPanel />
        <MoveSection />
        <ProofCard />
      </div>
    </>
  );
}
