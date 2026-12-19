import { Draggable } from "@hello-pangea/dnd";

type SettingMoveProps = {
  name: string;
  id: string;
  index: number;
  onInputChange: (id: string, value: string) => void
};

export default function SettingMove({ name, id, index, onInputChange }: SettingMoveProps) {
  return (
    <Draggable draggableId={id} index={index}>
      {(provided) => (
        <div
          className="shadow-panel border-line flex w-full items-center gap-3 rounded-[20px] border bg-[#1d2236] p-2.5"
          {...provided.draggableProps}
          ref={provided.innerRef}
        >
          <span {...provided.dragHandleProps} className="cursor-grab">
            ⠿
          </span>
          <span className="text-[11px]">{index + 1}</span>
          <input
            type="text"
            className="border-line flex-1 rounded-[10px] border bg-[#171b30] px-2 py-1 text-[#f6f5ff]"
            onChange={(e) => onInputChange(id, e.target.value)}
            value={name}
          />
        </div>
      )}
    </Draggable>
  );
}
