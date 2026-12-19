import Box from "./Box";
import { Person } from "@gravity-ui/icons";

export default function PlayerCard() {
  return (
    <Box className="flex max-w-83.75 flex-col items-center bg-[#1e223b]">
      <p className="text-secondary text-[10px] uppercase">You</p>
      <div className="mt-3 mb-2 flex size-15.5 items-center justify-center rounded-[18px] bg-[#302f51]">
        <Person />
      </div>
      <h3 className="mt-2 font-bold">Player</h3>
      <p className="text-secondary mb-6 text-sm">Pick a move below</p>
      <div className="text-sm border-line flex max-w-37.5 items-center justify-center gap-1 rounded-[10px] border px-3 py-1.5 text-center text-secondary">
        Waiting for choice
      </div>
    </Box>
  );
}
