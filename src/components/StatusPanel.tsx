import { Typography } from "@heroui/react";
import Box from "./Box";
import { Button } from "@heroui/react";
import { NutHex, ArrowRotateLeft } from "@gravity-ui/icons";

export default function StatusPanel() {
  return (
    <section>
      <Box className="flex flex-col gap-4 md:flex-row md:justify-between">
        <div>
          <Typography
            type="h2"
            className="text-secondary mb-1 text-xs uppercase"
          >
            Current ruleset
          </Typography>
          <p className="font-bold">Rock · Paper · Scissors</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <NutHex />
            Settings
          </Button>
          <Button variant="secondary" className="bg-blue-600 hover:bg-blue-500">
            <ArrowRotateLeft />
            New round
          </Button>
        </div>
      </Box>
    </section>
  );
}
