import { Typography } from "@heroui/react";
import Header from "./components/Header";
import StatusPanel from "./components/StatusPanel";
import PlayersPanel from "./components/PlayersPanel";
import MoveSection from "./components/MoveSection";

export default function App() {
  return (
    <main className="text-primary font-roboto min-h-screen bg-[#121325] pt-12">
      <Header />
      <div className="container space-y-6">
        <Typography
          type="h1"
          className="mt-7 text-[40px] md:text-[53px] lg:text-[64px] text-center"
        >
          Make your move.
        </Typography>

        <StatusPanel />
        <PlayersPanel />
        <MoveSection />
      </div>
    </main>
  );
}
