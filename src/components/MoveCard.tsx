import { Typography } from "@heroui/react";
import Box from "./Box";

export default function MoveCard() {
  return (
    <Box className="flex flex-col items-center gap-2">
      <Typography type="h4" className="text-secondary text-sm uppercase">
        Move 01
      </Typography>
      <p className="">Rock</p>
    </Box>
  );
}
