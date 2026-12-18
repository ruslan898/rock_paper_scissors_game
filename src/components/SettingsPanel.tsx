import Box from "./Box";
import Button from "./Button";
import SettingMove from "./SettingMove";
import { Plus, Minus } from "@gravity-ui/icons";

export default function SettingsPanel() {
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
            3 Moves
          </div>
        </div>
        <Box className="text-md text-secondary p-3">
          <span className="text-primary font-bold">How the order works:</span>{" "}
          each move beats the previous half of the list, wrapping around from
          the top to the bottom. With 3 moves, Paper beats Rock, Scissors beats
          Paper, and Rock beats Scissors.
        </Box>
        <ul className="text-secondary flex flex-col gap-2">
          <li>
            <SettingMove />
          </li>
          <li>
            <SettingMove />
          </li>
          <li>
            <SettingMove />
          </li>
        </ul>
        <div className="flex items-center gap-3 flex-wrap">
          <Button type="button" variant="filled">
            <Plus />
            Add 2 moves
          </Button>
          <Button type="button" variant="outline" className="max-w-3xs">
            <Minus />
            Remove 2 moves
          </Button>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <Button type="button" variant="outline">
            Cancel
          </Button>
          <Button type="button" variant="filled" className="max-w-3xs">
            Apply rules
          </Button>
        </div>
      </Box>
      <p className="mt-3 text-sm text-secondary">
        Changes apply to this session only. Nothing is saved to an account or
        database.
      </p>
    </section>
  );
}
