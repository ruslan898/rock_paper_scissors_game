import Box from "./Box";
import PlayerCard from "./PlayerCard";
import { useGameContext } from "../context/GameContext";
import VerifyFairnessSection from "./VerifyFairnessSection";

export default function PlayerPanel() {
  const { gameInfo, moves } = useGameContext();
  const { playerMoveIndex, computerMoveIndex } = gameInfo;
  const choices = [];

  function getRoundResult(
    playerIndex: number,
    computerIndex: number,
    movesCount: number,
  ) {
    const difference = (playerIndex - computerIndex + movesCount) % movesCount;

    if (difference === 0) {
      return "Draw";
    } else if (difference <= (movesCount - 1) / 2) {
      return "Victory";
    } else {
      return "Defeat";
    }
  }

  let roundResult = null;

  if (playerMoveIndex === null && computerMoveIndex === null) {
    choices.push("Waiting for choice", "???");
  }

  let playerMoveName = null;
  let computerMoveName = null;

  if (playerMoveIndex !== null && computerMoveIndex !== null) {
    playerMoveName = moves[playerMoveIndex].name;
    computerMoveName = moves[computerMoveIndex].name;
    roundResult = getRoundResult(
      playerMoveIndex,
      computerMoveIndex,
      moves.length,
    );
    choices.push(playerMoveName, computerMoveName);
  }

  const resultText = [];

  if (!roundResult) {
    resultText.push(
      "Game is ready",
      "Choose your move",
      "Your opponent has commited to a move.",
    );
  } else if (roundResult === "Victory") {
    resultText.push(
      "Victory",
      "You win!",
      `${playerMoveName} beats ${computerMoveName}.`,
    );
  } else if (roundResult === "Defeat") {
    resultText.push(
      "Defeat",
      "Computer wins",
      `${computerMoveName} beats ${playerMoveName}.`,
    );
  } else if (roundResult === "Draw") {
    resultText.push("Draw", "A perfect tie", `Both chose ${playerMoveName}.`);
  }

  return (
    <section>
      <Box className="bg-panel flex flex-col items-center gap-4">
        <div className="flex w-full flex-col items-center gap-4 md:flex-row md:items-center md:justify-between">
          <PlayerCard role="player" choice={choices[0]!} />
          <div className="border-line text-secondary flex size-9 items-center justify-center rounded-full border bg-[#14192d] text-[14px]">
            VS
          </div>
          <PlayerCard role="computer" choice={choices[1]!} />
        </div>
        <hr className="bg-line mt-3 h-px w-full" />
        <div className="flex flex-col gap-3 text-center">
          <p className="text-[10px] text-[#5EEAD4] uppercase">
            {resultText[0]}
          </p>
          <h3 className="text-xl md:text-[30px]">{resultText[1]}</h3>
          <p className="text-secondary text-[14px]">{resultText[2]}</p>
        </div>

        {roundResult && <VerifyFairnessSection />}
      </Box>
    </section>
  );
}
