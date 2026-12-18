import { Typography } from "@heroui/react";

export default function Settings() {
  return (
    <div className="container space-y-6">
      <div>
      <Typography
        type="h1"
        className="mt-7 text-[40px] md:text-[53px] lg:text-[64px]"
      >
        Move settings.
      </Typography>
      
      </div>
      <p>The order defines the rules. Drag moves to rearrange them.</p>
    </div>
  );
}
