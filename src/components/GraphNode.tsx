interface GraphNodeProps {
  id: number;
  x: number;
  y: number;
  visited: boolean;
  active: boolean;
  distance?: number;
}

function GraphNode({
  id,
  x,
  y,
  visited,
  active,
  distance,
}: GraphNodeProps) {

  let bg = "bg-gray-500";

  if (visited) bg = "bg-blue-500";

  if (active) bg = "bg-red-500";

  return (
    <div
      className={`absolute w-12 h-12 rounded-full text-white flex flex-col items-center justify-center ${bg}`}
      style={{
        left: x,
        top: y,
      }}
    >
      <div>{id}</div>

      {distance !== undefined &&
        distance !== Infinity && (
          <div className="text-[10px]">
            d = {distance}
          </div>
        )}
    </div>
  );
}

export default GraphNode;