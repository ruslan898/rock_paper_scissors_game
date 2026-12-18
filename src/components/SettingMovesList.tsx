import SettingMove from "./SettingMove";
import { DragDropContext, Droppable, type DropResult } from "@hello-pangea/dnd";
import { useState } from "react";
import { nanoid } from "nanoid";

interface Move {
  name: string;
  id: string;
}

export default function SettingMovesList() {
  const [moves, setMoves] = useState<Move[]>(() => [
    {
      name: "Rock",
      id: nanoid(),
    },
    {
      name: "Paper",
      id: nanoid(),
    },
    {
      name: "Scissors",
      id: nanoid(),
    },
  ]);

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

    setMoves((prevVal) => {
      const updatedMoves = [...prevVal];
      const draggedMove = updatedMoves.find((move) => move.id === draggableId)!;
      updatedMoves.splice(source.index, 1);
      updatedMoves.splice(destination.index, 0, draggedMove);
      return updatedMoves;
    });
  }

  console.log(moves);

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="moves-list">
        {(provided) => (
          <ul
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="text-secondary flex flex-col gap-2"
          >
            {moves.map((item, index) => (
              <SettingMove
                name={item.name}
                id={item.id}
                index={index}
                key={item.id}
              />
            ))}
            {provided.placeholder}
          </ul>
        )}
      </Droppable>
    </DragDropContext>
  );
}
