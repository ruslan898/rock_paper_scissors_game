import { Typography } from "@heroui/react";
import Box from "./Box";
import PlayerCard from "./PlayerCard";

export default function PlayerPanel() {
  return (
    <section>
      <Box className="bg-panel flex flex-col items-center gap-4">
        <div className="flex flex-col gap-4 items-center w-full md:flex-row md:items-center md:justify-between">
          <PlayerCard />
          <div className="flex size-9 items-center justify-center rounded-full bg-[#14192d] border border-line">
            VS
          </div>
          <PlayerCard />
        </div>
        <hr className="bg-line mt-3 h-px w-full" />
        <Typography type="h3" className="text-xl md:text-[30px]">
          Choose your move
        </Typography>
        <p className="text-secondary text-[14px]">
          Your opponent has commited to a move.
        </p>
      </Box>
    </section>
  );
}
