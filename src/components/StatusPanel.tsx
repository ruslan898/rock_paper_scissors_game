import { Typography } from "@heroui/react";
import Box from "./Box";
import { Button } from "@heroui/react";
import { NutHex } from "@gravity-ui/icons";

export default function StatusPanel() {
  return (
    <section>
      <Box>
        <div className="flex flex-col gap-4">
          <div>
            <Typography
              type="h2"
              className="text-secondary mb-1 text-xs uppercase"
            >
              Current ruleset
            </Typography>
            <p className="font-bold">Rock · Paper · Scissors</p>
          </div>
          <div>
            <Button variant="outline">
              <NutHex />
              Outline
            </Button>
          </div>
        </div>
      </Box>
    </section>
  );
}
