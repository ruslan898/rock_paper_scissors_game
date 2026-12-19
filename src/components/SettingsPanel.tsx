import { useState } from "react";
import { nanoid } from "nanoid";
import Box from "./Box";
import Button from "./Button";
import SettingMovesList from "./SettingMovesList";
import { Plus, Minus } from "@gravity-ui/icons";
import { useGameContext } from "../context/GameContext";
import { generateMoveName } from "../util";
import { useNavigate } from "react-router-dom";

export default function SettingsPanel() {
  const { moves, setMoves, resetGame } = useGameContext();
  const [settingsMoves, setSettingsMoves] = useState(moves);

  const navigate = useNavigate();

  function checkNameDuplicates(name: string) {
    const movesLowercase = settingsMoves.map((move) => move.name.toLowerCase());
    return movesLowercase.includes(name.toLowerCase());
  }

  function createMove(count: number = 1) {
    const newMoves = [];
    for (let i = 0; i < count; i++) {
      let newMoveName = generateMoveName();
      while (checkNameDuplicates(newMoveName)) {
        newMoveName = generateMoveName();
      }
      newMoves.push({ name: newMoveName, id: nanoid() });
    }
    return newMoves;
  }

  function addMoves() {
    const newMoves = createMove(2);
    setSettingsMoves((prevVal) => [...prevVal, ...newMoves]);
  }

  function deleteMoves() {
    if (settingsMoves.length <= 3) return;
    setSettingsMoves((prevVal) => prevVal.slice(0, -2));
  }

  function applyRules() {
    setMoves(settingsMoves);
    resetGame();
    navigate("/");
  }

  return (
    <section>
      <Box className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-secondary mb-1 text-xs uppercase">
              RULE BUILDER
            </h2>
            <p className="text-[22px]">Your moves</p>
          </div>
          <div className="border-line text-secondary rounded-full border px-2.5 py-1.75 text-sm uppercase">
            {`${settingsMoves.length} Moves`}
          </div>
        </div>
        <Box className="text-md text-secondary p-3">
          <span className="text-primary font-bold">How the order works:</span>{" "}
          each move beats the previous half of the list, wrapping around from
          the top to the bottom. With 3 moves, Paper beats Rock, Scissors beats
          Paper, and Rock beats Scissors.
        </Box>

        <SettingMovesList
          settingsMoves={settingsMoves}
          setSettingsMoves={setSettingsMoves}
        />

        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" variant="filled" onClick={addMoves}>
            <Plus />
            Add 2 moves
          </Button>
          <Button
            type="button"
            variant="outline"
            className="max-w-3xs"
            onClick={deleteMoves}
            disabled={settingsMoves.length <= 3}
          >
            <Minus />
            Remove 2 moves
          </Button>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <Button type="link" href="/" variant="outline">
            Cancel
          </Button>
          <Button
            type="button"
            variant="filled"
            className="max-w-3xs"
            onClick={applyRules}
          >
            Apply rules
          </Button>
        </div>
      </Box>
      <p className="text-secondary mt-3 text-sm">
        Changes apply to this session only. Nothing is saved to an account or
        database.
      </p>
    </section>
  );
}
