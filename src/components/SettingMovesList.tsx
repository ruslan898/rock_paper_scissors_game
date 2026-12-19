import SettingMove from "./SettingMove";
import { DragDropContext, Droppable, type DropResult } from "@hello-pangea/dnd";
import type { Move } from "../context/GameContext";

type SettingMovesListProps = {
  settingsMoves: Move[];
  setSettingsMoves: React.Dispatch<React.SetStateAction<Move[]>>;
};

export default function SettingMovesList({
  settingsMoves,
  setSettingsMoves,
}: SettingMovesListProps) {
  function onDragEnd(result: DropResult) {
    const { destination, source, draggableId } = result;

    if (!destination) {
      return;
    }

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    setSettingsMoves((prevVal) => {
      const updatedMoves = [...prevVal];
      const draggedMove = updatedMoves.find((move) => move.id === draggableId)!;
      updatedMoves.splice(source.index, 1);
      updatedMoves.splice(destination.index, 0, draggedMove);
      return updatedMoves;
    });
  }

  function handleInputChange(id: string, value: string) {
    setSettingsMoves((prevVal) => {
      return prevVal.map((item) => {
        if (item.id === id) {
          return { ...item, name: value };
        } else {
          return item;
        }
      });
    });
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="moves-list">
        {(provided) => (
          <ul
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="text-secondary flex flex-col gap-2"
          >
            {settingsMoves.map((item, index) => (
              <SettingMove
                name={item.name}
                id={item.id}
                index={index}
                key={item.id}
                onInputChange={handleInputChange}
              />
            ))}
            {provided.placeholder}
          </ul>
        )}
      </Droppable>
    </DragDropContext>
  );
}
