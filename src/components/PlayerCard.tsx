import Box from "./Box"
import { Person } from "@gravity-ui/icons";
import { Typography, Button } from "@heroui/react";

export default function PlayerCard() {
  return (
    <Box className="flex max-w-83.75 flex-col items-center bg-[#1e223b]">
      <p className="text-secondary text-[10px] uppercase">You</p>
      <div className="mt-3 mb-2 flex size-15.5 items-center justify-center rounded-[18px] bg-[#302f51]">
        <Person />
      </div>
      <Typography type="h3" className="mt-2">
        Player
      </Typography>
      <p className="text-secondary mb-6 text-sm font-bold">Pick a move below</p>
      <Button variant="outline">Waiting for choice</Button>
    </Box>
  );
}