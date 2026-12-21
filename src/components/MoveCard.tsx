import Box from "./Box";

type MoveCardProps = {
  name: string;
  index: number;
  id: string;
  onClick: (id: string) => void;
  isDisabled: boolean;
};

export default function MoveCard({
  name,
  index,
  id,
  onClick,
  isDisabled,
}: MoveCardProps) {
  return (
    <button
      onClick={() => onClick(id)}
      className=" disabled:*:cursor-not-allowed disabled:*:bg-[#151827]"
      disabled={isDisabled}
    >
      <Box className="hover:bg-accent-soft flex cursor-pointer flex-col items-center gap-2 text-center transition h-full">
        <h4 className="text-secondary text-[10px] uppercase">Move {index}</h4>
        <p className="text-lg">{name}</p>
      </Box>
    </button>
  );
}
