import Box from "./Box";
import { NutHex, ArrowRotateLeft } from "@gravity-ui/icons";
import Button from "./Button";
import { useGameContext } from "../context/GameContext";

export default function StatusPanel() {
  const { moves, gameInfo, resetGame } = useGameContext();
  const { isRoundFinished } = gameInfo;

  const movesStr = moves.map((move) => move.name).join(" · ");

  return (
    <section>
      <Box className="flex flex-col flex-wrap gap-4 md:flex-row md:justify-between">
        <div>
          <h2 className="text-secondary mb-1 text-xs uppercase">
            Current ruleset
          </h2>
          <p className="font-bold">{movesStr}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button type="link" href="/settings" variant="outline">
            <NutHex />
            Settings
          </Button>
          <Button
            type="button"
            variant="filled"
            disabled={!isRoundFinished}
            onClick={resetGame}
          >
            <ArrowRotateLeft />
            New round
          </Button>
        </div>
      </Box>
    </section>
  );
}
