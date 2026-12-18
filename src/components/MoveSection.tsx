import { Typography } from "@heroui/react";
import MoveCard from "./MoveCard";

export default function MoveSection() {
  return (
    <section>
      <div className="flex items-center justify-between">
        <div>
          <Typography
            type="h2"
            className="text-secondary mb-1 text-xs uppercase"
          >
            Current ruleset
          </Typography>
          <p className="text-[22px]">Select a move</p>
        </div>
        <div className="border-line text-secondary rounded-full border px-2.5 py-1.75 text-sm uppercase">
          3 Moves
        </div>
      </div>
      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(142px,1fr))] gap-5">
        <MoveCard />
        <MoveCard />
        <MoveCard />
      </div>
    </section>
  );
}
