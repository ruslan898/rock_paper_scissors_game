import Box from "./Box";
import { NutHex, ArrowRotateLeft } from "@gravity-ui/icons";
import Button from "./Button";

export default function StatusPanel() {
  return (
    <section>
      <Box className="flex flex-col gap-4 md:flex-row md:justify-between">
        <div>
          <h2 className="text-secondary mb-1 text-xs uppercase">
            Current ruleset
          </h2>
          <p className="font-bold">Rock · Paper · Scissors</p>
        </div>
        <div className="flex gap-2">
          <Button type='link' href="/settings" variant="outline">
            <NutHex />
            Settings
          </Button>
          <Button type='button' variant="filled" >
            <ArrowRotateLeft />
            New round
          </Button>
        </div>
      </Box>
    </section>
  );
}
