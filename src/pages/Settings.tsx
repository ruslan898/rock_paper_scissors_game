import Button from "../components/Button";
import { ArrowLeft } from "@gravity-ui/icons";
import SettingsPanel from "../components/SettingsPanel";

export default function Settings() {
  return (
    <div className="container space-y-6">
      <div className="mt-7 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-[40px] md:text-[53px] lg:text-[64px]">
            Move settings.
          </h1>
          <p className="text-secondary">The order defines the rules. Drag moves to rearrange them.</p>
        </div>
        <Button
          variant="outline"
          type="link"
          href="/"
          className="border-line border"
        >
          <ArrowLeft />
          Back to game
        </Button>
      </div>
      <SettingsPanel />
    </div>
  );
}
