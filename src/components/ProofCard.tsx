import { ShieldCheck } from "@gravity-ui/icons";
import Box from "./Box";
import { Typography } from "@heroui/react";

export default function ProofCard() {
  return (
    <Box className="flex gap-4">
      <div>
        <div className="flex size-9 items-center justify-center rounded-[10px] bg-[#302f51]">
          <ShieldCheck />
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <Typography type="h5">Fair-play commitment</Typography>
          <div className="rounded-3xl border border-[#5EEAD4] px-1.75 py-0.75 text-[9px] text-[#5EEAD4]">
            Move commited
          </div>
        </div>
        <p className="text-md text-secondary">
          The computer's move is committed with HMAC-SHA256 before you choose.
          After the reveal, you can verify that it was not changed.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-secondary text-sm uppercase">Commitment</span>
          <span className="text-sm break-all text-[#C4B5FD]">
            633dee752443970146f2cf2aabf7b7aea46b7e34a3537459698d855c4170af65
          </span>
        </div>
      </div>
    </Box>
  );
}
