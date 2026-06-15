interface Props {
  algorithm: string;
  description: string;
}

function GraphInfoPanel({
  algorithm,
  description,
}: Props) {
  return (
    <div className="border border-gray-700 rounded p-4 mb-4">
      <h2 className="font-bold text-xl mb-2">
        {algorithm}
      </h2>

      <p>{description}</p>
    </div>
  );
}

export default GraphInfoPanel;