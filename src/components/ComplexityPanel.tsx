interface ComplexityInfo {
  best: string;
  average: string;
  worst: string;
  space: string;
}

interface ComplexityPanelProps {
  algorithm: string;
  info: ComplexityInfo;
}

function ComplexityPanel({
  algorithm,
  info,
}: ComplexityPanelProps) {
  return (
    <div className="mb-6 border border-gray-700 p-4 rounded">
      <h2 className="text-xl font-bold mb-2">
        {algorithm}
      </h2>

      <p>Best: {info.best}</p>
      <p>Average: {info.average}</p>
      <p>Worst: {info.worst}</p>
      <p>Space: {info.space}</p>
    </div>
  );
}

export default ComplexityPanel;