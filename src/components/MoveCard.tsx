import Box from "./Box";

export default function MoveCard() {
  return (
    <Box className="flex flex-col items-center gap-2 cursor-pointer hover:bg-accent-soft transition">
      <h4 className="text-secondary text-sm uppercase">
        Move 01
      </h4>
      <p className="">Rock</p>
    </Box>
  );
}
