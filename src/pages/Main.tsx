import { Typography } from "@heroui/react";
import StatusPanel from "../components/StatusPanel";
import PlayersPanel from "../components/PlayersPanel";
import ProofCard from "../components/ProofCard";
import MoveSection from "../components/MoveSection";
import Footer from "../components/Footer";

export default function Main() {
  return (
    <>
      <div className="container space-y-6">
        <Typography
          type="h1"
          className="mt-7 text-center text-[40px] md:text-[53px] lg:text-[64px]"
        >
          Make your move.
        </Typography>

        <StatusPanel />
        <PlayersPanel />
        <MoveSection />
        <ProofCard />
        <Footer />
      </div>
    </>
  );
}
