import Box from "./Box";

export default function SettingMove() {
  return (
    <Box className="flex items-center gap-3 bg-[#ffffff09] p-2.5">
      <span className="cursor-grab">⠿</span>
      <span className="text-[11px]">01</span>
      <input
        type="text"
        className="border-line flex-1 rounded-2xl border bg-[#171b30] px-2 py-1 text-[#f6f5ff]"
      />
    </Box>
  );
}
