import Box from "./Box";
import PlayerCard from "./PlayerCard";

export default function PlayerPanel() {
  return (
    <section>
      <Box className="bg-panel flex flex-col items-center gap-4">
        <div className="flex w-full flex-col items-center gap-4 md:flex-row md:items-center md:justify-between">
          <PlayerCard />
          <div className="border-line flex size-9 items-center justify-center rounded-full border bg-[#14192d]">
            VS
          </div>
          <PlayerCard />
        </div>
        <hr className="bg-line mt-3 h-px w-full" />
        <h3 className="text-xl md:text-[30px]">Choose your move</h3>
        <p className="text-secondary text-[14px]">
          Your opponent has commited to a move.
        </p>
      </Box>
    </section>
  );
}
