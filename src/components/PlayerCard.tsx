import Box from "./Box";
import { Person, Display } from "@gravity-ui/icons";

type PlayerCardProps = {
  role: "player" | "computer";
  choice: string;
};

export default function PlayerCard({ role, choice }: PlayerCardProps) {
  const playerAvatar = role === "player" ? <Person /> : <Display />;
  const playerNames =
    role === "player" ? ["You", "Player"] : ["Computer", "The challenger"];
  const playerActions =
    role === "player" ? "Pick a move below" : "Move locked before your choice";

  return (
    <Box className="flex max-w-83.75 flex-col items-center bg-[#1e223b]">
      <p className="text-secondary text-[10px] uppercase">{playerNames[0]}</p>
      <div className="mt-3 mb-2 flex size-15.5 items-center justify-center rounded-[18px] bg-[#302f51]">
        {playerAvatar}
      </div>
      <h3 className="mt-2 font-bold">{playerNames[1]}</h3>
      <p className="text-secondary mb-6 text-sm">{playerActions}</p>
      <div className="border-line text-secondary flex max-w-37.5 items-center justify-center gap-1 rounded-full border px-3 py-1.5 text-center text-xs">
        {choice}
      </div>
    </Box>
  );
}
